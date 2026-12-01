import {ArrowUpRight, Award, Clock} from 'lucide-react';
import type {CSSProperties} from 'react';
import {CERTIFICATES, type CertificateItem} from '../data/certificates';
import {MatchaChawanSvg} from './MatchaOrnaments';

interface CertificatesSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
}

export function CertificatesSection({
  onSelectCertificate,
}: CertificatesSectionProps) {
  return (
    <section className="wrap" id="certificates">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChawanSvg />
      </div>
      <div className="eyebrow rv">Certificates</div>
      <h2 className="rv">Sertifikat &amp; pencapaian</h2>
      <p className="section-intro rv">
        Sertifikat partisipasi kompetisi teknologi yang pernah diikuti beserta
        satu slot arsip yang segera menyusul.
      </p>

      <div className="cert-grid" data-testid="certificates-grid">
        {CERTIFICATES.map((cert, index) => (
          <article
            key={cert.id}
            className={`cert-card rv${cert.comingSoon ? ' is-coming-soon' : ''}`}
            style={{'--i': index} as CSSProperties}
          >
            <button
              type="button"
              className="card-trigger"
              onClick={() => onSelectCertificate(cert)}
              aria-label={`Lihat detail ${cert.title}`}
            >
              <div className="cert-frame">
                <span className="cert-foil" aria-hidden="true" />
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={cert.imageAlt ?? cert.title}
                    className="cert-img"
                    loading="lazy"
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
                      {cert.comingSoon ? 'Coming Soon' : cert.slotLabel}
                    </span>
                    <small>Sertifikat berikutnya segera menyusul</small>
                  </div>
                )}
              </div>

              <div className="cb">
                <div className="meta">
                  <span>{cert.category}</span>
                  <span className="st">{cert.year}</span>
                </div>
                <div className="card-title-row">
                  <h3>{cert.title}</h3>
                  <ArrowUpRight
                    className="card-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </div>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
