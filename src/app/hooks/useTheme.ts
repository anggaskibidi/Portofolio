import {useCallback, useEffect, useState} from 'react';
import {flushSync} from 'react-dom';
import {
  THEME_STORAGE_KEY,
  type ThemeMode,
  getNextTheme,
  parseStoredTheme,
  resolveTheme,
} from '../utils/theme';
import {computeSweepGeometry} from '../utils/themeTransition';

function readSavedTheme(): ThemeMode | null {
  try {
    return parseStoredTheme(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return null;
  }
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

function spawnFallbackSweep(
  nextTheme: ThemeMode,
  x: number,
  y: number,
  radius: number,
  applyTheme: () => void,
) {
  const overlay = document.createElement('div');
  overlay.className = 'theme-sweep-fallback';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.background = nextTheme === 'dark' ? '#1A211B' : '#F3F1E8';
  overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
  document.body.appendChild(overlay);

  const expand = overlay.animate(
    [
      {clipPath: `circle(0px at ${x}px ${y}px)`},
      {clipPath: `circle(${radius}px at ${x}px ${y}px)`},
    ],
    {
      duration: 420,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards',
    },
  );

  expand.finished
    .then(() => {
      applyTheme();
      const fade = overlay.animate([{opacity: 1}, {opacity: 0}], {
        duration: 240,
        easing: 'ease-out',
        fill: 'forwards',
      });
      return fade.finished;
    })
    .catch(() => {
      applyTheme();
    })
    .finally(() => {
      overlay.remove();
    });
}

export function useTheme() {
  const [savedTheme, setSavedTheme] = useState<ThemeMode | null>(() =>
    readSavedTheme(),
  );
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    getSystemPrefersDark(),
  );

  const theme = resolveTheme(savedTheme, systemDark);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(
    (originElement?: HTMLElement | null) => {
      const next = getNextTheme(theme);

      const commitTheme = () => {
        setSavedTheme(next);
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          // Ignore storage errors in restricted contexts
        }
      };

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion || typeof document === 'undefined') {
        commitTheme();
        return;
      }

      const rect = originElement?.getBoundingClientRect() ?? null;
      const {x, y, radius} = computeSweepGeometry(rect, {
        width: window.innerWidth,
        height: window.innerHeight,
      });

      const doc = document as DocumentWithViewTransition;

      if (typeof doc.startViewTransition === 'function') {
        const root = document.documentElement;
        root.classList.add('theme-instant-vars');

        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            commitTheme();
          });
        });

        transition.ready
          .then(() => {
            const anim = root.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${radius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 620,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              },
            );
            return anim.finished;
          })
          .catch(() => {
            // Ignore aborted transition errors
          })
          .finally(() => {
            root.classList.remove('theme-instant-vars');
          });

        transition.finished
          .catch(() => {})
          .finally(() => {
            root.classList.remove('theme-instant-vars');
          });
        return;
      }

      spawnFallbackSweep(next, x, y, radius, commitTheme);
    },
    [theme],
  );

  return {theme, toggleTheme};
}
