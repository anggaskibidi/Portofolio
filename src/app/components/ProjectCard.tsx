import {
  ArrowUpRight,
  Code2,
  FlaskConical,
  Film,
  Layers,
  Palette,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type {CSSProperties} from 'react';
import type {ProjectCategory, ProjectItem} from '../data/projects';
import {
  getLocalizedCategory,
  UI_COPY,
  type Language,
} from '../i18n/translations';

interface ProjectCardProps {
  lang: Language;
  project: ProjectItem;
  index: number;
  variant?: 'default' | 'featured';
  onSelect: (project: ProjectItem) => void;
}

const MAX_VISIBLE_TAGS = 4;

function CategoryGlyph({cat}: {cat: ProjectCategory}) {
  switch (cat) {
    case 'Coding':
      return <Code2 size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'UI/UX':
      return <Layers size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'Graphic':
      return <Palette size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'Video':
      return <Film size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'Cyber':
      return <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />;
    case 'Experiment':
      return <FlaskConical size={15} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Sparkles size={15} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function MatchaCardLeafMotif() {
  return (
    <svg
      className="card-leaf-motif"
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="72"
        cy="24"
        r="34"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <path
        d="M52 44C49 26 60 12 78 11C78 29 67 42 52 44Z"
        fill="var(--pale)"
        fillOpacity="0.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M54 42C61 32 68 23 75 15"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M44 50C32 50 24 58 24 70C35 70 43 62 44 50Z"
        fill="var(--soft)"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectCard({
  lang,
  project,
  index,
  variant = 'default',
  onSelect,
}: ProjectCardProps) {
  const copy = UI_COPY[lang];
  const isFeatured = variant === 'featured';
  const visibleTags = project.stack.slice(0, MAX_VISIBLE_TAGS);
  const extraCount = project.stack.length - visibleTags.length;
  const displayIndex = String(index + 1).padStart(2, '0');
  const displayYear = project.date.slice(0, 4);

  return (
    <article
      className={`card matcha-card${isFeatured ? ' is-featured' : ''} rv`}
      style={{'--i': index} as CSSProperties}
    >
      <button
        type="button"
        className="card-trigger"
        onClick={() => onSelect(project)}
        aria-label={copy.cards.viewProjectAria(project.title)}
      >
        <MatchaCardLeafMotif />

        <div className="cb">
          <div className="card-head-band">
            <div className="card-meta-left">
              <span className="card-index">{displayIndex}</span>
              <span className="card-meta-sep" aria-hidden="true">
                /
              </span>
              <span className="card-cat-inline">
                {isFeatured && <CategoryGlyph cat={project.cat} />}
                <span>{getLocalizedCategory(project.cat, lang)}</span>
              </span>
              <span className="card-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="card-year">{displayYear}</span>
            </div>

            <span className="card-arrow-badge" aria-hidden="true">
              <ArrowUpRight className="card-arrow" size={16} />
            </span>
          </div>

          <div className="card-main">
            <p className="card-status-line">{project.status}</p>
            <h3 className="card-title">{project.title}</h3>
            <p className="card-desc">{project.desc}</p>
          </div>

          <div className="card-foot">
            <div className="card-stack" aria-label={copy.cards.techStackAria}>
              {visibleTags.map((tech, tagIdx) => (
                <span key={tech} className="card-stack-item">
                  {tagIdx > 0 && (
                    <span className="card-stack-dot" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{tech}</span>
                </span>
              ))}
              {extraCount > 0 && (
                <span className="card-stack-item card-stack-more">
                  <span className="card-stack-dot" aria-hidden="true">
                    ·
                  </span>
                  <span>+{extraCount}</span>
                </span>
              )}
            </div>
            {isFeatured && (
              <span className="card-open-hint" aria-hidden="true">
                {copy.cards.detailHint}
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
