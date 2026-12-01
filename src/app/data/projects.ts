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
  keyLearning: string;
  highlights: string[];
  role: string;
  aiNote: string;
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
  repoPending?: boolean;
  details?: Partial<ProjectDetails>;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'Personal Portfolio Website',
    cat: 'Coding',
    date: '2026',
    status: 'Dipublikasikan · Berkembang',
    desc: 'Website portofolio personal untuk merangkum identitas, proyek coding, eksplorasi UI/UX, cybersecurity, dan perjalanan belajar saya di jurusan RPL.',
    stack: ['React', 'TypeScript', 'Vite', 'CSS', 'Motion'],
    feat: true,
    repoUrl: 'https://github.com/anggaskibidi/Portofolio',
    demoUrl: 'https://angga-portofolio-six.vercel.app/',
    details: {
      role: 'Designer & Frontend Developer',
      overview:
        'Website portofolio personal yang dibangun menggunakan struktur komponen React (src/app/*.tsx) dengan pendekatan desain Material You dan palet Warm Sage Green agar terasa personal dan tidak generik.',
      problemAndObjectives:
        'Saya membutuhkan satu tempat terpusat untuk mendokumentasikan proyek sekolah, eksperimen mandiri, karya desain, dan pengalaman kompetisi secara jujur—bukan sekadar daftar skill statis.',
      developmentProcess:
        'Menyusun arsitektur komponen modular untuk Hero, Featured Projects, Project Explorer dengan filter dan pencarian, modal detail proyek, serta efek transisi tema gelap/terang dan animasi hover/idle yang ringan.',
      highlights: [
        'Tema Light & Dark dengan transisi visual',
        'Project Explorer dengan filter kategori, pencarian, dan pengurutan',
        'Modal detail proyek yang menyesuaikan data tiap karya',
        'Animasi hover, scroll reveal, dan ornamen interaktif',
      ],
      challengesAndSolutions:
        'Menjaga animasi tetap halus tanpa mengganggu keterbacaan dan aksesibilitas. Solusinya adalah mendukung prefers-reduced-motion, memisahkan logika filter ke fungsi utilitas, serta menjaga kontras warna tetap nyaman di mode terang maupun gelap.',
      finalResults:
        'Website sudah dipublikasikan secara online dan terus diperbarui seiring bertambahnya proyek, dokumentasi karya, dan penyempurnaan konten.',
      keyLearning:
        'Struktur komponen yang rapi dan pemisahan data dari tampilan membuat konten portofolio jauh lebih mudah dirawat dan dikembangkan bertahap.',
    },
  },
  {
    id: 2,
    title: 'Perpustakaan Digital',
    cat: 'Coding',
    date: '2026',
    status: 'Pengembangan',
    desc: 'Konsep dan pengembangan sistem perpustakaan digital sekolah untuk menghubungkan katalog buku, pengelolaan data admin/guru, dan akses siswa dalam satu ekosistem.',
    stack: ['TypeScript', 'HTML', 'CSS'],
    feat: true,
    repoUrl: 'https://github.com/anggaskibidi/perpustakaan-digital',
    details: {
      role: 'Perancang Konsep & Developer',
      overview:
        'Proyek perangkat lunak perpustakaan digital untuk kebutuhan sekolah yang memisahkan alur penggunaan bagi guru/admin dan siswa dalam satu katalog buku digital.',
      problemAndObjectives:
        'Pengelolaan koleksi buku dan pencarian katalog secara manual kurang efisien untuk siswa maupun pengelola perpustakaan. Tujuannya adalah membangun sistem terstruktur dengan fitur pencarian, penyortiran, dan filter yang mudah dipakai lewat komputer perpustakaan maupun perangkat siswa.',
      developmentProcess:
        'Menyusun kebutuhan fungsional sistem admin dan siswa, merancang konsep antarmuka web yang ramah pengguna (termasuk eksplorasi layout bergaya hand-drawn), serta mengembangkan fondasi kode di repositori GitHub.',
      highlights: [
        'Pembagian akses untuk guru/admin dan siswa',
        'Pengelolaan data buku dan katalog digital dengan pencarian, sortir, serta filter',
        'Rencana dukungan desktop dan Android',
        'Rencana integrasi AI Assistant dan dukungan iOS setelah sistem inti stabil',
      ],
      challengesAndSolutions:
        'Lingkup fitur yang direncanakan cukup luas (web, desktop/Android, hingga AI Assistant). Pendekatannya adalah memprioritaskan stabilitas katalog utama dan manajemen data terlebih dahulu sebelum menambahkan fitur lanjutan.',
      keyLearning:
        'Memecah proyek besar menjadi tahap inti (MVP) dan rencana lanjutan membantu pengembangan tetap realistis.',
    },
  },
  {
    id: 3,
    title: 'RPL TOOLKIT',
    cat: 'Coding',
    date: '2026-09-17',
    status: 'Pengembangan Awal',
    desc: 'Proyek open-source berupa kumpulan utilitas dan tool kecil untuk membantu aktivitas belajar serta kebutuhan teknis siswa Rekayasa Perangkat Lunak.',
    stack: ['Python', 'C++'],
    feat: true,
    repoUrl: 'https://github.com/anggaskibidi/RPL-TOOLKIT',
    details: {
      role: 'Inisiator & Developer',
      overview:
        'Inisiatif proyek open-source yang menghimpun alat bantu praktis untuk siswa RPL, mulai dari utilitas sederhana hingga fondasi dokumentasi yang mudah diikuti.',
      problemAndObjectives:
        'Siswa RPL sering menghadapi tugas teknis berulang atau butuh utilitas ringan saat belajar. Tujuannya menyediakan tool yang mudah digunakan, dokumentasi README yang jelas, dan struktur terbuka agar bisa dikembangkan bersama.',
      developmentProcess:
        'Mengawali implementasi menggunakan Python dan C++, menyusun arah identitas visual serta eksplorasi ikon aplikasi RPL TOOLKIT, dan menyiapkan repositori agar rapi untuk pengembangan bertahap.',
      highlights: [
        'Fokus pada utilitas yang relevan dengan kebutuhan siswa RPL',
        'Dokumentasi dan README yang terstruktur',
        'Eksplorasi desain ikon khusus RPL TOOLKIT',
        'Terbuka untuk kontribusi dan pengembangan bertahap',
      ],
      challengesAndSolutions:
        'Menjaga agar fitur yang ditulis di dokumentasi tetap sesuai dengan apa yang benar-benar sudah diimplementasikan. Fokus saat ini adalah mematangkan struktur inti dan menguji utilitas satu per satu sebelum memperluas cakupan fitur.',
      keyLearning:
        'Dokumentasi yang jujur dan desain ikon yang sederhana sama pentingnya dengan kode agar proyek open-source mudah dipahami orang lain.',
    },
  },
  {
    id: 4,
    title: 'Hand Tracking Camera Filter',
    cat: 'Coding',
    date: '2026',
    status: 'Pengembangan',
    desc: 'Aplikasi filter kamera interaktif berbasis pelacakan tangan menggunakan MediaPipe dan OpenCV—membentuk "portal" dengan jari untuk menerapkan 11 efek visual secara real-time.',
    stack: ['Python', 'MediaPipe', 'OpenCV'],
    feat: true,
    details: {
      role: 'Developer',
      overview:
        'Eksperimen computer vision real-time menggunakan Python, MediaPipe, dan OpenCV di mana posisi jari pengguna membentuk area portal untuk memicu berbagai efek filter kamera.',
      problemAndObjectives:
        'Mengeksplorasi cara kerja deteksi landmark tangan secara langsung melalui webcam dan menghubungkannya ke pengolahan citra interaktif yang menyenangkan untuk dicoba.',
      developmentProcess:
        'Mengintegrasikan deteksi titik jari MediaPipe dengan pemrosesan frame OpenCV untuk membaca gestur portal dan menerapkan filter seperti Mono, Dual-Tone, Pixelate, Invert, Sepia, Blur, Thermal, Sketch, Glitch, Neon, dan Galaxy.',
      highlights: [
        'Pelacakan gestur jari secara real-time dengan MediaPipe',
        'Area "portal" dinamis mengikuti posisi tangan di kamera',
        '11 variasi filter visual (Mono, Thermal, Sketch, Glitch, Neon, Galaxy, dan lainnya)',
      ],
      challengesAndSolutions:
        'Menjaga frame rate kamera tetap responsif saat menerapkan filter yang cukup berat seperti glitch atau efek dual-tone secara real-time. Diatasi dengan membatasi pemrosesan hanya pada area portal atau frame yang diperlukan.',
      finalResults:
        'Prototipe berhasil berjalan secara real-time di kamera dengan gestur portal dan pilihan filter yang bisa diuji langsung.',
    },
  },
  {
    id: 5,
    title: 'RPL ONE Class Hub',
    cat: 'Coding',
    date: '2026',
    status: 'Perencanaan',
    desc: 'Konsep website pusat informasi dan layanan digital untuk komunitas kelas RPL ONE dengan identitas "Code Beyond Limits" bergaya Neo-brutalism Lite.',
    stack: ['UI/UX', 'Web Planning'],
    repoPending: true,
    details: {
      role: 'Konseptor & Perancang UI',
      overview:
        'Rancangan platform web kelas RPL ONE ("Code Beyond Limits") yang menggabungkan halaman informasi publik dengan area internal khusus anggota kelas yang sudah login.',
      problemAndObjectives:
        'Informasi kelas, agenda, dan layanan internal sering tersebar di banyak chat atau dokumen. Tujuannya menyiapkan satu hub digital yang ringkas, responsif di HP dan desktop, serta punya karakter visual khas anak RPL.',
      developmentProcess:
        'Menentukan arsitektur halaman (landing page publik dan dashboard internal), menetapkan arah gaya Neo-brutalism Lite dengan Developer Aesthetic agar fungsional tanpa terasa terlalu ramai, serta menyusun roadmap MVP sebelum fitur AI Assistant.',
      highlights: [
        'Public landing page dan halaman internal khusus login',
        'Informasi serta layanan terpusat untuk komunitas kelas',
        'Arah desain Neo-brutalism Lite yang responsif di mobile & desktop',
        'Rencana AI Assistant setelah MVP inti berjalan stabil',
      ],
      challengesAndSolutions:
        'Menjaga gaya Neo-brutalism tetap nyaman dibaca di layar HP tanpa terasa sesak. Solusinya menerapkan pendekatan "Lite" dengan kontras tegas namun tetap menjaga jarak antar-elemen dan hierarki tipografi yang bersih.',
    },
  },
  {
    id: 6,
    title: 'Saka Bhayangkara Website',
    cat: 'UI/UX',
    date: '2026',
    status: 'Konsep Desain',
    desc: 'Konsep website profil untuk memperkenalkan organisasi Saka Bhayangkara, identitas kegiatan, dan informasi keanggotaan melalui antarmuka yang modern.',
    stack: ['UI/UX', 'Layout Design'],
    details: {
      role: 'Konseptor & Desainer Antarmuka',
      overview:
        'Eksplorasi konsep dan perancangan antarmuka website informasi untuk memperkenalkan organisasi Saka Bhayangkara secara digital.',
      problemAndObjectives:
        'Informasi profil dan dokumentasi kegiatan organisasi belum memiliki media web khusus yang mudah diakses. Tujuannya merancang struktur halaman yang informatif, rapi, dan mudah dipahami pengunjung baru.',
      developmentProcess:
        'Menyusun struktur informasi utama (identitas organisasi, profil, dan informasi kegiatan) lalu mengeksplorasi tata letak antarmuka yang modern serta ramah akses di berbagai ukuran layar.',
      highlights: [
        'Bagian profil dan pengenalan identitas organisasi',
        'Etalase informasi kegiatan Saka Bhayangkara',
        'Eksplorasi layout bersih dan mudah dinavigasi',
      ],
    },
  },
  {
    id: 7,
    title: 'Cybersecurity & CTF Learning',
    cat: 'Cyber',
    date: '2026',
    status: 'Kompetisi & Belajar',
    desc: 'Perjalanan belajar keamanan siber lewat latihan CTF serta mengikuti Jatim Cybersecurity Competition (JCC) 2026 dan Play IT! PLUS CTF 2026.',
    stack: ['Linux CLI', 'Burp Suite', 'Docker', 'picoCTF', 'TryHackMe'],
    details: {
      role: 'Peserta Kompetisi & Pembelajar Mandiri',
      overview:
        'Dokumentasi proses belajar keamanan aplikasi, fundamental Linux, dan pemecahan masalah melalui berbagai platform Capture The Flag serta kompetisi tingkat provinsi dan nasional.',
      problemAndObjectives:
        'Memahami bagaimana sistem dan aplikasi web bekerja dari sisi keamanan—tidak hanya membangun fitur, tetapi juga mengenali celah dasar dan membaca perilaku sistem lewat command line.',
      developmentProcess:
        'Berlatih rutin di OverTheWire Bandit, picoCTF, TryHackMe, dan Hack The Box; mengeksplorasi Burp Suite dan Docker untuk simulasi; serta mengikuti JCC 2026 (Diskominfo Jatim) dan Play IT! PLUS CTF 2026 (Polinema).',
      highlights: [
        'Peserta babak penyisihan Jatim Cybersecurity Competition (JCC) 2026 (~6 tantangan CTF)',
        'Peserta Kompetisi Nasional Play IT! PLUS CTF 2026 oleh Politeknik Negeri Malang',
        'Latihan rutin di OverTheWire Bandit, picoCTF, TryHackMe, dan Hack The Box',
      ],
      challengesAndSolutions:
        'Menghadapi variasi soal CTF dengan batas waktu kompetisi saat pengalaman masih tahap awal. Mengatasinya dengan membagi fokus bersama rekan tim, memanfaatkan Linux CLI lebih cepat, dan mencatat pola penyelesaian untuk dipelajari ulang.',
      finalResults:
        'Berhasil menuntaskan sekitar enam tantangan pada babak penyisihan JCC 2026 dan meraih pengalaman bertanding di ajang CTF tingkat provinsi serta nasional.',
      keyLearning:
        'Konsistensi latihan di terminal dan memahami dasar sistem jauh lebih penting daripada sekadar menghafal tools.',
    },
  },
  {
    id: 8,
    title: 'UI/UX & Visual Design Exploration',
    cat: 'UI/UX',
    date: '2026',
    status: 'Eksplorasi Visual',
    desc: 'Kumpulan eksplorasi antarmuka dan identitas visual—mulai dari gaya hand-drawn perpustakaan digital, ikon RPL TOOLKIT, Material You Warm Sage Green, hingga Neo-brutalism Lite.',
    stack: ['Figma', 'Material You', 'Neo-brutalism Lite'],
    details: {
      role: 'UI/UX Explorer',
      overview:
        'Arsip eksplorasi gaya visual dan interaksi antarmuka untuk berbagai konsep proyek, termasuk konsep layout perpustakaan digital, ikon RPL TOOLKIT, dan arah desain portofolio pribadi.',
      problemAndObjectives:
        'Menemukan karakter visual yang cocok untuk masing-masing proyek agar tampilannya tidak seragam atau terasa seperti template generik.',
      developmentProcess:
        'Membandingkan beberapa pendekatan desain—seperti Material You dengan palet Warm Sage Green, layout hand-drawn yang hangat, Neo-brutalism Lite untuk proyek komunitas developer, serta merancang animasi hover dan idle.',
      highlights: [
        'Konsep layout UI Perpustakaan Digital bergaya hand-drawn',
        'Eksplorasi desain ikon aplikasi RPL TOOLKIT',
        'Sistem visual Material You & Warm Sage Green pada portofolio',
        'Eksplorasi Neo-brutalism Lite & Developer Aesthetic untuk RPL ONE',
      ],
      aiNote:
        'Catatan transparansi: sebagian visual konsep dan aset referensi dalam eksplorasi ini dibuat dengan bantuan AI sebagai referensi ide, bukan seluruhnya digambar manual dari nol.',
    },
  },
  {
    id: 9,
    title: 'Linux, Hyprland & Local AI Lab',
    cat: 'Experiment',
    date: '2026',
    status: 'Eksperimen',
    desc: 'Eksperimen teknis di luar tugas sekolah: setup dual/triple boot Linux, kustomisasi desktop Hyprland, workflow terminal, dan pengujian model AI lokal menggunakan Ollama.',
    stack: ['Linux', 'Hyprland', 'Ollama', 'Git', 'CLI'],
    details: {
      role: 'Technical Explorer',
      overview:
        'Serangkaian eksperimen mandiri untuk memahami sistem operasi, manajemen lingkungan kerja developer di Windows dan Linux, serta eksplorasi AI lokal tanpa bergantung penuh pada layanan cloud.',
      problemAndObjectives:
        'Ingin memahami bagaimana lingkungan development bekerja dari level sistem, mempercepat workflow lewat terminal, dan menguji kemampuan model AI lokal serta eksperimen AI agent.',
      developmentProcess:
        'Mengonfigurasi partisi dual/triple boot, menata window manager Hyprland, membiasakan manajemen repositori dengan Git/GitHub lewat CLI, serta menjalankan model AI secara lokal melalui Ollama.',
      highlights: [
        'Setup lingkungan dual/triple boot Windows & Linux',
        'Kustomisasi desktop Linux menggunakan Hyprland',
        'Eksperimen menjalankan LLM lokal via Ollama dan alur AI Agent',
        'Pengelolaan proyek harian dengan Git, GitHub, dan CLI',
      ],
      challengesAndSolutions:
        'Menjaga stabilitas konfigurasi saat berpindah-pindah distro/booting serta menyesuaikan kebutuhan resource untuk menjalankan model AI lokal. Diatasi dengan mendokumentasikan konfigurasi penting dan memilih model ringan yang sesuai spesifikasi perangkat.',
    },
  },
  {
    id: 10,
    title: 'Desain Grafis & Poster',
    cat: 'Graphic',
    date: '2025',
    status: 'Berkembang',
    desc: 'Eksplorasi desain poster dan materi visual grafis menggunakan Photoshop serta Alight Motion sebagai bagian dari pengembangan sisi kreatif di luar pemrograman.',
    stack: ['Photoshop', 'Alight Motion'],
    details: {
      role: 'Desainer Visual',
      overview:
        'Kumpulan latihan dan karya desain grafis berbentuk poster serta visual digital yang dikerjakan untuk mengasah komposisi, tipografi, dan pengolahan warna.',
      developmentProcess:
        'Mengeksplorasi komposisi layout poster dan efek visual sederhana menggunakan Adobe Photoshop dan Alight Motion. Kurasi file dan tangkapan layar karya sedang dirapikan untuk ditampilkan bertahap.',
    },
  },
  {
    id: 11,
    title: 'Video Editing & Motion',
    cat: 'Video',
    date: '2026',
    status: 'Berkembang',
    desc: 'Eksplorasi editing video dan motion graphics untuk konten digital menggunakan Premiere Pro, After Effects, DaVinci Resolve, dan CapCut.',
    stack: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut'],
    details: {
      role: 'Video Editor',
      overview:
        'Aktivitas editing video dan pembuatan konten digital untuk melatih ritme penyuntingan, color grading dasar, serta animasi motion ringan.',
      developmentProcess:
        'Mempelajari alur pemotongan video dan penyusunan cerita di Premiere Pro dan CapCut, dipadukan dengan eksperimen efek/motion di After Effects serta pewarnaan di DaVinci Resolve. Daftar klip pilihan sedang disiapkan.',
    },
  },
];
