import {CERTIFICATES, type CertificateItem} from '../data/certificates';
import {
  PROFILE,
  TIMELINE,
  EXPERIENCES,
  type ExperienceItem,
  type ExperienceType,
  type ProfileConfig,
  type TimelineItem,
} from '../data/profile';
import type {
  ProjectCategory,
  ProjectDetails,
  ProjectItem,
} from '../data/projects';
import {SKILL_GROUPS, type SkillGroup, type SkillLevel} from '../data/skills';

export type Language = 'en' | 'id';

export interface UiCopy {
  navAriaLabel: string;
  nav: {
    projects: string;
    explorer: string;
    about: string;
    experience: string;
    certificates: string;
    skills: string;
    guestbook: string;
    contact: string;
  };
  themeToggle: {
    toLightAria: string;
    toDarkAria: string;
    toLightTitle: string;
    toDarkTitle: string;
  };
  langToggle: {
    ariaLabel: string;
    toEnTitle: string;
    toIdTitle: string;
  };
  menu: {
    open: string;
    close: string;
  };
  hero: {
    viewWork: string;
    viewCertificates: string;
    getInTouch: string;
  };
  sections: {
    featuredEyebrow: string;
    featuredTitle: string;
    explorerEyebrow: string;
    explorerTitle: string;
    aboutEyebrow: string;
    aboutMetaTagline: string;
    experienceEyebrow: string;
    experienceTitle: string;
    certificatesEyebrow: string;
    certificatesTitle: string;
    certificatesIntro: string;
    skillsEyebrow: string;
    skillsTitle: string;
    skillsIntro: string;
  };
  explorer: {
    filterGroupAria: string;
    allCategory: string;
    searchPlaceholder: string;
    searchAria: string;
    sortAria: string;
    sortDate: string;
    sortCat: string;
    emptyMessage: string;
    resetFilter: string;
  };
  cards: {
    viewProjectAria: (title: string) => string;
    techStackAria: string;
    detailHint: string;
    viewExperienceAria: (title: string) => string;
    viewDetailAndPhoto: string;
    viewDetail: string;
    viewCertificateAria: (title: string) => string;
    comingSoonBadge: string;
    certComingSoonSub: string;
  };
  modals: {
    closeProjectAria: string;
    roleLabel: string;
    highlightsHeading: string;
    toolsHeading: string;
    repoLabel: string;
    repoPendingLabel: string;
    repoPendingTitle: string;
    liveDemoLabel: string;
    closeExperienceAria: string;
    photoComingSoon: string;
    storyHeading: string;
    expHighlightsHeading: string;
    closeCertificateAria: string;
    certComingSoonDesc: string;
    issuerLabel: string;
    openPdfLabel: string;
    viewCredentialLabel: string;
  };
  projectDetailHeadings: {
    overview: string;
    problemAndObjectives: string;
    developmentProcess: string;
    challengesAndSolutions: string;
    finalResults: string;
    keyLearning: string;
  };
  guestbook: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    intro: string;
    composeTitle: string;
    composeSubtitle: string;
    feedTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    replyLabel: (name: string) => string;
    replyPlaceholder: string;
    emojiButton: string;
    emojiPickerTitle: string;
    emojiEmpty: string;
    submit: string;
    replySubmit: string;
    sending: string;
    cooldown: (seconds: number) => string;
    postSuccess: string;
    replySuccess: string;
    reply: string;
    cancel: string;
    delete: string;
    deleteAria: string;
    confirmDelete: string;
    deleting: string;
    retry: string;
    emptyFeed: string;
    boundaryTitle: string;
    boundaryText: string;
    owner: {
      badge: string;
      signIn: string;
      signOut: string;
      switchAccount: string;
      signedInLabel: string;
      notAuthorized: string;
      signInCancelled: string;
    };
    errors: {
      nameRequired: string;
      nameTooLong: string;
      messageRequired: string;
      messageTooLong: string;
      loadFailed: string;
      sendFailed: string;
      deleteFailed: string;
      quotaExceeded: string;
      generic: string;
    };
  };
  contact: {
    copyEmail: string;
    copied: string;
  };
  footer: {
    tagline: string;
    navAriaLabel: string;
    leafAriaLabel: string;
  };
  backToTopAria: string;
  htmlMeta: {
    title: string;
    description: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    navAriaLabel: 'Main navigation',
    nav: {
      projects: 'Projects',
      explorer: 'Explorer',
      about: 'About',
      experience: 'Experience',
      certificates: 'Certificates',
      skills: 'Skills',
      guestbook: 'Guestbook',
      contact: 'Contact',
    },
    themeToggle: {
      toLightAria: 'Switch to light theme',
      toDarkAria: 'Switch to dark theme',
      toLightTitle: 'Light theme',
      toDarkTitle: 'Dark theme',
    },
    langToggle: {
      ariaLabel: 'Switch language between English and Indonesian',
      toEnTitle: 'Switch to English',
      toIdTitle: 'Ganti ke Bahasa Indonesia',
    },
    menu: {
      open: 'Open menu',
      close: 'Close menu',
    },
    hero: {
      viewWork: 'See My Work',
      viewCertificates: 'Certificates',
      getInTouch: 'Say Hi',
    },
    sections: {
      featuredEyebrow: 'Featured',
      featuredTitle: 'Projects I’m proud of',
      explorerEyebrow: 'Explorer',
      explorerTitle: 'Everything I’ve built & tried',
      aboutEyebrow: 'About',
      aboutMetaTagline: 'Code · UI/UX · Linux & CTF',
      experienceEyebrow: 'Experiences',
      experienceTitle: 'Competitions, projects & tech side-quests',
      certificatesEyebrow: 'Certificates',
      certificatesTitle: 'Certificates & milestones',
      certificatesIntro:
        'A few tech competition certificates I’ve earned so far—plus one open slot waiting for what’s next.',
      skillsEyebrow: 'Skills & Tools',
      skillsTitle: 'Tech & tools I’ve been playing with',
      skillsIntro:
        'Based on real projects, CTF practice, and experiments I’ve actually worked on—no inflated skill claims.',
    },
    explorer: {
      filterGroupAria: 'Filter projects by category',
      allCategory: 'All',
      searchPlaceholder: 'Search projects…',
      searchAria: 'Search projects',
      sortAria: 'Sort projects',
      sortDate: 'Newest',
      sortCat: 'Category',
      emptyMessage: 'No projects match that right now.',
      resetFilter: 'Reset filters',
    },
    cards: {
      viewProjectAria: (title) => `View details for ${title}`,
      techStackAria: 'Tech stack',
      detailHint: 'Details',
      viewExperienceAria: (title) => `View experience details for ${title}`,
      viewDetailAndPhoto: 'Details & photo',
      viewDetail: 'View details',
      viewCertificateAria: (title) => `View details for ${title}`,
      comingSoonBadge: 'Coming Soon',
      certComingSoonSub: 'Next certificate coming soon',
    },
    modals: {
      closeProjectAria: 'Close project details',
      roleLabel: 'Role',
      highlightsHeading: 'Highlights & Key Features',
      toolsHeading: 'Tools & Technologies',
      repoLabel: 'Repository ↗',
      repoPendingLabel: 'Repository (Soon)',
      repoPendingTitle: 'Repository will be published soon',
      liveDemoLabel: 'Live demo ↗',
      closeExperienceAria: 'Close experience details',
      photoComingSoon: 'No photo added yet.',
      storyHeading: 'Story & Details',
      expHighlightsHeading: 'Key Takeaways',
      closeCertificateAria: 'Close certificate details',
      certComingSoonDesc: 'This certificate will be added soon.',
      issuerLabel: 'Issued by',
      openPdfLabel: 'Open Original PDF ↗',
      viewCredentialLabel: 'View Credential ↗',
    },
    projectDetailHeadings: {
      overview: 'Overview',
      problemAndObjectives: 'What I Tried to Solve',
      developmentProcess: 'How It Came Together',
      challengesAndSolutions: 'Challenges & Fixes',
      finalResults: 'Where It’s At',
      keyLearning: 'What I Learned',
    },
    guestbook: {
      eyebrow: 'Guestbook',
      titleLead: 'Leave a',
      titleAccent: 'mark.',
      intro: 'Got a thought, feedback, or just wanna say hi? Drop a note here—no login needed.',
      composeTitle: 'Write a note',
      composeSubtitle: 'Pick a name and join the chat.',
      feedTitle: 'Recent notes',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      messageLabel: 'Comment',
      messagePlaceholder: 'Write your message here…',
      replyLabel: (name) => `Reply to ${name}`,
      replyPlaceholder: 'Write a reply…',
      emojiButton: 'Stickers',
      emojiPickerTitle: 'Pick a custom emoji',
      emojiEmpty: 'No custom PNG stickers added yet.',
      submit: 'Post note',
      replySubmit: 'Send reply',
      sending: 'Sending…',
      cooldown: (seconds) => `Wait ${seconds}s`,
      postSuccess: 'Note posted!',
      replySuccess: 'Reply posted!',
      reply: 'Reply',
      cancel: 'Cancel',
      delete: 'Delete',
      deleteAria: 'Delete this message',
      confirmDelete: 'Confirm',
      deleting: 'Deleting…',
      retry: 'Try again',
      emptyFeed: 'Nothing here yet—be the first to leave a note!',
      boundaryTitle: 'Guestbook hit a hiccup',
      boundaryText: 'Couldn’t display comments right now. Give it another try in a moment.',
      owner: {
        badge: 'Owner',
        signIn: 'Owner sign in',
        signOut: 'Sign out',
        switchAccount: 'Switch account',
        signedInLabel: 'Signed in as Owner',
        notAuthorized: 'This Google account isn’t listed as the owner. You can still post as a guest.',
        signInCancelled: 'Sign-in was closed before finishing.',
      },
      errors: {
        nameRequired: 'Drop a name first.',
        nameTooLong: 'Name can’t be longer than 40 characters.',
        messageRequired: 'Write a quick message before posting.',
        messageTooLong: 'Message is limited to 1000 characters.',
        loadFailed: 'Couldn’t load comments right now.',
        sendFailed: 'Couldn’t send your note. Try again in a bit.',
        deleteFailed: 'Couldn’t delete that message.',
        quotaExceeded: 'Daily guestbook limit reached—resets tomorrow (midnight Pacific).',
        generic: 'Double-check your name and message, then try again.',
      },
    },
    contact: {
      copyEmail: 'Copy email',
      copied: 'Copied ✓',
    },
    footer: {
      tagline: 'Building things with code, creativity, and curiosity.',
      navAriaLabel: 'Footer navigation',
      leafAriaLabel: 'Spin the matcha leaf',
    },
    backToTopAria: 'Back to top',
    htmlMeta: {
      title: 'Angga — Personal Portfolio',
      description:
        'Angga’s portfolio: a Software Engineering student building things with code, creativity, and curiosity.',
    },
  },
  id: {
    navAriaLabel: 'Navigasi utama',
    nav: {
      projects: 'Projects',
      explorer: 'Explorer',
      about: 'About',
      experience: 'Experience',
      certificates: 'Certificates',
      skills: 'Skills',
      guestbook: 'Guestbook',
      contact: 'Contact',
    },
    themeToggle: {
      toLightAria: 'Ganti ke tema terang',
      toDarkAria: 'Ganti ke tema gelap',
      toLightTitle: 'Tema terang',
      toDarkTitle: 'Tema gelap',
    },
    langToggle: {
      ariaLabel: 'Ubah bahasa antara Inggris dan Indonesia',
      toEnTitle: 'Switch to English',
      toIdTitle: 'Ganti ke Bahasa Indonesia',
    },
    menu: {
      open: 'Buka menu',
      close: 'Tutup menu',
    },
    hero: {
      viewWork: 'Lihat Karya',
      viewCertificates: 'Lihat Sertifikat',
      getInTouch: 'Hubungi Saya',
    },
    sections: {
      featuredEyebrow: 'Featured',
      featuredTitle: 'Proyek unggulan',
      explorerEyebrow: 'Explorer',
      explorerTitle: 'Semua karya & eksperimen',
      aboutEyebrow: 'About',
      aboutMetaTagline: 'Code · UI/UX · Linux & CTF',
      experienceEyebrow: 'Experiences',
      experienceTitle: 'Kompetisi, proyek & aktivitas teknis',
      certificatesEyebrow: 'Certificates',
      certificatesTitle: 'Sertifikat & pencapaian',
      certificatesIntro:
        'Sertifikat partisipasi kompetisi teknologi yang pernah diikuti beserta satu slot arsip yang segera menyusul.',
      skillsEyebrow: 'Skills & Tools',
      skillsTitle: 'Teknologi & alat yang dipelajari',
      skillsIntro:
        'Disusun berdasarkan proyek, latihan CTF, dan eksperimen yang pernah dikerjakan—bukan klaim keahlian instan.',
    },
    explorer: {
      filterGroupAria: 'Filter kategori proyek',
      allCategory: 'Semua',
      searchPlaceholder: 'Cari proyek…',
      searchAria: 'Cari proyek',
      sortAria: 'Urutkan',
      sortDate: 'Terbaru',
      sortCat: 'Kategori',
      emptyMessage: 'Tidak ada proyek yang cocok.',
      resetFilter: 'Reset filter',
    },
    cards: {
      viewProjectAria: (title) => `Lihat detail proyek ${title}`,
      techStackAria: 'Teknologi',
      detailHint: 'Detail',
      viewExperienceAria: (title) => `Lihat detail pengalaman ${title}`,
      viewDetailAndPhoto: 'Lihat detail & foto',
      viewDetail: 'Lihat detail',
      viewCertificateAria: (title) => `Lihat detail ${title}`,
      comingSoonBadge: 'Coming Soon',
      certComingSoonSub: 'Sertifikat berikutnya segera menyusul',
    },
    modals: {
      closeProjectAria: 'Tutup detail proyek',
      roleLabel: 'Peran',
      highlightsHeading: 'Poin & Fitur Utama',
      toolsHeading: 'Tools & Technologies',
      repoLabel: 'Repository ↗',
      repoPendingLabel: 'Repository (Segera)',
      repoPendingTitle: 'Repository akan segera dipublikasikan',
      liveDemoLabel: 'Live demo ↗',
      closeExperienceAria: 'Tutup detail pengalaman',
      photoComingSoon: 'Dokumentasi foto belum ditambahkan.',
      storyHeading: 'Cerita & Detail',
      expHighlightsHeading: 'Poin Penting',
      closeCertificateAria: 'Tutup detail sertifikat',
      certComingSoonDesc: 'Sertifikat ini akan segera ditambahkan.',
      issuerLabel: 'Penerbit',
      openPdfLabel: 'Buka PDF Asli ↗',
      viewCredentialLabel: 'Lihat Kredensial ↗',
    },
    projectDetailHeadings: {
      overview: 'Overview',
      problemAndObjectives: 'Problem & Objectives',
      developmentProcess: 'Development Process',
      challengesAndSolutions: 'Challenges & Solutions',
      finalResults: 'Final Results',
      keyLearning: 'Key Learning',
    },
    guestbook: {
      eyebrow: 'Ruang Komentar',
      titleLead: 'Tinggalkan',
      titleAccent: 'jejak.',
      intro: 'Ada pendapat atau sekadar ingin menyapa? Tulis pesanmu di sini tanpa perlu login.',
      composeTitle: 'Tulis komentar',
      composeSubtitle: 'Isi nama dan pesanmu untuk ikut berbincang.',
      feedTitle: 'Obrolan terbaru',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama kamu',
      messageLabel: 'Komentar',
      messagePlaceholder: 'Tulis pesan di sini…',
      replyLabel: (name) => `Balas ${name}`,
      replyPlaceholder: 'Tulis balasan…',
      emojiButton: 'Stiker',
      emojiPickerTitle: 'Pilih emoji custom',
      emojiEmpty: 'Belum ada stiker PNG custom yang ditambahkan.',
      submit: 'Kirim komentar',
      replySubmit: 'Kirim balasan',
      sending: 'Mengirim…',
      cooldown: (seconds) => `Tunggu ${seconds}d`,
      postSuccess: 'Komentar berhasil dikirim.',
      replySuccess: 'Balasan berhasil dikirim.',
      reply: 'Balas',
      cancel: 'Batal',
      delete: 'Hapus',
      deleteAria: 'Hapus pesan ini',
      confirmDelete: 'Yakin hapus',
      deleting: 'Menghapus…',
      retry: 'Coba lagi',
      emptyFeed: 'Belum ada komentar nih—jadi yang pertama menyapa!',
      boundaryTitle: 'Ruang komentar lagi bermasalah',
      boundaryText: 'Komentar belum bisa ditampilkan sekarang. Coba muat ulang sebentar lagi.',
      owner: {
        badge: 'Pemilik',
        signIn: 'Login pemilik',
        signOut: 'Keluar',
        switchAccount: 'Ganti akun',
        signedInLabel: 'Masuk sebagai Pemilik',
        notAuthorized: 'Akun Google ini bukan akun pemilik. Kamu tetap bisa komentar sebagai tamu.',
        signInCancelled: 'Login dibatalkan sebelum selesai.',
      },
      errors: {
        nameRequired: 'Isi nama kamu dulu ya.',
        nameTooLong: 'Nama maksimal 40 karakter.',
        messageRequired: 'Tulis pesan dulu sebelum mengirim.',
        messageTooLong: 'Komentar maksimal 1000 karakter.',
        loadFailed: 'Gagal memuat komentar saat ini.',
        sendFailed: 'Komentar gagal terkirim. Coba lagi sebentar.',
        deleteFailed: 'Gagal menghapus pesan.',
        quotaExceeded: 'Batas harian database tercapai—reset besok (tengah malam Pacific).',
        generic: 'Periksa kembali nama dan pesanmu lalu coba lagi.',
      },
    },
    contact: {
      copyEmail: 'Salin email',
      copied: 'Tersalin ✓',
    },
    footer: {
      tagline: 'Building things with code, creativity, and curiosity.',
      navAriaLabel: 'Navigasi footer',
      leafAriaLabel: 'Putar daun matcha',
    },
    backToTopAria: 'Kembali ke atas',
    htmlMeta: {
      title: 'Angga — Personal Portfolio',
      description:
        'Portfolio Angga: siswa RPL yang membangun hal-hal dengan kode, kreativitas, dan rasa ingin tahu.',
    },
  },
};

