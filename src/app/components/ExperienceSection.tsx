import {ArrowUpRight, Image as ImageIcon} from 'lucide-react';
import type {CSSProperties} from 'react';
import type {ExperienceItem} from '../data/profile';
import {
  getLocalizedExperiences,
  getLocalizedExperienceType,
  UI_COPY,
  type Language,
} from '../i18n/translations';
import {MatchaBranchSvg} from './MatchaOrnaments';

interface ExperienceSectionProps {
  lang: Language;
  onSelectExperience: (experience: ExperienceItem) => void;
}

export function ExperienceSection({
  lang,
  onSelectExperience,
}: ExperienceSectionProps) {
  const copy = UI_COPY[lang];
  const experiences = getLocalizedExperiences(lang);

  return (
    <section className="wrap" id="experience">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaBranchSvg />
      </div>
      <div className="eyebrow rv">{copy.sections.experienceEyebrow}</div>
      <h2 className="rv">{copy.sections.experienceTitle}</h2>

      <div className="exp-grid">
        {experiences.map((item, index) => {
          const displayIndex = String(index + 1).padStart(2, '0');
          return (
            <article
              key={item.id}
              className="card matcha-card exp-card rv"
              style={{'--i': index} as CSSProperties}
            >
              <button
                type="button"
                className="card-trigger"
                onClick={() => onSelectExperience(item)}
                aria-label={copy.cards.viewExperienceAria(item.title)}
              >
                <div className="cb">
                  <div className="card-head-band">
                    <div className="card-meta-left">
                      <span className="card-index">{displayIndex}</span>
                      <span className="card-meta-sep" aria-hidden="true">
                        /
                      </span>
                      <span className="card-cat-inline">
                        {getLocalizedExperienceType(item.type, lang)}
                      </span>
                      <span className="card-meta-sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="card-year">{item.period}</span>
                    </div>

                    <span className="card-arrow-badge" aria-hidden="true">
                      <ArrowUpRight className="card-arrow" size={16} />
                    </span>
                  </div>

                  <div className="card-main">
                    <p className="card-status-line">{item.context}</p>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-desc exp-summary-compact">
                      {item.shortSummary}
                    </p>
                  </div>

                  <div className="card-foot">
                    <span className="exp-card-foot">
                      {item.imageUrl ? (
                        <>
                          <ImageIcon size={14} aria-hidden="true" />
                          <span>{copy.cards.viewDetailAndPhoto}</span>
                        </>
                      ) : (
                        <span>{copy.cards.viewDetail}</span>
                      )}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
