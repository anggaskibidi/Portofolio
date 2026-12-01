export interface TimelineItem {
  title: string;
  description: string;
}

export type ExperienceType = 'Kompetisi' | 'Proyek & Kolaborasi' | 'Eksplorasi';

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  period: string;
  title: string;
  context: string;
  shortSummary: string;
  fullDescription: string;
  highlights: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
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
  avatarUrl: '/images/pp.jpg',
  avatarAlt: 'Foto profil Angga Subekti',
  heroGreeting: 'Hey, I’m',
  heroName: 'Angga.',
  heroStatus: 'Pelajar RPL · SMKN 1 Sudimoro',
  heroLead:
    'Pelajar Rekayasa Perangkat Lunak yang belajar sambil membangun aplikasi web, merancang antarmuka, dan mengeksplorasi Linux, CTF, serta AI lokal.',
  aboutHeading: 'Belajar lewat proses dan karya nyata',
  aboutParagraphs: [
    'Saya Angga Subekti, siswa SMKN 1 Sudimoro jurusan Rekayasa Perangkat Lunak (RPL). Saya tertarik pada pengembangan web, UI/UX design, cybersecurity (CTF), eksperimen AI lokal, kustomisasi Linux, serta editing video.',
    'Saya masih dalam proses belajar—karena itu saya lebih memilih menunjukkan proyek yang sedang dibangun, eksperimen yang dicoba, serta kendala yang dipelajari daripada sekadar menuliskan daftar kemampuan.',
  ],
  contactHeading: 'Punya ide menarik atau ingin berdiskusi?',
  contactSubtitle:
    'Terbuka untuk ngobrol soal proyek sekolah, kolaborasi belajar, atau eksperimen teknologi baru.',
  email: 'anggasubekti996@gmail.com',
  githubUrl: 'https://github.com/anggaskibidi',
  linkedinUrl: 'tiktok.com/@angga_skibidi',
  floatingBadges: [
    {label: 'React', style: {top: '6%', left: '0', delay: '0s'}},
    {label: 'Figma', style: {top: '20%', right: '-2%', delay: '-2s'}},
    {label: 'Linux', style: {bottom: '22%', left: '-4%', delay: '-4s'}},
    {label: 'TypeScript', style: {bottom: '2%', right: '30%', delay: '-1s'}},
  ],
};