const PROFILE_EN: ProfileConfig = {
  ...PROFILE,
  avatarAlt: 'Angga Subekti profile photo',
  heroGreeting: 'Hey, I’m',
  heroName: 'Angga.',
  heroStatus: 'SE Student · SMKN 1 Sudimoro',
  heroLead:
    'A Software Engineering student learning by doing—building web apps, tinkering with UI/UX, and messing around with Linux, CTFs, and local AI.',
  aboutHeading: 'Learning by building real stuff',
  aboutParagraphs: [
    'I’m Angga Subekti, a Software Engineering (RPL) student at SMKN 1 Sudimoro. I’m super into web dev, UI/UX design, cybersecurity (CTFs), local AI experiments, Linux ricing, and video editing.',
    'I’m still learning as I go—so instead of dropping a fancy list of “expert” skills, I’d rather share what I’m actually building, the weird experiments I try, and the stuff I figured out along the way.',
  ],
  contactHeading: 'Got a cool idea or just wanna chat?',
  contactSubtitle:
    'Always down to talk about school projects, learning together, or fun tech experiments.',
};

const TIMELINE_EN: TimelineItem[] = [
  {
    title: 'Joined SMKN 1 Sudimoro — Software Engineering',
    description:
      'Started getting the hang of coding logic, basic software engineering, and how developers actually work.',
  },
  {
    title: 'Web Dev & School Projects',
    description:
      'Built up my HTML, CSS, JavaScript, TypeScript, and React basics through this portfolio and the Digital Library project.',
  },
  {
    title: 'UI/UX & Creative Stuff',
    description:
      'Played around with interface styles (Material You, Neo-brutalism Lite), poster design, and video editing.',
  },
  {
    title: 'Linux, CTFs & Team Comps',
    description:
      'Got comfy with the Linux CLI, practiced on picoCTF/TryHackMe/Bandit, and jumped into JCC and Play IT! PLUS CTF 2026.',
  },
  {
    title: 'Local AI & Open-Source Docs',
    description:
      'Testing out Ollama, tweaking Hyprland, and tidying up open-source projects like RPL TOOLKIT on GitHub.',
  },
];

