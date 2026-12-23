export type ClickSoundKind = 'tap' | 'open' | 'close' | 'toggle' | 'success';

export interface SoundNote {
  delay: number;
  duration: number;
  startFreq: number;
  endFreq: number;
  gain: number;
  harmonicFreq?: number;
}

export function getWelcomeSoundNotes(): SoundNote[] {
  return [
    {
      delay: 0.04,
      duration: 0.14,
      startFreq: 523.25, // C5
      endFreq: 528,
      gain: 0.055,
      harmonicFreq: 1046.5,
    },
    {
      delay: 0.14,
      duration: 0.16,
      startFreq: 659.25, // E5
      endFreq: 664,
      gain: 0.06,
      harmonicFreq: 1318.5,
    },
    {
      delay: 0.25,
      duration: 0.28,
      startFreq: 783.99, // G5
      endFreq: 792,
      gain: 0.068,
      harmonicFreq: 1567.98,
    },
  ];
}

export function getClickSoundNotes(kind: ClickSoundKind): SoundNote[] {
  switch (kind) {
    case 'open':
      return [
        {
          delay: 0,
          duration: 0.06,
          startFreq: 420,
          endFreq: 560,
          gain: 0.08,
          harmonicFreq: 840,
        },
        {
          delay: 0.038,
          duration: 0.085,
          startFreq: 580,
          endFreq: 680,
          gain: 0.07,
          harmonicFreq: 1160,
        },
      ];
    case 'close':
      return [
        {
          delay: 0,
          duration: 0.055,
          startFreq: 420,
          endFreq: 210,
          gain: 0.075,
        },
      ];
    case 'toggle':
      return [
        {
          delay: 0,
          duration: 0.065,
          startFreq: 440,
          endFreq: 660,
          gain: 0.085,
          harmonicFreq: 990,
        },
      ];
    case 'success':
      return [
        {
          delay: 0,
          duration: 0.07,
          startFreq: 587,
          endFreq: 595,
          gain: 0.08,
          harmonicFreq: 1174,
        },
        {
          delay: 0.055,
          duration: 0.11,
          startFreq: 880,
          endFreq: 890,
          gain: 0.075,
          harmonicFreq: 1760,
        },
      ];
    case 'tap':
    default:
      return [
        {
          delay: 0,
          duration: 0.052,
          startFreq: 520,
          endFreq: 230,
          gain: 0.09,
          harmonicFreq: 940,
        },
      ];
  }
}

export function classifyClickSound(element: Element | null): ClickSoundKind | null {
  if (!element) {
    return null;
  }

  const interactive = element.closest(
    'button:not(:disabled), a[href], select, [role="button"]',
  );
  if (!interactive) {
    return null;
  }

  const id = interactive.id;
  if (id === 'theme' || id === 'lang') {
    return 'toggle';
  }
  if (id === 'copy' || id === 'leaf') {
    return 'success';
  }
  if (id === 'x') {
    return 'close';
  }
  if (interactive.classList.contains('card-trigger')) {
    return 'open';
  }

  return 'tap';
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext})
      .webkitAudioContext;

  if (!AudioCtx) {
    return null;
  }

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

function playNotes(ctx: AudioContext, notes: SoundNote[]): void {
  const now = ctx.currentTime;

  notes.forEach((note) => {
    const startTime = now + note.delay;
    const stopTime = startTime + note.duration;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, note.endFreq),
      stopTime,
    );

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.exponentialRampToValueAtTime(note.gain, startTime + 0.008);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, stopTime);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(stopTime + 0.015);

    if (note.harmonicFreq) {
      const harmOsc = ctx.createOscillator();
      const harmGain = ctx.createGain();
      harmOsc.type = 'triangle';
      harmOsc.frequency.setValueAtTime(note.harmonicFreq, startTime);
      harmOsc.frequency.exponentialRampToValueAtTime(
        Math.max(80, note.harmonicFreq * 0.55),
        stopTime,
      );

      harmGain.gain.setValueAtTime(0.0001, startTime);
      harmGain.gain.exponentialRampToValueAtTime(
        note.gain * 0.25,
        startTime + 0.005,
      );
      harmGain.gain.exponentialRampToValueAtTime(0.0001, stopTime * 0.99);

      harmOsc.connect(harmGain);
      harmGain.connect(ctx.destination);
      harmOsc.start(startTime);
      harmOsc.stop(stopTime + 0.015);
    }
  });
}

export function playClickSound(kind: ClickSoundKind = 'tap'): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return;
    }

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    playNotes(ctx, getClickSoundNotes(kind));
  } catch {
    // Ignore audio errors on unsupported or restricted environments
  }
}

export function playWelcomeSound(): Promise<boolean> {
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return Promise.resolve(false);
    }

    const notes = getWelcomeSoundNotes();
    if (ctx.state === 'running') {
      playNotes(ctx, notes);
      return Promise.resolve(true);
    }

    return ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running') {
          playNotes(ctx, notes);
          return true;
        }
        return false;
      })
      .catch(() => false);
  } catch {
    return Promise.resolve(false);
  }
}
