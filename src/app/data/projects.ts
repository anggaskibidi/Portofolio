export const CATEGORIES = [
  'Coding',
  'UI/UX',
  'Graphic',
  'Video',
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
    title: 'Proyek Coding (contoh)',
    cat: 'Coding',
    date: '2026-03',
    status: 'Placeholder',
    desc: 'Ganti dengan deskripsi singkat proyekmu.',
    stack: ['HTML', 'CSS', 'JS'],
    feat: true,
  },
  {
    id: 2,
    title: 'Desain Aplikasi (contoh)',
    cat: 'UI/UX',
    date: '2026-05',
    status: 'Placeholder',
    desc: 'Ganti dengan proyek desain di Figma.',
    stack: ['Figma'],
    feat: true,
  },
  {
    id: 3,
    title: 'Poster Grafis (contoh)',
    cat: 'Graphic',
    date: '2026-06',
    status: 'Placeholder',
    desc: 'Ganti dengan karya desain grafismu.',
    stack: ['Photoshop'],
  },
  {
    id: 4,
    title: 'Video Edit (contoh)',
    cat: 'Video',
    date: '2026-08',
    status: 'Placeholder',
    desc: 'Ganti dengan proyek video editing.',
    stack: ['Premiere Pro'],
  },
  {
    id: 5,
    title: 'Eksperimen Keamanan (contoh)',
    cat: 'Experiment',
    date: '2026-09',
    status: 'Placeholder',
    desc: 'Ganti dengan eksperimen lab Linux atau jaringan.',
    stack: ['Linux', 'Docker'],
    feat: true,
  },
  {
    id: 6,
    title: 'Proyek Lain (contoh)',
    cat: 'Other',
    date: '2026-10',
    status: 'Placeholder',
    desc: 'Ganti dengan proyek lainnya.',
    stack: ['Git'],
  },
];