const EXPERIENCE_TYPE_EN: Record<ExperienceType, string> = {
  Kompetisi: 'Competition',
  'Proyek & Kolaborasi': 'Projects & Collab',
  Eksplorasi: 'Exploration',
};

const EXPERIENCES_EN: Record<string, Partial<ExperienceItem>> = {
  jcc: {
    period: '2026',
    context: 'East Java Diskominfo · CTF Preliminary Round',
    shortSummary:
      'Made it past screening and teamed up for the prelims, cracking around 6 CTF challenges under the clock.',
    fullDescription:
      'Joined the Jatim Cybersecurity Competition (JCC) 2026 hosted by East Java’s Diskominfo alongside a teammate. We passed admin screening to compete in the Capture The Flag (CTF) prelims and managed to solve around six challenges before time ran out. Didn’t make the grand finals yet, but it gave us a real taste of what live cybersecurity comps feel like.',
    highlights: [
      'Passed admin screening and competed in the JCC 2026 preliminary round',
      'Teamed up with a partner and solved around 6 CTF challenges',
      'Sharpened task splitting, problem solving, and Linux CLI speed',
    ],
  },
  'play-it-plus': {
    period: 'Nov 2026',
    title: 'Play IT! PLUS CTF 2026 National Competition',
    context: 'State Polytechnic of Malang · Nov 6–20, 2026',
    shortSummary:
      'Competed in the Play IT! PLUS CTF national competition hosted by State Polytechnic of Malang (Polinema).',
    fullDescription:
      'Took part in the national Play IT! PLUS CTF (comPetition for Learning and Advancing Youth in Information Technology) hosted by State Polytechnic of Malang on November 6–20, 2026. It was a great hands-on run to test how carefully I could dig into CTF challenges, keep my gear coordinated, and stay locked in across the event.',
    highlights: [
      'Participant in the national Play IT! PLUS CTF by Polinema',
      'Practiced analyzing national-level Capture The Flag challenges',
      'Hands-on experience running a dual-workstation setup during comp hours',
    ],
    imageAlt:
      'Dual laptop and monitor workstation setup during Play IT! PLUS CTF 2026',
    imageCaption:
      'Desk setup snapshot while competing in Play IT! PLUS CTF (Nov 8, 2026).',
  },
  'school-personal-projects': {
    period: '2025 — Present',
    title: 'School Projects, Community Concepts & GitHub',
    context: 'Digital Library, RPL TOOLKIT, RPL ONE & Portfolio',
    shortSummary:
      'Building web apps and SE utilities while keeping GitHub repos and UI concepts neat.',
    fullDescription:
      'Designed and built a handful of software projects and class community concepts—from a Digital Library system for school and the open-source RPL TOOLKIT, to the RPL ONE class hub (“Code Beyond Limits”) and this portfolio. Along the way, I’ve been keeping repos tidy, writing honest READMEs, and experimenting with UI/UX.',
    highlights: [
      'Maintaining Portfolio, Digital Library, and RPL TOOLKIT repos on GitHub',
      'Designed UI concepts for RPL ONE Class Hub and Saka Bhayangkara',
      'Built a habit of writing clean, honest docs that match real progress',
    ],
  },
  'ctf-linux-lab': {
    period: 'Ongoing',
    title: 'CTF Practice, Linux Setup & Local AI',
    context: 'Self-Taught',
    shortSummary:
      'Dual/triple-booting Linux, ricing Hyprland, grinding CTF platforms, and testing Ollama locally.',
    fullDescription:
      'Outside of schoolwork, I like poking around operating systems and security: setting up dual/triple-boot Linux installs, customizing Hyprland desktops, living in the terminal, grinding challenges on OverTheWire Bandit, picoCTF, TryHackMe, and Hack The Box, and testing local LLMs & AI agents with Ollama.',
    highlights: [
      'Regular practice on OverTheWire Bandit, picoCTF, TryHackMe, and Hack The Box',
      'Using Burp Suite, Docker, Git, and the Linux CLI in everyday experiments',
      'Running and testing local LLM models via Ollama',
    ],
  },
};

