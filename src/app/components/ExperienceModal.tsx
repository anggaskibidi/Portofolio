import {Clock, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {ExperienceItem} from '../data/profile';
import {
  getLocalizedExperienceType,
  UI_COPY,
  type Language,
} from '../i18n/translations';

interface ExperienceModalProps {
  lang: Language;
  experience: ExperienceItem | null;
  onClose: () => void;
}

const MODAL_EXIT_DURATION_MS = 260;

export function ExperienceModal({
  lang,
  experience,
  onClose,
}: ExperienceModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [renderedExperience, setRenderedExperience] =
    useState<ExperienceItem | null>(experience);
  const [isClosing, setIsClosing] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    setImageFailed(false);
  }, [experience?.id]);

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

    if (experience) {
      setIsClosing(false);
      setRenderedExperience(experience);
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
        setRenderedExperience(null);
        return;
      }

      setIsClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        if (dialog.open) {
          dialog.close();
        }
        setIsClosing(false);
        setRenderedExperience(null);
        closeTimerRef.current = null;
      }, MODAL_EXIT_DURATION_MS);
    } else {
      setIsClosing(false);
      setRenderedExperience(null);
    }
  }, [experience]);

  const activeItem = experience ?? renderedExperience;
  const hasPhoto = Boolean(activeItem?.imageUrl) && !imageFailed;

  return (
    <dialog
      ref={dialogRef}
      id="exp-dlg"
      className={`project-dialog experience-dialog${isClosing ? ' is-closing' : ''}`}
      data-closing={isClosing ? 'true' : 'false'}
      aria-labelledby="exp-dlg-title"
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
      {activeItem && (
        <div className="exp-dialog-flow">
          <div className="dialog-head">
            <div className="meta" style={{flex: 1}}>
              <span className="st">
                {getLocalizedExperienceType(activeItem.type, lang)}
              </span>
              <span>{activeItem.period}</span>
            </div>
            <button
              type="button"
              className="ib"
              id="x"
              onClick={onClose}
              aria-label={copy.modals.closeExperienceAria}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="exp-media-slot">
            {hasPhoto ? (
              <img
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt ?? activeItem.title}
                className="exp-media-img"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="exp-media-placeholder">
                <div className="exp-media-icon" aria-hidden="true">
                  <Clock size={20} />
                </div>
                <span className="exp-media-ratio">COMING SOON</span>
                <p>{copy.modals.photoComingSoon}</p>
              </div>
            )}
          </div>

          {hasPhoto && activeItem.imageCaption && (
            <p className="exp-media-caption">{activeItem.imageCaption}</p>
          )}

          <h3 id="exp-dlg-title">{activeItem.title}</h3>
          <p className="dialog-role" style={{marginBottom: '12px'}}>
            {activeItem.context}
          </p>

          <div className="dialog-section">
            <h4>{copy.modals.storyHeading}</h4>
            <p className="dialog-lead">{activeItem.fullDescription}</p>
          </div>

          {activeItem.highlights.length > 0 && (
            <div className="dialog-section">
              <h4>{copy.modals.expHighlightsHeading}</h4>
              <ul className="dialog-list">
                {activeItem.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
