import {Award, Clock, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {CertificateItem} from '../data/certificates';
import {UI_COPY, type Language} from '../i18n/translations';
import {triggerButtonRipple} from '../utils/ripple';

interface CertificateModalProps {
  lang: Language;
  certificate: CertificateItem | null;
  onClose: () => void;
}

const MODAL_EXIT_DURATION_MS = 240;

export function CertificateModal({
  lang,
  certificate,
  onClose,
}: CertificateModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [renderedCert, setRenderedCert] = useState<CertificateItem | null>(
    certificate,
  );
  const [isClosing, setIsClosing] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    setImageFailed(false);
  }, [certificate?.id]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (certificate) {
      setIsClosing(false);
      setRenderedCert(certificate);
      if (!dialog.open) {
        dialog.showModal();
      }
      return;
    }

    if (dialog.open) {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (reducedMotion) {
        dialog.close();
        setIsClosing(false);
        setRenderedCert(null);
        return;
      }

      setIsClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        if (dialog.open) {
          dialog.close();
        }
        setIsClosing(false);
        setRenderedCert(null);
        closeTimerRef.current = null;
      }, MODAL_EXIT_DURATION_MS);
    } else {
      setIsClosing(false);
      setRenderedCert(null);
    }
  }, [certificate]);

  const activeCert = certificate ?? renderedCert;
  const hasImage = Boolean(activeCert?.imageUrl) && !imageFailed;
  const isPdf = Boolean(activeCert?.credentialUrl?.toLowerCase().endsWith('.pdf'));

  return (
    <dialog
      ref={dialogRef}
      id="cert-dlg"
      className={`project-dialog cert-dialog${isClosing ? ' is-closing' : ''}`}
      data-closing={isClosing ? 'true' : 'false'}
      aria-labelledby="cert-dlg-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {activeCert && (
        <div className="cert-dialog-flow">
          <div className="dialog-head">
            <div className="meta" style={{flex: 1}}>
              <span>
                {activeCert.slotLabel} · {activeCert.category}
              </span>
              <span className="st">{activeCert.year}</span>
            </div>
            <button
              type="button"
              className="ib"
              id="x"
              onClick={onClose}
              aria-label={copy.modals.closeCertificateAria}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="cert-modal-frame">
            {hasImage ? (
              <img
                src={activeCert.imageUrl}
                alt={activeCert.imageAlt ?? activeCert.title}
                className="cert-modal-img"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="cert-placeholder is-modal">
                <div className="cert-seal" aria-hidden="true">
                  {activeCert.comingSoon ? (
                    <Clock size={24} />
                  ) : (
                    <Award size={24} />
                  )}
                </div>
                <span className="cert-slot-tag">
                  {activeCert.comingSoon
                    ? copy.cards.comingSoonBadge
                    : activeCert.slotLabel}
                </span>
                <p>{copy.modals.certComingSoonDesc}</p>
              </div>
            )}
          </div>

          <h3 id="cert-dlg-title">{activeCert.title}</h3>
          <p className="dialog-role">
            {copy.modals.issuerLabel}: {activeCert.issuer}
          </p>
          <p className="dialog-lead">{activeCert.description}</p>

          {activeCert.credentialUrl && (
            <div className="cta" style={{marginTop: '20px'}}>
              <a
                className="btn"
                href={activeCert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={triggerButtonRipple}
              >
                {isPdf
                  ? copy.modals.openPdfLabel
                  : copy.modals.viewCredentialLabel}
              </a>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