const CERTIFICATES_EN: Record<string, Partial<CertificateItem>> = {
  'cert-jcc-2026': {
    slotLabel: 'Certificate 01',
    issuer: 'East Java Provincial Diskominfo',
    category: 'Cybersecurity · Participant',
    description:
      'Participant certificate (No: 000.6.4.1/432.346/114.5/2026) as a team member who cleared admin screening and competed in the preliminary round of Jatim Cybersecurity Competition 2026, hosted by East Java’s Communication and Informatics Office.',
    imageAlt:
      'Jatim Cybersecurity Competition 2026 participant certificate for Angga Subekti',
  },
  'cert-play-it-2026': {
    slotLabel: 'Certificate 02',
    title: 'Play IT! PLUS CTF 2026 National Competition',
    issuer: 'State Polytechnic of Malang',
    category: 'National CTF · Participant',
    description:
      'Participant certificate (No: 39534/PL2/KM/2026) for the national Play IT! PLUS CTF (comPetition for Learning and Advancing Youth in Information Technology), hosted by State Polytechnic of Malang from November 6–20, 2026.',
    imageAlt:
      'Play IT! PLUS CTF 2026 participant certificate for Angga Subekti',
  },
  'cert-coming-soon': {
    slotLabel: 'Certificate 03',
    title: 'Next Certificate',
    issuer: 'Coming Soon',
    year: 'Coming Soon',
    category: 'Certificate Archive',
    description:
      'The third slot is still open—I’ll drop the next certificate here once it’s ready.',
  },
};

