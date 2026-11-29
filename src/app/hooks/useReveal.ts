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
            target.classList.remove('in');
            target.classList.toggle('up', entry.boundingClientRect.top < 0);
          }
        });
      },
      {threshold: 0.1, rootMargin: '0px 0px -6% 0px'},
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [live, dependencyKey]);
}
