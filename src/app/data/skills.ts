export type SkillLevel =
  | 'Familiar'
  | 'Basic'
  | 'Learning'
  | 'Developing'
  | 'Intermediate';

export interface SkillItem {
  name: string;
  summary: string;
  icon?: string;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming & Development',
    items: [
      {name: 'TypeScript', summary: 'Web & Perpus'},
      {name: 'Python', summary: 'CV & Toolkit'},
      {name: 'C++', summary: 'Dasar logika'},
      {name: 'PHP', summary: 'Server-side dasar'},
    ],
  },
  {
    category: 'Web Development',
    items: [
      {name: 'HTML', summary: 'Struktur halaman'},
      {name: 'CSS', summary: 'Gaya & layout'},
      {name: 'JavaScript', summary: 'Interaksi web'},
      {name: 'React', summary: 'UI komponen'},
      {name: 'Vite', summary: 'Build tooling'},
    ],
  },
  {
    category: 'UI/UX & Visual Design',
    items: [
      {name: 'Figma', summary: 'Desain UI/UX'},
      {name: 'UI/UX', summary: 'Eksplorasi konsep'},
      {name: 'Photoshop', summary: 'Desain grafis'},
      {name: 'Alight Motion', summary: 'Motion ringan'},
    ],
  },
  {
    category: 'Cybersecurity',
    items: [
      {name: 'Linux & CLI', summary: 'Sistem & terminal'},
      {name: 'CTF', summary: 'Latihan & JCC'},
      {name: 'Burp Suite', summary: 'Pengujian web'},
      {name: 'Docker', summary: 'Container lab'},
    ],
  },
  {
    category: 'Tools & Development Environment',
    items: [
      {name: 'Git', summary: 'Version control'},
      {name: 'GitHub', summary: 'Repositori kode'},
      {name: 'VS Code', summary: 'Code editor'},
      {name: 'Hyprland', summary: 'Desktop Linux'},
      {name: 'Ollama', summary: 'AI lokal'},
    ],
  },
  {
    category: 'Creative & Digital Media',
    items: [
      {name: 'Premiere Pro', summary: 'Editing video'},
      {name: 'After Effects', summary: 'Motion graphics'},
      {name: 'DaVinci Resolve', summary: 'Color & edit'},
      {name: 'CapCut', summary: 'Editing cepat'},
    ],
  },
];

export const SKILL_LEVELS: Partial<Record<string, SkillLevel>> = {
  TypeScript: 'Developing',
  Python: 'Developing',
  'C++': 'Basic',
  PHP: 'Basic',
  HTML: 'Intermediate',
  CSS: 'Developing',
  JavaScript: 'Developing',
  React: 'Developing',
  Vite: 'Familiar',
  Figma: 'Familiar',
  'UI/UX': 'Developing',
  Photoshop: 'Familiar',
  'Alight Motion': 'Learning',
  'Linux & CLI': 'Developing',
  CTF: 'Learning',
  'Burp Suite': 'Basic',
  Docker: 'Basic',
  Git: 'Familiar',
  GitHub: 'Familiar',
  'VS Code': 'Intermediate',
  Hyprland: 'Familiar',
  Ollama: 'Learning',
  'Premiere Pro': 'Familiar',
  'After Effects': 'Learning',
  'DaVinci Resolve': 'Learning',
  CapCut: 'Familiar',
};

export function getSkillLevel(skillName: string): SkillLevel {
  return SKILL_LEVELS[skillName] ?? 'Learning';
}