export const TIMELINE: TimelineItem[] = [
  {
    title: 'Masuk SMKN 1 Sudimoro — Jurusan RPL',
    description:
      'Mulai mengenal logika pemrograman, dasar software engineering, dan alur kerja developer.',
  },
  {
    title: 'Web Development & Proyek Sekolah',
    description:
      'Membangun fondasi HTML, CSS, JavaScript, TypeScript, dan React lewat portofolio serta proyek Perpustakaan Digital.',
  },
  {
    title: 'UI/UX & Karya Kreatif',
    description:
      'Mengeksplorasi desain antarmuka (Material You, Neo-brutalism Lite), desain grafis poster, dan video editing.',
  },
  {
    title: 'Linux, CTF & Kompetisi Tim',
    description:
      'Mengenal Linux CLI, latihan di picoCTF/TryHackMe/Bandit, serta ikut JCC dan Play IT! PLUS CTF 2026.',
  },
  {
    title: 'Eksperimen AI Lokal & Dokumentasi Terbuka',
    description:
      'Menguji Ollama, Hyprland, dan merapikan proyek open-source seperti RPL TOOLKIT di GitHub.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'jcc',
    type: 'Kompetisi',
    period: '2026',
    title: 'Jatim Cybersecurity Competition (JCC) 2026',
    context: 'Diskominfo Prov. Jawa Timur · Babak Penyisihan CTF',
    shortSummary:
      'Lolos seleksi administrasi dan mengikuti babak penyisihan bersama rekan tim dengan menuntaskan sekitar 6 tantangan CTF.',
    fullDescription:
      'Mengikuti ajang Jatim Cybersecurity Competition (JCC) 2026 yang diselenggarakan oleh Dinas Komunikasi dan Informatika Provinsi Jawa Timur bersama seorang rekan satu tim. Tim kami lolos seleksi administrasi untuk bertanding di babak penyisihan Capture The Flag (CTF) dan berhasil menyelesaikan sekitar enam tantangan di bawah batas waktu. Meski belum melaju ke grand final, pengalaman ini memberi gambaran nyata mengenai ritme kompetisi keamanan siber.',
    highlights: [
      'Lolos seleksi administrasi dan mengikuti babak penyisihan JCC 2026',
      'Berpartisipasi sebagai tim bersama satu rekan dan menyelesaikan sekitar 6 tantangan CTF',
      'Melatih pembagian tugas, problem solving, dan penggunaan Linux CLI',
    ],
  },
  {
    id: 'play-it-plus',
    type: 'Kompetisi',
    period: 'Nov 2026',
    title: 'Kompetisi Nasional Play IT! PLUS CTF 2026',
    context: 'Politeknik Negeri Malang · 6–20 November 2026',
    shortSummary:
      'Berpartisipasi sebagai peserta dalam Kompetisi Nasional Play IT! PLUS CTF yang diselenggarakan Politeknik Negeri Malang.',
    fullDescription:
      'Mengikuti rangkaian Kompetisi Nasional Play IT! PLUS CTF (comPetition for Learning and Advancing Youth in Information Technology) yang diselenggarakan oleh Politeknik Negeri Malang pada 6–20 November 2026. Kompetisi ini menjadi ruang belajar langsung untuk menguji ketelitian analisis tantangan CTF, koordinasi perangkat kerja, dan ketahanan fokus selama perlombaan berlangsung.',
    highlights: [
      'Peserta Kompetisi Nasional Play IT! PLUS CTF oleh Politeknik Negeri Malang',
      'Mengasah analisis tantangan Capture The Flag tingkat nasional',
      'Pengalaman langsung mengelola setup kerja tim saat kompetisi berlangsung',
    ],
    imageUrl: '/assets/aistudio/IMG_20261108_130535_6a46f7c6.jpg',
    imageAlt:
      'Setup dua workstation laptop dan monitor saat mengikuti Play IT! PLUS CTF 2026',
    imageCaption:
      'Dokumentasi setup meja kerja saat mengikuti rangkaian Play IT! PLUS CTF (8 November 2026).',
  },
  {
    id: 'school-personal-projects',
    type: 'Proyek & Kolaborasi',
    period: '2025 — Sekarang',
    title: 'Proyek Sekolah, Konsep Komunitas & GitHub',
    context: 'Perpustakaan Digital, RPL TOOLKIT, RPL ONE & Portofolio',
    shortSummary:
      'Membangun proyek web dan utilitas RPL sambil mengelola repositori GitHub dan desain antarmuka.',
    fullDescription:
      'Merancang dan mengembangkan beberapa proyek perangkat lunak maupun konsep komunitas kelas, mulai dari sistem Perpustakaan Digital untuk sekolah, proyek open-source RPL TOOLKIT, hub komunitas kelas RPL ONE ("Code Beyond Limits"), hingga website portofolio ini. Seluruh prosesnya dibarengi pengelolaan repositori GitHub, penulisan README, serta eksplorasi UI/UX.',
    highlights: [
      'Mengelola repositori Portofolio, Perpustakaan Digital, dan RPL TOOLKIT di GitHub',
      'Merancang konsep antarmuka RPL ONE Class Hub dan Saka Bhayangkara',
      'Membiasakan dokumentasi proyek yang rapi dan jujur sesuai progres nyata',
    ],
  },
  {
    id: 'ctf-linux-lab',
    type: 'Eksplorasi',
    period: 'Berkelanjutan',
    title: 'Latihan CTF, Linux Environment & Local AI',
    context: 'Belajar Mandiri',
    shortSummary:
      'Eksplorasi dual/triple boot Linux, Hyprland, latihan platform CTF, dan pengujian Ollama.',
    fullDescription:
      'Di luar tugas sekolah, saya rutin bereksperimen dengan lingkungan sistem operasi dan keamanan siber: mengatur dual/triple boot Linux, melakukan kustomisasi desktop Hyprland, membiasakan workflow terminal, berlatih soal di OverTheWire Bandit, picoCTF, TryHackMe, dan Hack The Box, serta menguji model AI lokal dan AI Agent menggunakan Ollama.',
    highlights: [
      'Latihan rutin di OverTheWire Bandit, picoCTF, TryHackMe, dan Hack The Box',
      'Menggunakan Burp Suite, Docker, Git, dan Linux CLI dalam eksperimen harian',
      'Menjalankan dan menguji model LLM lokal lewat Ollama',
    ],
  },
];
