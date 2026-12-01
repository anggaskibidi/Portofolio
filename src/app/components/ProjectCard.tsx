import {ArrowUpRight} from 'lucide-react';
import type {CSSProperties} from 'react';
import type {ProjectItem} from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

const MAX_VISIBLE_TAGS = 4;

export function ProjectCard({project, index, onSelect}: ProjectCardProps) {
  const visibleTags = project.stack.slice(0, MAX_VISIBLE_TAGS);
  const extraCount = project.stack.length - visibleTags.length;

  return (
    <article
      className="card card-text-only rv"
      style={{'--i': index} as CSSProperties}
    >
      <button
        type="button"
        className="card-trigger"
        onClick={() => onSelect(project)}
        aria-label={`Lihat detail proyek ${project.title}`}
      >
        <div className="cb">
          <div className="meta">
            <span>
              {project.cat} · {project.date}
            </span>
            <span className="st">{project.status}</span>
          </div>
          <div className="card-title-row">
            <h3>{project.title}</h3>
            <ArrowUpRight className="card-arrow" size={17} aria-hidden="true" />
          </div>
          <p className="card-desc">{project.desc}</p>
          <div className="tags">
            {visibleTags.map((tech) => (
              <code key={tech}>{tech}</code>
            ))}
            {extraCount > 0 && (
              <code className="tag-more">+{extraCount}</code>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
