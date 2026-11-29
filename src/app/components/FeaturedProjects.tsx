import type {ProjectItem} from '../data/projects';
import {MatchaChawanSvg} from './MatchaOrnaments';
import {ProjectCard} from './ProjectCard';

interface FeaturedProjectsProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjects({
  projects,
  onSelectProject,
}: FeaturedProjectsProps) {
  return (
    <section className="wrap" id="projects">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChawanSvg />
      </div>
      <div className="eyebrow rv">Featured</div>
      <h2 className="rv">Proyek unggulan</h2>
      <div className="grid" id="feat">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
