import type {ProjectCategory, ProjectItem} from '../data/projects';

export type CategoryFilter = 'Semua' | ProjectCategory;
export type SortOption = 'date' | 'cat';

export interface ProjectFilterCriteria {
  category: CategoryFilter;
  query: string;
  sortBy: SortOption;
}

export function getFeaturedProjects(projects: readonly ProjectItem[]): ProjectItem[] {
  return projects.filter((project) => Boolean(project.feat));
}

export function filterAndSortProjects(
  projects: readonly ProjectItem[],
  criteria: ProjectFilterCriteria,
): ProjectItem[] {
  const normalizedQuery = criteria.query.toLowerCase().trim();

  const filtered = projects.filter((project) => {
    const matchesCategory =
      criteria.category === 'Semua' || project.cat === criteria.category;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.desc,
      project.cat,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (criteria.sortBy === 'date') {
      const dateCompare = b.date.localeCompare(a.date);
      return dateCompare !== 0 ? dateCompare : a.id - b.id;
    }

    const catCompare = a.cat.localeCompare(b.cat);
    return catCompare !== 0 ? catCompare : b.date.localeCompare(a.date);
  });
}
