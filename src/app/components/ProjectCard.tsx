import {ArrowUpRight} from 'lucide-react';
import type {CSSProperties} from 'react';
import type {ProjectItem} from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({project, index, onSelect}: ProjectCardProps) {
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
            <span>{project.cat}</span>
            <span className="st">{project.status}</span>
          </div>
          <div className="card-title-row">
            <h3>{project.title}</h3>
            <ArrowUpRight className="card-arrow" size={17} aria-hidden="true" />
          </div>
          <p>{project.desc}</p>
          <div className="tags">
            {project.stack.map((tech) => (
              <code key={tech}>{tech}</code>
            ))}
          </div>
        </div>
      </button>
    </article>
  );
}
