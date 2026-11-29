export interface TimelineItem {
  title: string;
  description: string;
}

export interface ProfileConfig {
  brandName: string;
  footerBrand: string;
  avatarUrl?: string;
  avatarAlt?: string;
  heroGreeting: string;
  heroName: string;
  heroStatus: string;
  heroLead: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  contactHeading: string;
  contactSubtitle: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  floatingBadges: Array<{
    label: string;
    style: {
      top?: string;
      bottom?: string;
      left?: string;
      right?: string;
      delay: string;
    };
  }>;
}

export const PROFILE: ProfileConfig = {
  brandName: 'Angga Subekti',
  footerBrand: 'angga.',
  // avatarUrl: '/images/pp-angga.jpg',
  // avatarAlt: 'Foto profil Angga',
  heroGreeting: 'Hey, I’m',
  heroName: 'Angga.',
  heroStatus: 'Sedang membangun portfolio ini',
  heroLead:
    'A student who enjoys building digital experiences through code, design, and creative experiments.',
  aboutHeading: 'Belajar sambil membangun',
  aboutParagraphs: [
    'Saya Angga, siswa SMK Negeri 1 Sudimoro dengan jurusan Rekayasa Perangkat Lunak. Saya tertarik pada teknologi dan kreativitas: dari menulis kode, merancang antarmuka, sampai mengedit video dan mempelajari dasar keamanan siber.',
    'Fokus belajar saat ini: web development dengan React, desain UI/UX, dan dasar cybersecurity.',
  ],
  contactHeading: 'Have an interesting idea? Let’s build something.',
  contactSubtitle: 'Terbuka untuk diskusi, kolaborasi, dan proyek baru.',
  email: 'anggasubekti996@gmail.com',
  githubUrl: 'https://github.com/anggaskibidi',
  linkedinUrl: 'tiktok.com/@angga_skibidi',
  floatingBadges: [
    {label: 'React', style: {top: '6%', left: '0', delay: '0s'}},
    {label: 'Figma', style: {top: '20%', right: '-2%', delay: '-2s'}},
    {label: 'Linux', style: {bottom: '22%', left: '-4%', delay: '-4s'}},
    {label: 'JavaScript', style: {bottom: '2%', right: '34%', delay: '-1s'}},
  ],
};

export const TIMELINE: TimelineItem[] = [
  {
    title: 'Masuk SMK jurusan RPL',
    description: 'Mulai belajar dasar pemrograman dan logika.',
  },
  {
    title: 'Web dasar',
    description: 'HTML, CSS, dan JavaScript.',
  },
  {
    title: 'Desain & kreativitas',
    description: 'Figma, Photoshop, dan video editing.',
  },
  {
    title: 'Eksplorasi cybersecurity',
    description: 'Linux, jaringan dasar, dan alat keamanan.',
  },
  {
    title: 'Membangun portfolio',
    description: 'Merangkum semuanya di satu tempat.',
  },
];
