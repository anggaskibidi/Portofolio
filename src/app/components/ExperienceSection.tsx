import {ArrowUpRight, Image as ImageIcon} from 'lucide-react';
import type {CSSProperties} from 'react';
import {EXPERIENCES, type ExperienceItem} from '../data/profile';
import {MatchaBranchSvg} from './MatchaOrnaments';

interface ExperienceSectionProps {
  onSelectExperience: (experience: ExperienceItem) => void;
}

export function ExperienceSection({
  onSelectExperience,
}: ExperienceSectionProps) {
  return (
    <section className="wrap" id="experience">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaBranchSvg />
      </div>
      <div className="eyebrow rv">Experiences</div>
      <h2 className="rv">Kompetisi, proyek &amp; aktivitas teknis</h2>

      <div className="exp-grid">
        {EXPERIENCES.map((item, index) => (
          <article
            key={item.id}
            className="card exp-card rv"
            style={{'--i': index} as CSSProperties}
          >
            <button
              type="button"
              className="card-trigger"
              onClick={() => onSelectExperience(item)}
              aria-label={`Lihat detail pengalaman ${item.title}`}
            >
              <div className="cb">
                <div className="meta">
                  <span className="exp-badge">{item.type}</span>
                  <span>{item.period}</span>
                </div>
                <div className="card-title-row">
                  <h3>{item.title}</h3>
                  <ArrowUpRight
                    className="card-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </div>
                <p className="exp-context">{item.context}</p>
                <p className="exp-summary-compact">{item.shortSummary}</p>
                <div className="exp-card-foot">
                  {item.imageUrl ? (
                    <>
                      <ImageIcon size={14} aria-hidden="true" />
                      <span>Lihat detail &amp; foto</span>
                    </>
                  ) : (
                    <span>Lihat detail ↗</span>
                  )}
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
