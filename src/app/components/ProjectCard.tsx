import {useState, type CSSProperties} from 'react';
import type {ProjectItem} from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({project, index, onSelect}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;

  return (
    <article className="card rv" style={{'--i': index} as CSSProperties}>
      <button
        type="button"
        className="card-trigger"
        onClick={() => onSelect(project)}
        aria-label={`Lihat detail proyek ${project.title}`}
      >
        <div className="thumb" aria-hidden={!showImage}>
          {showImage ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              className="thumb-img"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <b>{project.cat[0]}</b>
          )}
        </div>
        <div className="cb">
          <div className="meta">
            <span>{project.cat}</span>
            <span className="st">{project.status}</span>
          </div>
          <h3>{project.title}</h3>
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
