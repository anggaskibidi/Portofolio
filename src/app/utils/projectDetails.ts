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

export function buildProjectDetailSections(
  project: ProjectItem | null | undefined,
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
    pickSection('overview', 'Overview', details.overview),
    pickSection(
      'problemAndObjectives',
      'Problem & Objectives',
      details.problemAndObjectives,
    ),
    pickSection(
      'developmentProcess',
      'Development Process',
      details.developmentProcess,
    ),
  ].filter((item): item is ProjectDetailSection => item !== null);

  const afterStack = [
    pickSection(
      'challengesAndSolutions',
      'Challenges & Solutions',
      details.challengesAndSolutions,
    ),
    pickSection('finalResults', 'Final Results', details.finalResults),
    pickSection('keyLearning', 'Key Learning', details.keyLearning),
  ].filter((item): item is ProjectDetailSection => item !== null);

  return {beforeStack, afterStack};
}
