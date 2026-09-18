export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Work' | 'Education' | 'Achievement' | 'Certification';
  description: string[];
  skills?: string[];
  highlight?: string;
}

export const workExperience: ExperienceItem[] = [
  {
    id: 'harvest-digital',
    role: 'Web Development (Full Stack)',
    company: 'Harvest Digital',
    location: 'Kota Malang, Jawa Timur, Indonesia',
    period: 'April 2026 - Juli 2026',
    type: 'Work',
    description: [
      'Mengembangkan dan merancang website secara full-stack sesuai dengan kebutuhan dan spesifikasi klien.',
      'Melakukan pemeliharaan (maintenance), debugging, dan pembaruan fitur untuk memastikan performa website optimal.',
      'Berkomunikasi aktif dengan klien guna menerjemahkan kebutuhan bisnis ke dalam solusi teknologi informasi yang efisien.',
      'Memastikan website responsif, ramah pengguna (user-friendly), dan selesai tepat waktu sesuai tenggat waktu proyek.',
    ],
    skills: ['Full Stack', 'Laravel', 'CodeIgniter', 'Next.js', 'MySQL', 'Tailwind CSS'],
  },
  {
    id: 'harvest-solution',
    role: 'Praktik Kerja Lapangan (PKL) - Web Developer',
    company: 'Harvest Solution (Korean Grill Malang)',
    location: 'Kota Malang, Jawa Timur, Indonesia',
    period: 'Juni 2025 - Juli 2025',
    type: 'Work',
    description: [
      'Menganalisis kebutuhan dan merancang sistem pemesanan website untuk cabang Rumah Makan Korean Grill Malang.',
      'Mengembangkan fitur pemesanan, mengelola basis data, serta melakukan pengujian dan implementasi aplikasi berbasis web.',
      'Menghasilkan sistem terintegrasi yang mempermudah alur pemesanan dan pengelolaan data pelanggan secara real-time.',
    ],
    skills: ['Web Development', 'PHP', 'MySQL', 'System Analysis', 'UI/UX'],
  },
];

export const educationData: ExperienceItem[] = [
  {
    id: 'uwg-malang',
    role: 'S1 Teknik Informatika (Sarjana Komputer)',
    company: 'Universitas Widya Gama Malang',
    location: 'Kota Malang, Jawa Timur, Indonesia',
    period: '2022 - 2026',
    type: 'Education',
    highlight: 'IPK 3.78 • Lulusan Dengan Pujian (Cumlaude)',
    description: [
      'Menyelesaikan studi Sarjana Teknik Informatika dengan predikat Dengan Pujian (Cumlaude) IPK 3.78.',
      'Fokus peminatan dan riset pada Software Engineering, Business Intelligence, Data Analytics, dan Artificial Intelligence (NLP & Deep Learning).',
      'Aktif dalam kepemimpinan organisasi kampus serta proyek pengembangan aplikasi berbasis web dan data.',
    ],
    skills: ['Software Engineering', 'Data Analytics', 'Business Intelligence', 'Machine Learning', 'Leadership'],
  },
];

export const achievementsData = [
  {
    id: 'journal-distilbert',
    title: 'Publikasi Artikel Jurnal Ilmiah: DistilBERT-Based E-Commerce Sentiment Analysis',
    category: 'Riset & Publikasi Ilmiah',
    year: '2026',
    role: 'Penulis Utama (Lead Author)',
    highlight: 'Akurasi 94.8% pada ~1 Juta Dataset',
    description:
      'Penulis utama dalam riset analisis sentimen ulasan produk e-commerce berskala besar (sekitar 1 juta ulasan) menggunakan NLP dan fine-tuning transformer DistilBERT. Menghasilkan performa model unggul dengan akurasi 94.8%, melampaui algoritma konvensional (Naïve Bayes & SVM) dengan efisiensi komputasi optimal.',
    tags: ['NLP', 'DistilBERT', 'Python', 'Machine Learning', 'Data Analytics'],
  },
  {
    id: 'cumlaude-honor',
    title: 'Lulusan Dengan Pujian (Cumlaude) - S1 Teknik Informatika',
    category: 'Penghargaan Akademik',
    year: '2026',
    role: 'Universitas Widya Gama Malang',
    highlight: 'IPK 3.78 / 4.00',
    description:
      'Meraih predikat kelulusan Dengan Pujian (Cumlaude) atas konsistensi prestasi akademik tinggi, penguasaan kompetensi di bidang Business Intelligence, Data Analytics, dan Full-stack Web Development.',
    tags: ['Akademik', 'Cumlaude', 'Informatika'],
  },
];

export const certificationsData = [
  {
    id: 'nvidia-nlp',
    name: 'Building Transformer-Based Natural Language Processing Applications',
    issuer: 'NVIDIA Deep Learning Institute',
    period: 'Juni 2025',
    category: 'AI & Deep Learning',
  },
  {
    id: 'nvidia-dl',
    name: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA Deep Learning Institute',
    period: 'Juni 2025',
    category: 'AI & Deep Learning',
  },
  {
    id: 'codeorg-ai',
    name: 'Teknologi Informasi Dan Komunikasi - AI for Oceans',
    issuer: 'Code.org',
    period: 'Okt 2025 - Nov 2025',
    category: 'Artificial Intelligence',
  },
  {
    id: 'ppk-wirausaha',
    name: 'Sertifikasi Kewirausahaan',
    issuer: 'PPK Universitas Widya Gama Malang',
    period: 'Maret 2024 - Maret 2030',
    category: 'Professional',
  },
  {
    id: 'ppk-english',
    name: 'Basic Conversation (English)',
    issuer: 'PPK Universitas Widya Gama Malang',
    period: 'September 2023 - September 2030',
    category: 'Communication',
  },
  {
    id: 'ppk-it',
    name: 'Basic IT Certification',
    issuer: 'PPK Universitas Widya Gama Malang',
    period: 'Mei 2023 - Mei 2030',
    category: 'Information Technology',
  },
];
