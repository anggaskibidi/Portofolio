import {Award, ChevronLeft, ChevronRight, Clock} from 'lucide-react';
import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from 'react';
import type {CertificateItem} from '../data/certificates';
import {
  getLocalizedCertificates,
  UI_COPY,
  type Language,
} from '../i18n/translations';
import {MatchaChawanSvg} from './MatchaOrnaments';

interface CertificatesSectionProps {
  lang: Language;
  onSelectCertificate: (certificate: CertificateItem) => void;
}

function getCircularOffset(index: number, active: number, total: number): number {
  if (total <= 1) {
    return 0;
  }
  let offset = (index - active + total) % total;
  if (offset > total / 2) {
    offset -= total;
  }
  return offset;
}

export function CertificatesSection({
  lang,
  onSelectCertificate,
}: CertificatesSectionProps) {
  const copy = UI_COPY[lang];
  const certificates = getLocalizedCertificates(lang);
  const total = certificates.length;

  // Start on the middle certificate (Play IT! PLUS) when 3+ exist so both sides fan out evenly
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    total >= 3 ? 1 : 0,
  );
  const [tilt, setTilt] = useState<{
    rx: number;
    ry: number;
    mx: number;
    my: number;
    hovering: boolean;
  }>({rx: 0, ry: 0, mx: 50, my: 50, hovering: false});

  const touchStartX = useRef<number | null>(null);

  const stepTo = useCallback(
    (nextIndex: number) => {
      setActiveIndex(((nextIndex % total) + total) % total);
      setTilt({rx: 0, ry: 0, mx: 50, my: 50, hovering: false});
    },
    [total],
  );

  const goPrev = useCallback(() => stepTo(activeIndex - 1), [activeIndex, stepTo]);
  const goNext = useCallback(() => stepTo(activeIndex + 1), [activeIndex, stepTo]);

  const handleSlidePointerMove = (
    event: PointerEvent<HTMLButtonElement>,
    isActive: boolean,
  ) => {
    if (!isActive || event.pointerType === 'touch') {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      mx: px * 100,
      my: py * 100,
      hovering: true,
    });
  };

  const handleSlidePointerLeave = () => {
    setTilt({rx: 0, ry: 0, mx: 50, my: 50, hovering: false});
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <section className="wrap cert-section" id="certificates">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChawanSvg />
      </div>
      <div className="eyebrow rv">{copy.sections.certificatesEyebrow}</div>
      <h2 className="rv">{copy.sections.certificatesTitle}</h2>

      <div
        className="cert-carousel rv"
        data-testid="certificates-grid"
        role="region"
        aria-roledescription="carousel"
        aria-label={copy.sections.certificatesTitle}
        onKeyDown={handleStageKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="cert-stage">
          {certificates.map((cert, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const isActive = offset === 0;
            const slotClass =
              offset === 0
                ? 'is-active'
                : offset < 0
                  ? 'is-left'
                  : 'is-right';

            const slideStyle = {
              '--offset': offset,
              '--abs': Math.abs(offset),
              '--rx': isActive ? `${tilt.rx}deg` : '0deg',
              '--ry': isActive ? `${tilt.ry}deg` : '0deg',
              '--mx': isActive ? `${tilt.mx}%` : '50%',
              '--my': isActive ? `${tilt.my}%` : '50%',
            } as CSSProperties;

            return (
              <div
                key={cert.id}
                className={`cert-slide ${slotClass}${cert.comingSoon ? ' is-coming-soon' : ''}${isActive && tilt.hovering ? ' is-tilting' : ''}`}
                style={slideStyle}
                aria-hidden={Math.abs(offset) > 1 ? true : undefined}
              >
                <div className="cert-idle-rig">
                  <button
                    type="button"
                    className={`cert-plain-trigger${isActive ? ' card-trigger' : ''}`}
                    onClick={() => {
                      if (isActive) {
                        onSelectCertificate(cert);
                      } else {
                        stepTo(index);
                      }
                    }}
                    onPointerMove={(e) => handleSlidePointerMove(e, isActive)}
                    onPointerLeave={handleSlidePointerLeave}
                    aria-label={
                      isActive
                        ? copy.cards.viewCertificateAria(cert.title)
                        : lang === 'id'
                          ? `Geser ke ${cert.title}`
                          : `Focus ${cert.title}`
                    }
                    aria-pressed={isActive}
                  >
                    <div className="cert-sheet">
                      {cert.imageUrl ? (
                        <img
                          src={cert.imageUrl}
                          alt={cert.imageAlt ?? cert.title}
                          className="cert-sheet-img"
                          loading="lazy"
                          draggable={false}
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="cert-placeholder cert-placeholder--plain">
                          <div className="cert-seal" aria-hidden="true">
                            {cert.comingSoon ? (
                              <Clock size={22} />
                            ) : (
                              <Award size={22} />
                            )}
                          </div>
                          <span className="cert-slot-tag">
                            {cert.comingSoon
                              ? copy.cards.comingSoonBadge
                              : cert.slotLabel}
                          </span>
                        </div>
                      )}

                      <span className="cert-gloss-spot" aria-hidden="true" />
                      <span className="cert-gloss-sweep" aria-hidden="true" />
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cert-controls">
          <button
            type="button"
            className="cert-nav-btn"
            onClick={goPrev}
            aria-label={
              lang === 'id' ? 'Sertifikat sebelumnya' : 'Previous certificate'
            }
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="cert-dots" role="tablist" aria-label={copy.sections.certificatesTitle}>
            {certificates.map((cert, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={cert.title}
                  className={`cert-dot${selected ? ' is-active' : ''}`}
                  onClick={() => stepTo(index)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="cert-nav-btn"
            onClick={goNext}
            aria-label={
              lang === 'id' ? 'Sertifikat berikutnya' : 'Next certificate'
            }
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