const SKILL_SUMMARY_EN: Record<string, string> = {
  TypeScript: 'Web & Library app',
  Python: 'CV & Toolkit',
  'C++': 'Core logic',
  PHP: 'Server-side basics',
  HTML: 'Page structure',
  CSS: 'Styling & layout',
  JavaScript: 'Web interactivity',
  React: 'UI components',
  Vite: 'Build tooling',
  Figma: 'UI/UX design',
  'UI/UX': 'Concept exploration',
  Photoshop: 'Graphic design',
  'Alight Motion': 'Light motion',
  'Linux & CLI': 'OS & terminal',
  CTF: 'Practice & JCC',
  'Burp Suite': 'Web testing',
  Docker: 'Lab containers',
  Git: 'Version control',
  GitHub: 'Code repos',
  'VS Code': 'Code editor',
  Hyprland: 'Linux desktop',
  Ollama: 'Local AI',
  'Premiere Pro': 'Video editing',
  'After Effects': 'Motion graphics',
  'DaVinci Resolve': 'Color & edit',
  CapCut: 'Quick edits',
};

const SKILL_LEVEL_EN: Record<SkillLevel, string> = {
  Familiar: 'Familiar',
  Basic: 'Basic',
  Learning: 'Learning',
  Developing: 'Developing',
  Intermediate: 'Intermediate',
};

