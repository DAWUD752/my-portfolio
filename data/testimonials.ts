export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  rating: number;
  content: string;
  date?: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Ustadz Ahmad Faisal',
    role: 'Pengurus Lembaga',
    company: 'Pondok Pesantren Malang',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'Website Pondok Pesantren Malang hasil karya Mas Zahri sangat bagus, responsive, dan memudahkan calon wali santri untuk mendaftar online. Pelayanan cepat dan sangat profesional!',
    date: 'Agustus 2026',
  },
  {
    id: 't2',
    name: 'H. Ridwan Wahyu',
    role: 'Direktur Utama',
    company: 'Wahyu Abadi Wisata',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'Sangat puas dengan pembuatan website travel Umroh kami. Tampilan elegan, informasi paket jelas, dan sistem booking-nya berjalan sangat lancar. Peningkatan jamaah sangat terasa.',
    date: 'Juli 2026',
  },
  {
    id: 't3',
    name: 'Budi Santoso',
    role: 'Owner & Founder',
    company: 'Baegopa Food',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'Website menu dan pemesanan kuliner Baegopa Food dikerjakan dengan sangat aesthetic dan cepat. Pelanggan kami sangat menyukai antarmukanya yang intuitif.',
    date: 'Juni 2026',
  },
  {
    id: 't4',
    name: 'Dina Lestari',
    role: 'Operational Manager',
    company: 'Black Lounge',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'Desain landing page Black Lounge sangat modern, dark-mode nya berkelas dan sesuai dengan konsep venue kami. Rekomendasi utama untuk pembuatan web berkualitas!',
    date: 'Mei 2026',
  },
];
