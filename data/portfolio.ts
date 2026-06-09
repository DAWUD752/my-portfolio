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
    id: 'sia',
    title: 'Sistem Informasi Akademik',
    description: 'A comprehensive academic information system for schools.',
    image: '/images/portfolio/sia.webp',
    technologies: ['Laravel', 'MySQL', 'Bootstrap'],
    role: 'Full Stack Developer',
    category: 'Full Stack',
    demoUrl: '#',
  },
  {
    id: 'ayam-geprek',
    title: 'Website Ayam Geprek Kebonagung',
    description: 'High-performance landing page for a local culinary business.',
    image: '/images/portfolio/ayam-geprek.webp',
    technologies: ['Next.js', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'Frontend',
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'marketplace',
    title: 'Marketplace Jasa Digital',
    description: 'Digital service marketplace connecting freelancers and clients.',
    image: '/images/portfolio/marketplace.webp',
    technologies: ['React', 'Node.js', 'MySQL'],
    role: 'Full Stack Developer',
    category: 'Full Stack',
    demoUrl: '#',
  },
  {
    id: 'absensi',
    title: 'Sistem Absensi Online',
    description: 'Online attendance system with real-time reporting.',
    image: '/images/portfolio/absensi.webp',
    technologies: ['Laravel', 'MySQL'],
    role: 'Full Stack Developer',
    category: 'Full Stack',
    githubUrl: '#',
  },
  {
    id: 'wedding',
    title: 'Landing Page Wedding',
    description: 'Elegant digital wedding invitation with RSVP.',
    image: '/images/portfolio/wedding.webp',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    role: 'Frontend Developer',
    category: 'Frontend',
    demoUrl: '#',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description: 'Minimalist and modern personal portfolio website.',
    image: '/images/portfolio/portfolio.webp',
    technologies: ['Next.js', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'Frontend',
    demoUrl: '#',
    githubUrl: '#',
  },
];
