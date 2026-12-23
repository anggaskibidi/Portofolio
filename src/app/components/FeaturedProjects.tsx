import type {ProjectItem} from '../data/projects';
import {UI_COPY, type Language} from '../i18n/translations';
import {MatchaChawanSvg} from './MatchaOrnaments';
import {ProjectCard} from './ProjectCard';

interface FeaturedProjectsProps {
  lang: Language;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjects({
  lang,
  projects,
  onSelectProject,
}: FeaturedProjectsProps) {
  const copy = UI_COPY[lang];

  return (
    <section className="wrap" id="projects">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChawanSvg />
      </div>
      <div className="eyebrow rv">{copy.sections.featuredEyebrow}</div>
      <h2 className="rv">{copy.sections.featuredTitle}</h2>
      <div className="grid grid-featured" id="feat">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            lang={lang}
            project={project}
            index={index}
            variant="featured"
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
