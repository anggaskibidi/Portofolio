import type {ProjectItem} from '../data/projects';

export interface ProjectDetailSection {
  key:
    | 'overview'
    | 'problemAndObjectives'
    | 'developmentProcess'
    | 'challengesAndSolutions'
    | 'finalResults'
    | 'keyLearning';
  heading: string;
  body: string;
}

export type ProjectDetailHeadings = Record<ProjectDetailSection['key'], string>;

const DEFAULT_HEADINGS: ProjectDetailHeadings = {
  overview: 'Overview',
  problemAndObjectives: 'Problem & Objectives',
  developmentProcess: 'Development Process',
  challengesAndSolutions: 'Challenges & Solutions',
  finalResults: 'Final Results',
  keyLearning: 'Key Learning',
};

export function buildProjectDetailSections(
  project: ProjectItem | null | undefined,
  headings: ProjectDetailHeadings = DEFAULT_HEADINGS,
): {
  beforeStack: ProjectDetailSection[];
  afterStack: ProjectDetailSection[];
} {
  if (!project?.details) {
    return {beforeStack: [], afterStack: []};
  }

  const {details} = project;

  const pickSection = (
    key: ProjectDetailSection['key'],
    heading: string,
    raw: string | undefined,
  ): ProjectDetailSection | null => {
    const trimmed = raw?.trim();
    if (!trimmed) {
      return null;
    }
    return {key, heading, body: trimmed};
  };

  const beforeStack = [
    pickSection('overview', headings.overview, details.overview),
    pickSection(
      'problemAndObjectives',
      headings.problemAndObjectives,
      details.problemAndObjectives,
    ),
    pickSection(
      'developmentProcess',
      headings.developmentProcess,
      details.developmentProcess,
    ),
  ].filter((item): item is ProjectDetailSection => item !== null);

  const afterStack = [
    pickSection(
      'challengesAndSolutions',
      headings.challengesAndSolutions,
      details.challengesAndSolutions,
    ),
    pickSection('finalResults', headings.finalResults, details.finalResults),
    pickSection('keyLearning', headings.keyLearning, details.keyLearning),
  ].filter((item): item is ProjectDetailSection => item !== null);

  return {beforeStack, afterStack};
}
