import {X} from 'lucide-react';
import {useState} from 'react';

export function CornerMascot() {
  const [bubbleOpen, setBubbleOpen] = useState(true);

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
            onClick={() => setBubbleOpen(false)}
            aria-label="Sembunyikan pesan"
            title="Tutup pesan"
          >
            <X size={12} aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        className="mascot-avatar-btn"
        onClick={() => setBubbleOpen((prev) => !prev)}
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
        <img
          src="/assets/aistudio/cover-2.thumb256_ae30bf20.png"
          alt="Maskot catatan pengembangan"
          className="mascot-img"
          referrerPolicy="no-referrer"
        />
      </button>
    </aside>
  );
}
