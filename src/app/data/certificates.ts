export interface CertificateItem {
  id: string;
  slotLabel: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  credentialUrl?: string;
  comingSoon?: boolean;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-jcc-2026',
    slotLabel: 'Sertifikat 01',
    title: 'Jatim Cybersecurity Competition (JCC) 2026',
    issuer: 'Diskominfo Provinsi Jawa Timur',
    year: '2026',
    category: 'Cybersecurity · Peserta',
    description:
      'Sertifikat peserta (Nomor: 000.6.4.1/432.346/114.5/2026) sebagai anggota tim yang lolos seleksi administrasi dan mengikuti babak penyisihan Jatim Cybersecurity Competition 2026 yang diselenggarakan oleh Dinas Komunikasi dan Informatika Provinsi Jawa Timur.',
    imageUrl: '/images/certificates/jcc-2026.jpg',
    imageAlt:
      'Sertifikat Peserta Jatim Cybersecurity Competition 2026 atas nama Angga Subekti',
    credentialUrl:
      '/assets/aistudio/Sertifikat_JCC_2026_-_PESERTA_Part346_sign_0f16a594.pdf',
  },
  {
    id: 'cert-play-it-2026',
    slotLabel: 'Sertifikat 02',
    title: 'Kompetisi Nasional Play IT! PLUS CTF 2026',
    issuer: 'Politeknik Negeri Malang',
    year: '2026',
    category: 'CTF Nasional · Peserta',
    description:
      'Sertifikat peserta (Nomor: 39534/PL2/KM/2026) dalam rangkaian Kompetisi Nasional Play IT! PLUS CTF (comPetition for Learning and Advancing Youth in Information Technology) yang diselenggarakan oleh Politeknik Negeri Malang pada 6–20 November 2026.',
    imageUrl: '/images/certificates/play-it-plus-2026.jpg',
    imageAlt:
      'Sertifikat Peserta Kompetisi Nasional Play IT! PLUS CTF 2026 atas nama Angga Subekti',
    credentialUrl:
      '/assets/aistudio/Sertifikat_PLAY_IT_CTF_-_ANGGA_SUBEKTI_142a3044.pdf',
  },
  {
    id: 'cert-coming-soon',
    slotLabel: 'Sertifikat 03',
    title: 'Sertifikat Berikutnya',
    issuer: 'Coming Soon',
    year: 'Coming Soon',
    category: 'Arsip Sertifikat',
    description:
      'Slot sertifikat ketiga masih berstatus coming soon dan akan diperbarui saat dokumentasi sertifikat berikutnya tersedia.',
    comingSoon: true,
  },
];
