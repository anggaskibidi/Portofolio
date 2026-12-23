import {useCallback, useEffect, useRef, useState} from 'react';
import {UI_COPY, type Language} from './translations';

const STORAGE_KEY = 'angga-portfolio-lang';
const EXIT_DURATION_MS = 165;
const ENTER_DURATION_MS = 380;

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(() => readInitialLanguage());
  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY[lang].htmlMeta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', UI_COPY[lang].htmlMeta.description);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      if (enterTimerRef.current !== null) {
        window.clearTimeout(enterTimerRef.current);
      }
      document.documentElement.classList.remove(
        'is-lang-switching',
        'is-lang-entering',
      );
    };
  }, []);

  const setLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === lang || isTransitioningRef.current) {
        return;
      }

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        setLangState(nextLang);
        return;
      }

      isTransitioningRef.current = true;
      const root = document.documentElement;

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      if (enterTimerRef.current !== null) {
        window.clearTimeout(enterTimerRef.current);
      }

      root.classList.remove('is-lang-entering');
      root.classList.add('is-lang-switching');

      exitTimerRef.current = window.setTimeout(() => {
        setLangState(nextLang);
        exitTimerRef.current = null;

        // Wait one frame so the new copy paints before softly fading in
        window.requestAnimationFrame(() => {
          root.classList.remove('is-lang-switching');
          root.classList.add('is-lang-entering');

          enterTimerRef.current = window.setTimeout(() => {
            root.classList.remove('is-lang-entering');
            enterTimerRef.current = null;
            isTransitioningRef.current = false;
          }, ENTER_DURATION_MS);
        });
      }, EXIT_DURATION_MS);
    },
    [lang],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(lang === 'en' ? 'id' : 'en');
  }, [lang, setLanguage]);

  return {lang, setLanguage, toggleLanguage};
}