interface LocalizedProjectOverlay {
  title?: string;
  status: string;
  desc: string;
  details?: Partial<ProjectDetails>;
}

const PROJECTS_EN: Record<number, LocalizedProjectOverlay> = {
  1: {
    status: 'Live · Evolving',
    desc: 'My personal portfolio where I keep track of coding projects, UI/UX explorations, cybersecurity notes, and my journey as a Software Engineering student.',
    details: {
      role: 'Designer & Frontend Developer',
      overview:
        'A personal portfolio built with modular React components, soft organic shapes, and a calm matcha palette so it feels like my own space instead of a cookie-cutter template.',
      problemAndObjectives:
        'I wanted one central spot to document school builds, side experiments, design concepts, and competition runs honestly—not just a static list of buzzwords.',
      developmentProcess:
        'Put together clean components for the Hero, Featured Projects, filterable Project Explorer, detail modals, smooth light/dark theme sweep, and subtle micro-interactions.',
      highlights: [
        'Light & Dark theme with a smooth visual sweep',
        'Project Explorer with category filters, search, and sorting',
        'Adaptive project detail modal tailored to each project’s data',
        'Subtle scroll reveals, hover polish, and matcha ornaments',
      ],
      challengesAndSolutions:
        'Keeping animations feeling smooth without getting in the way of reading or accessibility. Handled it by honoring prefers-reduced-motion, pulling filter logic into utility helpers, and keeping contrast comfy in both themes.',
      finalResults:
        'Live online and actively growing as I add more builds, write-ups, and polish.',
      keyLearning:
        'Clean components and separating content from layout make updating a portfolio way easier over time.',
    },
  },
  2: {
    title: 'Digital Library',
    status: 'In Progress',
    desc: 'A school digital library concept connecting book catalogs, teacher/admin management, and student access in one simple web ecosystem.',
    details: {
      role: 'Concept & Developer',
      overview:
        'A software project for a school digital library that cleanly splits teacher/admin management from student browsing inside a single book catalog.',
      problemAndObjectives:
        'Managing books and hunting through catalogs by hand gets messy fast for both students and staff. The goal is a clean system with fast search, sorting, and filters that works smoothly on library PCs and student devices.',
      developmentProcess:
        'Mapped out core admin and student flows, sketched friendly UI layouts (including a playful hand-drawn concept), and started building the codebase on GitHub.',
      highlights: [
        'Separate roles for teachers/admins and students',
        'Book management and digital catalog with search, sort, and filters',
        'Planned desktop and Android support',
        'Future plans for an AI helper and iOS support once the core is solid',
      ],
      challengesAndSolutions:
        'The wishlist got pretty big (web, desktop/Android, even AI help). So I’m locking down the core catalog and data management first before piling on extras.',
      keyLearning:
        'Breaking a big idea into a realistic MVP and “later” milestones keeps things actually shippable.',
    },
  },
  3: {
    status: 'Early Build',
    desc: 'An open-source collection of small utilities and tools made to help Software Engineering students with everyday study and tech tasks.',
    details: {
      role: 'Creator & Developer',
      overview:
        'An open-source starter kit gathering practical mini-tools for SE students, paired with straightforward docs anyone can jump into.',
      problemAndObjectives:
        'SE students run into repetitive tech chores and quick utility needs all the time. I wanted a tidy set of simple tools with clear READMEs and an open structure others can build on.',
      developmentProcess:
        'Kicked things off in Python and C++, played with visual identity and app icon ideas for RPL TOOLKIT, and structured the repo so it’s easy to grow piece by piece.',
      highlights: [
        'Focused on practical tools SE students actually need',
        'Clean, well-structured README and documentation',
        'Custom app icon exploration for RPL TOOLKIT',
        'Open for contributions and gradual updates',
      ],
      challengesAndSolutions:
        'Making sure the docs only promise what’s actually built. Right now the focus is nailing the core structure and testing each utility one at a time.',
      keyLearning:
        'Honest docs and a simple icon matter just as much as the code when you want people to actually use an open-source project.',
    },
  },
  4: {
    status: 'In Progress',
    desc: 'A real-time webcam filter app powered by MediaPipe and OpenCV—pinch or frame a “portal” with your fingers to trigger 11 live visual effects.',
    details: {
      role: 'Developer',
      overview:
        'A real-time computer vision experiment built with Python, MediaPipe, and OpenCV where your fingers create a floating portal that swaps live camera filters on the fly.',
      problemAndObjectives:
        'Wanted to see how live hand landmark tracking works through a regular webcam and turn it into something actually fun to play with.',
      developmentProcess:
        'Hooked up MediaPipe finger tracking to OpenCV frame processing so a hand-framed portal triggers effects like Mono, Dual-Tone, Pixelate, Invert, Sepia, Blur, Thermal, Sketch, Glitch, Neon, and Galaxy.',
      highlights: [
        'Real-time finger gesture tracking with MediaPipe',
        'Dynamic “portal” window that follows your hands',
        '11 visual filters (Mono, Thermal, Sketch, Glitch, Neon, Galaxy, and more)',
      ],
      challengesAndSolutions:
        'Keeping the webcam smooth when heavier filters like Glitch or Dual-Tone kicked in. Fixed it by only processing the pixels inside the portal area when needed.',
      finalResults:
        'Working live prototype running smoothly on webcam with responsive gestures and switchable filters.',
    },
  },
  5: {
    status: 'Planning',
    desc: 'A class hub concept for RPL ONE (“Code Beyond Limits”) featuring a public landing page, member area, and a clean Neo-brutalism Lite vibe.',
    details: {
      role: 'Concept & UI Designer',
      overview:
        'A hub concept for the RPL ONE class community (“Code Beyond Limits”) pairing a public info page with a private login space for classmates.',
      problemAndObjectives:
        'Class info, schedules, and links always end up buried across group chats and random docs. The goal is one crisp, mobile-friendly spot that feels genuinely like an SE class space.',
      developmentProcess:
        'Planned the page flow (public landing + internal dashboard), picked a Neo-brutalism Lite dev vibe so it has personality without looking chaotic, and mapped out an MVP before adding any AI extras.',
      highlights: [
        'Public landing page plus login-only class member space',
        'One place for class updates, schedules, and resources',
        'Responsive Neo-brutalism Lite aesthetic for phone & desktop',
        'Optional AI assistant planned after the core MVP works smoothly',
      ],
      challengesAndSolutions:
        'Making Neo-brutalism stay easy to read on small phone screens. Going “Lite” kept the punchy contrast while leaving plenty of breathing room and clean typography.',
    },
  },
  6: {
    status: 'Design Concept',
    desc: 'A modern profile website concept for Saka Bhayangkara to showcase the organization, its activities, and membership info.',
    details: {
      role: 'Concept & UI Designer',
      overview:
        'A fresh web concept and interface layout aimed at introducing the Saka Bhayangkara organization online.',
      problemAndObjectives:
        'Activity recaps and org info didn’t have a dedicated, easy-to-browse home on the web. The goal was a clear, welcoming page structure that newcomers can scan right away.',
      developmentProcess:
        'Organized the essentials—identity, profile, and activities—then explored clean, responsive layouts across screen sizes.',
      highlights: [
        'Clear org profile and identity section',
        'Activity showcase for Saka Bhayangkara events',
        'Simple, easy-to-navigate responsive layout',
      ],
    },
  },
  7: {
    status: 'Comps & Learning',
    desc: 'My cybersecurity learning log—grinding CTF platforms and jumping into Jatim Cybersecurity Competition (JCC) 2026 and Play IT! PLUS CTF 2026.',
    details: {
      role: 'Competitor & Self-Learner',
      overview:
        'Notes and milestones from learning app security, Linux basics, and problem solving through Capture The Flag practice and provincial/national comps.',
      problemAndObjectives:
        'I wanted to understand how web apps and systems behave from a security angle—not just building features, but spotting weak spots and navigating straight from the terminal.',
      developmentProcess:
        'Practiced regularly on OverTheWire Bandit, picoCTF, TryHackMe, and Hack The Box; explored Burp Suite and Docker for testing; and competed in JCC 2026 (East Java Diskominfo) and Play IT! PLUS CTF 2026 (Polinema).',
      highlights: [
        'Competed in the JCC 2026 prelims (~6 CTF challenges solved)',
        'Competed in the national Play IT! PLUS CTF 2026 by Polinema',
        'Ongoing practice on OverTheWire Bandit, picoCTF, TryHackMe, and Hack The Box',
      ],
      challengesAndSolutions:
        'Juggling all kinds of unfamiliar CTF categories under a strict timer while still new to comps. Splitting tasks with a teammate, getting faster in the Linux CLI, and writing down solve patterns helped a ton.',
      finalResults:
        'Cracked around six challenges in the JCC 2026 prelims and picked up solid experience competing at both provincial and national levels.',
      keyLearning:
        'Consistent terminal practice and knowing the fundamentals beat memorizing random tools every time.',
    },
  },
  8: {
    status: 'Visual Exploration',
    desc: 'A playground of UI and visual ideas—from a hand-drawn digital library and RPL TOOLKIT icons to calm matcha palettes and Neo-brutalism Lite.',
    details: {
      role: 'UI/UX Explorer',
      overview:
        'An archive of visual directions and interface experiments across different concepts, including the hand-drawn Digital Library layout, RPL TOOLKIT icons, and this portfolio’s visual style.',
      problemAndObjectives:
        'Finding a distinct personality for each project so nothing feels copied from the same generic template.',
      developmentProcess:
        'Tried out contrasting directions—soft Material You sage/matcha palettes, cozy hand-drawn layouts, Neo-brutalism Lite for dev communities, plus lightweight hover and idle motion.',
      highlights: [
        'Hand-drawn UI layout concept for Digital Library',
        'App icon explorations for RPL TOOLKIT',
        'Warm sage/matcha design system on this portfolio',
        'Neo-brutalism Lite & dev aesthetic for RPL ONE',
      ],
      aiNote:
        'Quick transparency note: some concept visuals and reference assets in these explorations were made with AI help as idea starters, not all drawn from scratch by hand.',
    },
  },
  9: {
    status: 'Experiment',
    desc: 'After-school tech tinkering: dual/triple-booting Linux, ricing Hyprland, dialing in my terminal workflow, and running local AI models with Ollama.',
    details: {
      role: 'Technical Explorer',
      overview:
        'Hands-on side experiments to really get operating systems, juggle Windows and Linux dev setups, and test local AI without relying purely on the cloud.',
      problemAndObjectives:
        'Wanted to understand how a dev setup ticks under the hood, speed up daily work in the terminal, and experiment with local LLMs and agent workflows.',
      developmentProcess:
        'Set up dual/triple-boot partitions, tweaked Hyprland configs, got comfortable with Git/GitHub over CLI, and spun up local language models via Ollama.',
      highlights: [
        'Dual/triple-boot Windows & Linux environment',
        'Custom Hyprland desktop setup on Linux',
        'Local LLM and AI Agent experiments with Ollama',
        'Daily project workflow powered by Git, GitHub, and CLI',
      ],
      challengesAndSolutions:
        'Keeping configs stable across distros/reboots and squeezing local models onto modest hardware. Solved by documenting working configs and sticking with lighter models that fit my specs.',
    },
  },
  10: {
    title: 'Graphic Design & Posters',
    status: 'Growing',
    desc: 'Poster layouts and graphic visuals made in Photoshop and Alight Motion while sharpening the creative side alongside coding.',
    details: {
      role: 'Visual Designer',
      overview:
        'A growing collection of poster designs and digital graphics built to practice layout composition, typography, and color balance.',
      developmentProcess:
        'Experimenting with poster layouts and simple visual effects in Adobe Photoshop and Alight Motion. Curating the best pieces to showcase here bit by bit.',
    },
  },
  11: {
    status: 'Growing',
    desc: 'Video edits and light motion graphics using Premiere Pro, After Effects, DaVinci Resolve, and CapCut.',
    details: {
      role: 'Video Editor',
      overview:
        'Editing projects and short clips made to practice pacing, basic color grading, and playful motion graphics.',
      developmentProcess:
        'Cutting stories together in Premiere Pro and CapCut, layering motion/effects in After Effects, and playing with color grading in DaVinci Resolve. Putting together a highlight reel soon.',
    },
  },
};

