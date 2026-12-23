import {ArrowUpRight, Award, Clock} from 'lucide-react';
import type {CSSProperties} from 'react';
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

export function CertificatesSection({
  lang,
  onSelectCertificate,
}: CertificatesSectionProps) {
  const copy = UI_COPY[lang];
  const certificates = getLocalizedCertificates(lang);

  return (
    <section className="wrap" id="certificates">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChawanSvg />
      </div>
      <div className="eyebrow rv">{copy.sections.certificatesEyebrow}</div>
      <h2 className="rv">{copy.sections.certificatesTitle}</h2>
      <p className="section-intro rv">{copy.sections.certificatesIntro}</p>

      <div className="cert-grid" data-testid="certificates-grid">
        {certificates.map((cert, index) => (
          <article
            key={cert.id}
            className={`card matcha-card cert-card rv${cert.comingSoon ? ' is-coming-soon' : ''}`}
            style={{'--i': index} as CSSProperties}
          >
            <button
              type="button"
              className="card-trigger"
              onClick={() => onSelectCertificate(cert)}
              aria-label={copy.cards.viewCertificateAria(cert.title)}
            >
              <div className="cert-mat">
                <div className="cert-frame">
                  <span className="cert-foil" aria-hidden="true" />
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.imageAlt ?? cert.title}
                      className="cert-img"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="cert-placeholder">
                      <div className="cert-seal" aria-hidden="true">
                        {cert.comingSoon ? (
                          <Clock size={20} />
                        ) : (
                          <Award size={20} />
                        )}
                      </div>
                      <span className="cert-slot-tag">
                        {cert.comingSoon
                          ? copy.cards.comingSoonBadge
                          : cert.slotLabel}
                      </span>
                      <small>{copy.cards.certComingSoonSub}</small>
                    </div>
                  )}
                </div>
              </div>

              <div className="cb cert-cb">
                <div className="card-head-band">
                  <div className="card-meta-left">
                    <span className="card-cat-inline">{cert.category}</span>
                    <span className="card-meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="card-year">{cert.year}</span>
                  </div>
                  <span className="card-arrow-badge" aria-hidden="true">
                    <ArrowUpRight className="card-arrow" size={16} />
                  </span>
                </div>

                <div className="card-main">
                  <h3 className="card-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
