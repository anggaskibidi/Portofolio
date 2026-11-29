import {CATEGORIES, type ProjectItem} from '../data/projects';
import type {CategoryFilter, SortOption} from '../utils/projectFilters';
import {MatchaSwirlCrestSvg} from './MatchaOrnaments';
import {ProjectCard} from './ProjectCard';

interface ProjectExplorerProps {
  projects: ProjectItem[];
  activeCategory: CategoryFilter;
  searchQuery: string;
  sortBy: SortOption;
  onCategoryChange: (category: CategoryFilter) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const ALL_CATEGORIES: CategoryFilter[] = ['Semua', ...CATEGORIES];

export function ProjectExplorer({
  projects,
  activeCategory,
  searchQuery,
  sortBy,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onSelectProject,
}: ProjectExplorerProps) {
  return (
    <section className="wrap" id="explorer">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaSwirlCrestSvg />
      </div>
      <div className="eyebrow rv">Explorer</div>
      <h2 className="rv">Semua karya &amp; eksperimen</h2>

      <div className="tools" role="group" aria-label="Filter kategori proyek">
        {ALL_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`fc${activeCategory === category ? ' on' : ''}`}
            aria-pressed={activeCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="tools">
        <input
          id="q"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Cari proyek…"
          aria-label="Cari proyek"
        />
        <select
          id="sort"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
          aria-label="Urutkan"
        >
          <option value="date">Terbaru</option>
          <option value="cat">Kategori</option>
        </select>
      </div>

      {projects.length > 0 ? (
        <div className="grid" id="all" data-testid="explorer-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state" id="all">
          <p className="empty" style={{margin: 0}}>
            Tidak ada proyek yang cocok.
          </p>
          <button type="button" className="fc" onClick={onResetFilters}>
            Reset filter
          </button>
        </div>
      )}
    </section>
  );
}
