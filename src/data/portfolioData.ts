export type SkillDomainId = 'data-analysis' | 'machine-learning';
export type SkillFilter = 'all' | SkillDomainId;

export interface SkillItem {
  title: string;
  tag: string;
  description: string;
  url: string;
}

export interface SkillDomain {
  id: SkillDomainId;
  index: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
  tools: string[];
}

export interface ContactChannel {
  id: 'email' | 'linkedin' | 'github';
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export const PROFILE = {
  brand: 'Happy Ending Forever',
  displayName: 'Happy Ending Forever',
  role: 'Data & AI Enthusiast',
  headline: 'Mengubah Data Kompleks Menjadi Keputusan & Model Cerdas',
  bio: 'Saya Happy Ending Forever, saya mahasiswa UIN Raden Mas Said Surakarta jurusan Sains Data dengan fokus pada pemodelan prediktif, analitik produk, serta penerapan pipeline ML yang andal di skala produksi.',
  portraitUrl:
    '/assets/aistudio/WhatsApp_Image_2026-12-23_at_18.50.07_2a04991d.jpeg',
  portraitAlt:
    'Potret profesional Happy Ending Forever, mahasiswa Sains Data dengan fokus Analisis Data dan Machine Learning',
  email: 'happyforever1608@gmail.com',
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { href: '#profil', label: 'Profil' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#contact', label: 'Kontak' },
] as const;

export const SKILL_FILTERS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'Semua Bidang' },
  { id: 'data-analysis', label: 'Analisis Data' },
  { id: 'machine-learning', label: 'Machine Learning' },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'data-analysis',
    index: '01',
    title: 'Analisis Data',
    subtitle: 'Dashboard interaktif, visualisasi, dan analisis pelanggan',
    items: [
      {
        title: 'Visualisasi Data & Dashboard BI',
        tag: 'Looker Studio',
        description:
          'Dashboard Akademik Program Studi untuk menyajikan laporan dan memantau data akademik secara interaktif menggunakan Looker Studio.',
        url: 'https://datastudio.google.com/reporting/63bbd1ae-af7d-4a80-a390-382140d4f8c2',
      },
      {
        title: 'Aplikasi Dashboard Interaktif',
        tag: 'Streamlit',
        description:
          'Dashboard Penjualan berbasis web dengan Streamlit untuk memantau metrik dan mengeksplorasi tren transaksi penjualan.',
        url: 'https://dashboard-orlando-c.streamlit.app/',
      },
      {
        title: 'Eksplorasi & Analisis Pelanggan',
        tag: 'Google Colab',
        description:
          'Analisis Pelanggan Peminjaman Sepeda di Google Colab untuk memahami pola penggunaan dan karakteristik pelanggan.',
        url: 'https://colab.research.google.com/drive/1PIllC27IjIGtRExLvOf9HzfDux3_17kM?usp=sharing',
      },
    ],
    tools: ['Looker Studio', 'Streamlit', 'Python', 'Google Colab'],
  },
  {
    id: 'machine-learning',
    index: '02',
    title: 'Machine Learning',
    subtitle: 'Pemodelan regresi dan deep learning klasifikasi citra',
    items: [
      {
        title: 'Pemodelan Regresi Linear',
        tag: 'Google Colab',
        description:
          'Proyek analisis hubungan deforestasi terhadap suhu bumi menggunakan metode Regresi Linear di Google Colab.',
        url: 'https://colab.research.google.com/drive/1vOPtM1REgxaQrUom4aln4Rqf_43vkLjI?usp=sharing',
      },
      {
        title: 'Klasifikasi Gambar (CNN)',
        tag: 'Google Colab',
        description:
          'Pengembangan model Convolutional Neural Network (CNN) di Google Colab untuk mendeteksi penyakit tanaman tomat berdasarkan gambar daunnya.',
        url: 'https://colab.research.google.com/drive/1lrJwioOwWIEQn9kD39LiHPPNZkZspe5u?usp=sharing',
      },
    ],
    tools: ['Python', 'Regresi Linear', 'CNN', 'Google Colab'],
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'happyforever1608@gmail.com',
    href: 'mailto:happyforever1608@gmail.com',
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/happy-ending-forever',
    href: 'https://linkedin.com/in/happy-ending-forever',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/happy-ending-forever',
    href: 'https://github.com/happy-ending-forever',
    external: true,
  },
];
