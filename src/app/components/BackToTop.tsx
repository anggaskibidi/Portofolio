import {ArrowUp} from 'lucide-react';
import {useEffect, useRef} from 'react';

interface BackToTopProps {
  visible: boolean;
  onClick: () => void;
  ariaLabel?: string;
}

export function BackToTop({
  visible,
  onClick,
  ariaLabel = 'Back to top',
}: BackToTopProps) {
  return (
    <button
      type="button"
      className={`ib${visible ? ' show' : ''}`}
      id="top"
      onClick={onClick}
      aria-label={ariaLabel}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}

export function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canHover || reducedMotion) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const el = spotRef.current;
      if (!el) {
        return;
      }
      el.style.transform = `translate3d(${event.clientX - 200}px, ${event.clientY - 200}px, 0)`;
      el.style.opacity = '1';
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return <div ref={spotRef} id="spot" aria-hidden="true" />;
}
