export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Budi Santoso',
    role: 'Owner, UMKM Kuliner',
    avatar: '/images/avatar-budi.webp',
    rating: 5,
    content: 'Website untuk usaha kuliner saya dikerjakan dengan sangat cepat dan hasilnya luar biasa. Penjualan saya meningkat karena pelanggan lebih mudah melihat menu kami secara online.',
  },
  {
    id: 't2',
    name: 'Dina Lestari',
    role: 'Co-Founder, Tech Startup',
    avatar: '/images/avatar-dina.webp',
    rating: 5,
    content: 'Sangat puas dengan hasil kerja sama untuk pembuatan landing page produk kami. Desainnya sangat modern dan konversi lead meningkat tajam.',
  },
  {
    id: 't3',
    name: 'Hendra Saputra',
    role: 'Kepala Sekolah',
    avatar: '/images/avatar-hendra.webp',
    rating: 4,
    content: 'Sistem informasi akademik yang dibangun sangat membantu manajemen sekolah kami. Tampilannya mudah dipahami bahkan oleh guru-guru senior.',
  },
];
