export type SkillLevel =
  | 'Learning'
  | 'Familiar'
  | 'Comfortable'
  | 'Experienced';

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
    category: 'Development',
    items: [
      {name: 'HTML', summary: 'Struktur halaman'},
      {name: 'CSS', summary: 'Gaya & layout'},
      {name: 'JavaScript', summary: 'Interaksi web'},
      {name: 'PHP', summary: 'Logika sisi server'},
      {name: 'C++', summary: 'Dasar pemrograman'},
      {name: 'React', summary: 'UI berbasis komponen'},
    ],
  },
  {
    category: 'Design',
    items: [
      {name: 'Figma', summary: 'Desain UI/UX'},
      {name: 'Photoshop', summary: 'Desain grafis'},
    ],
  },
  {
    category: 'Video Editing',
    items: [
      {name: 'Premiere Pro', summary: 'Editing video'},
      {name: 'CapCut', summary: 'Editing cepat'},
    ],
  },
  {
    category: 'Cybersecurity',
    items: [
      {name: 'Linux', summary: 'Sistem & CLI'},
      {name: 'Burp Suite', summary: 'Pengujian web'},
      {name: 'Docker', summary: 'Container'},
      {name: 'Basic Networking', summary: 'Dasar jaringan'},
    ],
  },
  {
    category: 'Other Tools',
    items: [
      {name: 'Git', summary: 'Version control'},
      {name: 'GitHub', summary: 'Kolaborasi kode'},
      {name: 'VS Code', summary: 'Code editor'},
    ],
  },
];

/* contoh: { HTML: 'Comfortable' }; pilihan: Learning, Familiar, Comfortable, Experienced. */
export const SKILL_LEVELS: Partial<Record<string, SkillLevel>> = {};

export function getSkillLevel(skillName: string): SkillLevel {
  return SKILL_LEVELS[skillName] ?? 'Learning';
}
