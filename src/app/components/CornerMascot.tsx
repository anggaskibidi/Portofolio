import {X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {playClickSound} from '../utils/sound';

export function CornerMascot() {
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [gestureActive, setGestureActive] = useState(false);

  useEffect(() => {
    if (!gestureActive) return;
    const timer = window.setTimeout(() => setGestureActive(false), 720);
    return () => window.clearTimeout(timer);
  }, [gestureActive]);

  const handleToggle = () => {
    playClickSound(bubbleOpen ? 'close' : 'open');
    setBubbleOpen((prev) => !prev);
    setGestureActive(true);
  };

  return (
    <aside
      className="corner-mascot"
      aria-label="Catatan pengembang"
      data-bubble-open={bubbleOpen ? 'true' : 'false'}
    >
      {bubbleOpen && (
        <div className="mascot-bubble" role="status">
          <p className="mascot-text">
            Bentar ya, website nya masih dalam pengembangan!
          </p>
          <button
            type="button"
            className="mascot-close"
            onClick={() => {
              playClickSound('close');
              setBubbleOpen(false);
            }}
            aria-label="Sembunyikan pesan"
            title="Tutup pesan"
          >
            <X size={12} aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        className={`mascot-avatar-btn${gestureActive ? ' is-gesturing' : ''}`}
        onClick={handleToggle}
        aria-expanded={bubbleOpen}
        aria-label={
          bubbleOpen
            ? 'Sembunyikan pesan pengembangan'
            : 'Tampilkan pesan: Bentar ya, website nya masih dalam pengembangan!'
        }
        title={
          bubbleOpen
            ? 'Klik untuk menyembunyikan chat'
            : 'Klik untuk membuka pesan'
        }
      >
        <span className="mascot-kelir" aria-hidden="true" />
        <span className="mascot-wayang-rig">
          <img
            src="/assets/aistudio/cover-2.thumb256_ae30bf20.png"
            alt="Maskot catatan pengembangan"
            className="mascot-img"
            referrerPolicy="no-referrer"
          />
          <svg
            className="mascot-cempurit"
            viewBox="0 0 24 22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 1v19"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M7 4.5c2.2 1.2 7.8 1.2 10 0"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="12" cy="19.5" r="2.2" fill="currentColor" />
          </svg>
        </span>
      </button>
    </aside>
  );
}
