export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  role: string;
  category: 'Frontend' | 'Full Stack' | 'UI/UX';
  demoUrl?: string;
  githubUrl?: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: 'siemba',
    title: 'SIEMBA (Bantengan Tumpang)',
    description: 'Wadah digital resmi pendokumentasian, direktori komunitas, warta budaya, dan official merchandise kesenian Bantengan.',
    image: '/images/portfolio/siemba.png',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Full Stack'],
    role: 'Full Stack Developer',
    category: 'Full Stack',
    demoUrl: 'https://siemba.id/',
  },
  {
    id: 'qiswa-nusantara',
    title: 'PT. Qiswa Nusantara Aviasi',
    description: 'Ekosistem penerbangan terpadu di Indonesia. Building Airlines, Connecting Markets, Creating Opportunities.',
    image: '/images/portfolio/qiswa-nusantara.png',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    role: 'Full Stack Developer',
    category: 'Full Stack',
    demoUrl: 'https://qiswanusantara.com/',
  },
  {
    id: 'mmg-distribution',
    title: 'MMG Distribution System',
    description: 'Platform distribusi multi-tier (Master & Reseller) terintegrasi untuk otomatisasi rantai pasok & analisis real-time.',
    image: '/images/portfolio/mmg-distribution.png',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Node.js'],
    role: 'Full Stack Developer',
    category: 'Full Stack',
    demoUrl: 'https://mmg.harvest-ai.pro/',
  },
  {
    id: 'pondok-pesantren-malang',
    title: 'Pondok Pesantren Malang',
    description: 'Wahai Para Pewaris Rosulullah SAW - Mari Mondok! Mondok sambil sekolah dan kuliah!!',
    image: '/images/portfolio/pondok-pesantren.png',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'Frontend',
    demoUrl: 'https://pondok-eta.vercel.app/',
  },
  {
    id: 'wahyu-abadi-wisata',
    title: 'Wahyu Abadi Wisata',
    description: 'Website resmi layanan travel umroh & paket perjalanan ibadah terpercaya.',
    image: '/images/portfolio/wahyu-abadi-wisata.png',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Node.js'],
    role: 'Full Stack Developer',
    category: 'Full Stack',
    demoUrl: 'https://wahyuabadiwisata.id/',
  },
  {
    id: 'baegopa-food',
    title: 'Baegopa Food',
    description: 'Website platform pemesanan dan menu kuliner interaktif Baegopa Food.',
    image: '/images/portfolio/baegopa-food.png',
    technologies: ['React', 'Next.js', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'Frontend',
    demoUrl: 'https://baegopafood.vercel.app/',
  },
  {
    id: 'black-lounge',
    title: 'Black Lounge',
    description: 'Landing page modern dan stylish untuk profil venue & lounge Black Lounge.',
    image: '/images/portfolio/black-lounge.jpg',
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    role: 'UI/UX Designer & Frontend',
    category: 'UI/UX',
    demoUrl: 'https://blacklaunge.vercel.app/',
  },
];
