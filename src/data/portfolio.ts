export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileData {
  name: string;
  brandName: string; // teks khusus untuk navbar (kalau kosong, fallback ke `name`)
  role: string;
  location: string;
  heroSummary: string;
  avatarUrl: string; // foto profil hero versi mobile
  avatarAlt: string;
  lanyardImageUrl: string; // foto depan lanyard hero versi desktop
  aboutImageUrl: string;
  aboutImageAlt: string;
  aboutParagraph: string;
  contactPitch: string;
  cvUrl: string;
  cvFileName: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: 'Fullstack' | 'Frontend' | 'UI System';
  thumbnail: string;
  thumbnailAlt: string;
  techStack: string[];
  problem: string;
  solution: string;
  liveUrl?: string;
  noDemo?: boolean;
  isPlaceholder?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issued?: string;
  expires?: string;
  credentialUrl?: string;
  // Hanya untuk sertifikat yang punya badge resmi Credly.
  credlyBadgeUrl?: string;
}

export interface ResumeEntry {
  period: string;
  title: string;
  place: string;
  detail?: string;
}

export interface ResumeData {
  experience: ResumeEntry[];
  education: ResumeEntry[];
  organization: ResumeEntry[];
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  kind: 'email' | 'instagram' | 'linkedin' | 'github';
}

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const profileData: ProfileData = {
  // TODO: Ganti seluruh detail profil di bawah ini dengan data asli Anda.
  name: 'Surya Jalu Kinayun',
  brandName: 'Surya', // contoh teks berbeda untuk navbar
  role: 'Web Developer',
  location: 'Malang - Indonesia',
  heroSummary:
    'Saya web developer yang membangun aplikasi web dengan Laravel, React, dan TypeScript. Saya mengerjakan website penjualan akun game, aplikasi pencatat arus kas, website pemesanan katering, dan aplikasi pelacak paket.',
  avatarUrl: 'images/suryaolive.png',
  avatarAlt: 'Foto profil Surya Jalu Kinayun',
  lanyardImageUrl: 'images/kartuid.png',
  aboutImageUrl: 'images/surzabout.png',
  aboutImageAlt: 'Foto Surya Jalu Kinayun',
  aboutParagraph:
    'Saya lulusan S1 Teknik Informatika Institut Teknologi Nasional Malang dan pernah bekerja sebagai Admin Game serta Operator Game. Selama masa operasional, tugas saya menjaga keamanan data dan privasi akun pengguna. Saya juga mengolah data dengan spreadsheet dan membangun sistem informasi berbasis web.',
  contactPitch:
    'Untuk pertanyaan atau sekadar menyapa, bisa hubungi saya lewat email atau tautan profil di halaman ini.',
  // TODO: Ganti file public/cv-surya-jalu.pdf dengan berkas CV PDF asli Anda.
  cvUrl: 'cv-surya.pdf',
  cvFileName: 'CV-Surya.pdf',
};

export const projectsData: ProjectItem[] = [
  {
    slug: 'surz-store',
    title: 'Surz Store',
    tagline: 'Website penyedia/penjual akun game siap pakai dengan fokus pada proses yang aman, legal, dan bergaransi.',
    category: 'Fullstack',
    thumbnail: 'images/surzstore.png',
    thumbnailAlt: 'Contoh pratinjau antarmuka Surz Store',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'cdnjs', 'Vercel'],
    problem:
      'Transaksi akun game sering bikin calon pembeli ragu soal keamanan, legalitas, dan garansi—apalagi kalau cuma mengandalkan chat atau unggahan singkat.',
    solution:
      'Memiliki halaman web sendiri dengan identitas visual yang konsisten memberi kesan usaha yang lebih terkelola dibanding sekadar jualan lewat chat/postingan acak.',
    // TODO: Isi liveUrl dengan tautan proyek asli Anda.
    liveUrl: 'https://surz-store.vercel.app/',
    isPlaceholder: true,
  },
  {
    slug: 'sunzven-money',
    title: 'Sunzven Money',
    tagline: 'Aplikasi buat pantau arus kas harian dengan cloud sync via Supabase.',
    category: 'Frontend',
    thumbnail: 'images/sunzvenmoney.png',
    thumbnailAlt: 'Contoh pratinjau antarmuka Sunzven Money',
    techStack: ['Netlify', 'jsDelivr', 'PostgreSQL', 'Tailwind CSS', 'Supabase',],
    problem:
      'Data keluar-masuk uang sering cuma tersimpan di satu perangkat atau file lokal, sehingga menyulitkan saat ingin mengecek atau mencatat dari perangkat lain, atau berisiko hilang saat ganti perangkat/reset data.',
    solution:
      'Menyediakan alur pencatatan dan pemantauan keluar-masuk kas per hari agar posisi keuangan harian lebih mudah dibaca dan dikontrol dan Riwayat transaksi tidak bergantung pada penyimpanan lokal satu perangkat saja.',
    // TODO: Isi liveUrl dengan tautan proyek asli Anda.
    liveUrl: 'https://sunzven-money.netlify.app/',
    isPlaceholder: true,
  },
  {
    slug: 'ayam-geprek',
    title: 'Ayam Geprek Mas Galih',
    tagline: 'Website Katering & Order UMKM Ayam Geprek',
    category: 'Fullstack',
    thumbnail: 'images/ayamgeprek.png',
    thumbnailAlt: 'Contoh pratinjau antarmuka Ayam Geprek Mas Galih',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite',],
    problem:
      'Pesanan nasi kotak dalam jumlah besar (20–100+ boks) via WhatsApp sering masuk dalam format chat yang tidak seragam (jenis sambal tercampur, jumlah tidak jelas, atau lupa mencantumkan jam pengiriman), sehingga pemilik warung kewalahan merekap dan berisiko salah menyiapkan pesanan.',
    solution:
      'Pengguna dapat langsung mengatur jumlah boks, memilih varian sambal (Bawang, Ijo, Matah), dan melihat potongan harga grosir terhitung otomatis secara real-time sebelum menghubungi penjual.',
    liveUrl: undefined,
    noDemo: true,
    isPlaceholder: true,
  },
  {
    slug: 'trackpaket',
    title: 'TrackPaket ID',
    tagline: 'Aplikasi pelacak paket',
    category: 'UI System',
    thumbnail: 'images/trackpaket.png',
    thumbnailAlt: 'Contoh pratinjau Track Paket ID',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite',],
    problem:
      'Situs pelacakan logistik lama umumnya dipenuhi banner promo besar, pop-up iklan, dan tombol bertumpuk yang menutupi kotak input nomor resi—padahal pengguna hanya datang untuk satu tujuan: cek posisi paket secepat mungkin.',
    solution:
      'Menempatkan kotak pencarian utama tepat di bagian atas dengan sistem Swiss Grid yang bersih, menghapus seluruh elemen dekoratif yang tidak relevan dengan pelacakan.',
    liveUrl: undefined,
    noDemo: true,
    isPlaceholder: true,
  },
];



