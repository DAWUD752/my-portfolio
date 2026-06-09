import { Globe, LayoutTemplate, Database, PenTool, Store, School } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  duration: string;
  icon: any; // Lucide icon component
  popular?: boolean;
}

export const servicesData: Service[] = [
  {
    id: 'company-profile',
    title: 'Company Profile Website',
    description: 'Multi-page website for business credibility.',
    benefits: ['Professional Design', 'SEO Optimized', 'Responsive Layout', 'Contact Form'],
    duration: '7–14 days',
    icon: Globe,
    popular: true,
  },
  {
    id: 'landing-page',
    title: 'Landing Page',
    description: 'High-conversion single-page marketing site.',
    benefits: ['Clear Call-to-Action', 'Fast Loading', 'Copywriting Support', 'Analytics Ready'],
    duration: '3–7 days',
    icon: LayoutTemplate,
  },
  {
    id: 'sistem-informasi',
    title: 'Sistem Informasi',
    description: 'Custom web-based information system.',
    benefits: ['Custom Dashboard', 'Database Management', 'Secure Authentication', 'Reporting Tools'],
    duration: '14–30 days',
    icon: Database,
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Figma-based design system, wireframe, prototype.',
    benefits: ['User Research', 'Wireframing', 'Interactive Prototype', 'Developer Ready'],
    duration: '5–10 days',
    icon: PenTool,
  },
  {
    id: 'website-umkm',
    title: 'Website UMKM',
    description: 'Business website for local SMEs.',
    benefits: ['Affordable', 'Product Showcase', 'WhatsApp Integration', 'Easy Maintenance'],
    duration: '5–10 days',
    icon: Store,
    popular: true,
  },
  {
    id: 'website-sekolah',
    title: 'Website Sekolah',
    description: 'School website with admin and information features.',
    benefits: ['Announcement Board', 'Gallery Integration', 'Student Portal', 'Mobile Friendly'],
    duration: '14–21 days',
    icon: School,
  },
];
