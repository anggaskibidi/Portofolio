import {useEffect} from 'react';

export function useReveal(live: boolean, dependencyKey?: unknown) {
  useEffect(() => {
    if (!live) {
      return;
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.rv'));
    if (elements.length === 0) {
      return;
    }

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            target.classList.add('in');
          } else {
            const isAboveViewport = entry.boundingClientRect.top < 0;
            target.classList.toggle('up', isAboveViewport);
            target.classList.remove('in');
          }
        });
      },
      {threshold: 0.08, rootMargin: '6% 0px -6% 0px'},
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
        el.classList.add('in');
      } else {
        el.classList.toggle('up', rect.top < 0);
      }
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [live, dependencyKey]);
}
