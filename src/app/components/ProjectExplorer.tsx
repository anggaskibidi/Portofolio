import {CATEGORIES, type ProjectItem} from '../data/projects';
import {
  getLocalizedCategory,
  UI_COPY,
  type Language,
} from '../i18n/translations';
import type {CategoryFilter, SortOption} from '../utils/projectFilters';
import {MatchaSwirlCrestSvg} from './MatchaOrnaments';
import {ProjectCard} from './ProjectCard';

interface ProjectExplorerProps {
  lang: Language;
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
  lang,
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
  const copy = UI_COPY[lang];

  return (
    <section className="wrap" id="explorer">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaSwirlCrestSvg />
      </div>
      <div className="eyebrow rv">{copy.sections.explorerEyebrow}</div>
      <h2 className="rv">{copy.sections.explorerTitle}</h2>

      <div
        className="tools"
        role="group"
        aria-label={copy.explorer.filterGroupAria}
      >
        {ALL_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`fc${activeCategory === category ? ' on' : ''}`}
            aria-pressed={activeCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category === 'Semua'
              ? copy.explorer.allCategory
              : getLocalizedCategory(category, lang)}
          </button>
        ))}
      </div>

      <div className="tools">
        <input
          id="q"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={copy.explorer.searchPlaceholder}
          aria-label={copy.explorer.searchAria}
        />
        <select
          id="sort"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
          aria-label={copy.explorer.sortAria}
        >
          <option value="date">{copy.explorer.sortDate}</option>
          <option value="cat">{copy.explorer.sortCat}</option>
        </select>
      </div>

      {projects.length > 0 ? (
        <div className="grid" id="all" data-testid="explorer-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              lang={lang}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state" id="all">
          <p className="empty" style={{margin: 0}}>
            {copy.explorer.emptyMessage}
          </p>
          <button type="button" className="fc" onClick={onResetFilters}>
            {copy.explorer.resetFilter}
          </button>
        </div>
      )}
    </section>
  );
}