const CATEGORY_EN: Record<ProjectCategory, string> = {
  Coding: 'Coding',
  'UI/UX': 'UI/UX',
  Graphic: 'Graphic',
  Video: 'Video',
  Cyber: 'Cyber',
  Experiment: 'Experiment',
  Other: 'Other',
};

export function getLocalizedProfile(lang: Language): ProfileConfig {
  return lang === 'en' ? PROFILE_EN : PROFILE;
}

export function getLocalizedTimeline(lang: Language): TimelineItem[] {
  return lang === 'en' ? TIMELINE_EN : TIMELINE;
}

export function getLocalizedExperiences(lang: Language): ExperienceItem[] {
  if (lang === 'id') {
    return EXPERIENCES;
  }
  return EXPERIENCES.map((item) => ({
    ...item,
    ...EXPERIENCES_EN[item.id],
  }));
}

export function getLocalizedExperienceType(
  type: ExperienceType,
  lang: Language,
): string {
  return lang === 'en' ? EXPERIENCE_TYPE_EN[type] : type;
}

export function getLocalizedCertificates(lang: Language): CertificateItem[] {
  if (lang === 'id') {
    return ['cert-jcc-2026', 'cert-play-it-2026', 'cert-coming-soon'].map(
      (id) => CERTIFICATES_ID_MAP[id],
    );
  }
  return Object.values(CERTIFICATES_ID_MAP).map((cert) => ({
    ...cert,
    ...CERTIFICATES_EN[cert.id],
  }));
}

