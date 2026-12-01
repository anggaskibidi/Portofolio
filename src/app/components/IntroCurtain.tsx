import {useEffect} from 'react';
import {playWelcomeSound} from '../utils/sound';

export function IntroCurtain({skip}: {skip: boolean}) {
  useEffect(() => {
    if (skip) {
      return;
    }

    let cancelled = false;
    let cleanupListeners: (() => void) | null = null;
    const introDeadline = Date.now() + 1450;

    void playWelcomeSound().then((played) => {
      if (played || cancelled) {
        return;
      }

      const handleEarlyGesture = () => {
        if (cleanupListeners) {
          cleanupListeners();
          cleanupListeners = null;
        }
        if (!cancelled && Date.now() <= introDeadline) {
          void playWelcomeSound();
        }
      };

      window.addEventListener('pointerdown', handleEarlyGesture, {once: true});
      window.addEventListener('keydown', handleEarlyGesture, {once: true});

      cleanupListeners = () => {
        window.removeEventListener('pointerdown', handleEarlyGesture);
        window.removeEventListener('keydown', handleEarlyGesture);
      };
    });

    return () => {
      cancelled = true;
      if (cleanupListeners) {
        cleanupListeners();
      }
    };
  }, [skip]);

  if (skip) {
    return null;
  }

  return (
    <div id="intro" aria-hidden="true">
      <b>
        Welcome<span>.</span>
      </b>
    </div>
  );
}
