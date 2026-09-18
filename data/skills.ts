export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface Skill {
  name: string;
  level: SkillLevel;
  icon: string;
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'HTML5', level: 'Expert', icon: 'html5' },
      { name: 'CSS3', level: 'Expert', icon: 'css3' },
      { name: 'JavaScript', level: 'Advanced', icon: 'javascript' },
      { name: 'TypeScript', level: 'Advanced', icon: 'typescript' },
      { name: 'Tailwind CSS', level: 'Expert', icon: 'tailwindcss' },
      { name: 'React.js', level: 'Advanced', icon: 'react' },
      { name: 'Next.js', level: 'Advanced', icon: 'nextjs' },
      { name: 'Bootstrap', level: 'Advanced', icon: 'bootstrap' },
    ],
  },
  {
    category: 'Backend & Database',
    items: [
      { name: 'PHP', level: 'Advanced', icon: 'php' },
      { name: 'Laravel', level: 'Advanced', icon: 'laravel' },
      { name: 'CodeIgniter', level: 'Advanced', icon: 'codeigniter' },
      { name: 'REST API', level: 'Advanced', icon: 'lucide:ServerCog' },
      { name: 'MySQL', level: 'Advanced', icon: 'mysql' },
      { name: 'SQL', level: 'Expert', icon: 'lucide:Database' },
    ],
  },
  {
    category: 'Data Analytics & AI',
    items: [
      { name: 'Python', level: 'Advanced', icon: 'python' },
      { name: 'Business Intelligence', level: 'Advanced', icon: 'lucide:BarChart3' },
      { name: 'Power BI', level: 'Advanced', icon: 'lucide:LineChart' },
      { name: 'Microsoft Excel', level: 'Expert', icon: 'lucide:FileSpreadsheet' },
      { name: 'Natural Language Processing', level: 'Advanced', icon: 'lucide:BrainCircuit' },
      { name: 'Deep Learning (DistilBERT)', level: 'Advanced', icon: 'lucide:Cpu' },
    ],
  },
  {
    category: 'UI/UX & Tools',
    items: [
      { name: 'Figma', level: 'Advanced', icon: 'figma' },
      { name: 'Wireframe & Prototype', level: 'Expert', icon: 'lucide:PenTool' },
      { name: 'Git', level: 'Advanced', icon: 'git' },
      { name: 'GitHub', level: 'Advanced', icon: 'github' },
      { name: 'VS Code', level: 'Expert', icon: 'vscode' },
      { name: 'Postman', level: 'Advanced', icon: 'postman' },
    ],
  },
];
