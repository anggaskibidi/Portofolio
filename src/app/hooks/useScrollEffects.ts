import {useEffect, useState} from 'react';

export function useScrollEffects() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let idleTimer = 0;

    const updateScrollVars = () => {
      const root = document.documentElement;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);

      root.style.setProperty('--py', String(scrollY));
      root.style.setProperty('--prog', String(scrollY / maxScroll));
      setShowBackToTop(scrollY > 600);
      rafId = 0;
    };

    const handleScroll = () => {
      const root = document.documentElement;
      root.classList.add('is-scrolling');
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        root.classList.remove('is-scrolling');
      }, 360);

      if (rafId) {
        return;
      }
      rafId = window.requestAnimationFrame(updateScrollVars);
    };

    updateScrollVars();
    window.addEventListener('scroll', handleScroll, {passive: true});

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.classList.remove('is-scrolling');
      window.clearTimeout(idleTimer);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return {showBackToTop, scrollToTop};
}