const CERTIFICATES_ID_MAP: Record<string, CertificateItem> = Object.fromEntries(
  CERTIFICATES.map((c) => [c.id, c]),
);

export function getLocalizedSkillGroups(lang: Language): SkillGroup[] {
  if (lang === 'id') {
    return SKILL_GROUPS;
  }
  return SKILL_GROUPS.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      summary: SKILL_SUMMARY_EN[item.name] ?? item.summary,
    })),
  }));
}

export function getLocalizedSkillLevel(
  level: SkillLevel,
  lang: Language,
): string {
  return lang === 'en' ? SKILL_LEVEL_EN[level] : level;
}

export function getLocalizedProject(
  project: ProjectItem,
  lang: Language,
): ProjectItem {
  if (lang === 'id') {
    return project;
  }
  const overlay = PROJECTS_EN[project.id];
  if (!overlay) {
    return project;
  }
  return {
    ...project,
    title: overlay.title ?? project.title,
    status: overlay.status,
    desc: overlay.desc,
    details: project.details
      ? {
          ...project.details,
          ...overlay.details,
        }
      : overlay.details,
  };
}

export function getLocalizedCategory(
  cat: ProjectCategory,
  lang: Language,
): string {
  return lang === 'en' ? CATEGORY_EN[cat] : cat;
}