export const resumeData: ResumeData = {
  experience: [
    {
      period: 'Maret 2025 – Maret 2026',
      title: 'Admin Game',
      place: 'Gaming Rochaidi',
      detail: 'Mengelola operasional harian, transaksi digital, dan administrasi akun game secara aman.',
    },
    {
      period: 'Januari 2024 – Juli 2024',
      title: 'Operator Game',
      place: 'PT Berkah Bermain Bersama',
      detail: 'Menjaga keamanan data dan privasi akun pengguna selama masa operasional.',
    },
    {
      period: 'Oktober 2022 – Februari 2023',
      title: 'Web Developer',
      place: 'MTs ShifaKalipare Malang',
      detail: 'Merancang Sistem Informasi Akademik berbasis web menggunakan Laravel.',
    },
  ],
  education: [
    {
      period: '2019 - 2023',
      title: 'S1 Teknik Informatika',
      place: 'Institut Teknologi Nasional Malang',
      detail: 'IPK: 3,36',
    },
  ],
  organization: [
    {
      period: '2020 - 2021',
      title: 'Koordinator Bidang Pengembangan',
      place: 'UKM PESAN (Persatuan Mahasiswa Anti Narkoba)',
      detail: 'Memimpin divisi pengembangan untuk merancang program kerja serta peningkatan skill anggota di bidang teknologi dan organisasi.',
    },
  ],
};
export const certificationsData: CertificationItem[] = [
  // 3 sertifikat dengan kredensial (isi credentialUrl)
  {
    title: 'Enterprise Cyber Academy Bootcamp - Certificate of Achievement',
    issuer: 'Punggawa Cyber Academy',
    issued: 'Sep 2026',
    credentialUrl: 'https://verify.punggawa.academy/verify/5JWTi6medxHYCDPivTLaau?sig=k1.4a06c8e49a5778bc4b09b913936fccad57885449441e3e47589ff4b2e6515dcb',
  },
  {
    title: 'Prompt Engineering untuk Software Developer',
    issuer: 'Dicoding Indonesia',
    issued: 'Jul 2026',
    expires: 'Jul 2029',
    credentialUrl: 'https://www.dicoding.com/certificates/QLZ99WVR9Z5D',
  },
  {
    title: 'IT Customer Support Basics',
    issuer: 'Cisco Networking Academy',
    issued: 'Jul 2026',
    credentialUrl: 'https://www.credly.com/badges/be13fe61-aa73-448b-a5cc-89604b1703e5',
    credlyBadgeUrl: 'https://images.credly.com/size/340x340/images/474a03c6-b5e1-44df-b313-adf0fed6c531/blob',
  },
  // 5 sertifikat tanpa kredensial (teks saja)
  {
    title: 'HCIA-Security V4.0 Course (Indonesian)',
    issuer: 'Huawei ICT Academy',
    issued: 'Nov 2026',
  },
  {
    title: 'Cybersecurity - Huawei (Digital Talent Academy)',
    issuer: 'Digital Talent Scholarship',
    issued: 'Aug 2026',
  },
  {
    title: 'Cybersecurity - Google (Digital Talent Academy)',
    issuer: 'Digital Talent Scholarship',
    issued: 'Jul 2026',
  },
  {
    title: 'Artificial Intelligence',
    issuer: 'BISA AI Academy (PT BISA ARTIFISIAL INDONESIA)',
    issued: 'Jul 2026',
  },
  {
    title: 'Computer Operator Technician (Digital Talent Academy)',
    issuer: 'Digital Talent Scholarship',
    issued: 'Jul 2026',
  },
];

export const contactLinks: ContactLink[] = [
  // TODO: Ganti email dan tautan profil dengan akun asli Anda.
  {
    label: 'Email',
    value: 'surjaks77@gmail.com',
    href: 'mailto:surjaks77@gmail.com',
    kind: 'email',
  },
  {
    label: 'Instagram',
    value: 'instagram.com/suryas_25',
    href: 'https://www.instagram.com/suryas_25',
    kind: 'instagram',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/suryajalukinayun',
    href: 'https://www.linkedin.com/in/suryajalukinayun',
    kind: 'linkedin',
  },
  {
    label: 'GitHub',
    value: 'github.com/suryajalu',
    href: 'https://github.com/suryajalu',
    kind: 'github',
  },
];
