export const CATEGORIES = [
  'Coding',
  'UI/UX',
  'Graphic',
  'Video',
  'Cyber',
  'Experiment',
  'Other',
] as const;

export type ProjectCategory = (typeof CATEGORIES)[number];

export interface ProjectDetails {
  overview: string;
  problemAndObjectives: string;
  developmentProcess: string;
  challengesAndSolutions: string;
  finalResults: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  cat: ProjectCategory;
  date: string;
  status: string;
  desc: string;
  stack: string[];
  feat?: boolean;
  image?: string;
  imageAlt?: string;
  repoUrl?: string;
  demoUrl?: string;
  details?: Partial<ProjectDetails>;
}

export const DEFAULT_PROJECT_DETAIL_COPY =
  'Test';

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'RPL TOOLKIT',
    cat: 'Coding',
    date: '2026-09-17',
    status: 'Pengembangan',
    desc: 'RPL Toolkit is a collection of small utilities and tools made for students, developers, and anyone who needs them',
    stack: ['Python', 'C++'],
    feat: true,
  },
  {
    id: 2,
    title: 'Desain Aplikasi',
    cat: 'UI/UX',
    date: '2026',
    status: 'Pengembangan',
    desc: 'Otw',
    stack: ['Figma'],
    feat: true,
  },
  {
    id: 3,
    title: 'Poster Graphic Design',
    cat: 'Graphic',
    date: '2025-',
    status: 'Berkembang',
    desc: '-',
    stack: ['Photoshop','Alight Motion'],
  },
  {
    id: 4,
    title: 'Video Edit',
    cat: 'Video',
    date: '2026-10',
    status: 'Berkembang',
    desc: 'Ganti dengan proyek video editing.',
    stack: ['Premiere Pro','After Effect','Davinci Resolve'],
  },
  {
    id: 5,
    title: 'Cyber Security',
    cat: 'Cyber',
    date: '2026',
    status: 'Berkembang',
    desc: 'Pengembangan',
    stack: ['Linux', 'Docker'],
    feat: true,
  },
  {
    id: 6,
    title: 'Proyek Lain',
    cat: 'Other',
    date: '2026-10',
    status: 'Otw',
    desc: 'Otw',
    stack: ['Otw'],
  },
];
