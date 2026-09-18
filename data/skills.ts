export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface Skill {
  name: string;
  level: SkillLevel;
  icon: string; // We can use devicon classes or lucide icons
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', level: 'Expert', icon: 'html5' },
      { name: 'CSS3', level: 'Expert', icon: 'css3' },
      { name: 'JavaScript', level: 'Advanced', icon: 'javascript' },
      { name: 'Tailwind CSS', level: 'Expert', icon: 'tailwindcss' },
      { name: 'React.js', level: 'Advanced', icon: 'react' },
      { name: 'Next.js', level: 'Advanced', icon: 'nextjs' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'PHP', level: 'Advanced', icon: 'php' },
      { name: 'Laravel', level: 'Advanced', icon: 'laravel' },
      { name: 'CodeIgniter', level: 'Advanced', icon: 'codeigniter' },
      { name: 'REST API', level: 'Advanced', icon: 'lucide:ServerCog' },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MySQL', level: 'Advanced', icon: 'mysql' },
    ],
  },
  {
    category: 'UI/UX',
    items: [
      { name: 'Figma', level: 'Advanced', icon: 'figma' },
      { name: 'Wireframe', level: 'Expert', icon: 'lucide:PenTool' },
      { name: 'Prototype', level: 'Advanced', icon: 'lucide:Layers' },
      { name: 'User Flow', level: 'Advanced', icon: 'lucide:GitMerge' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', level: 'Advanced', icon: 'git' },
      { name: 'GitHub', level: 'Advanced', icon: 'github' },
      { name: 'VS Code', level: 'Expert', icon: 'vscode' },
      { name: 'Postman', level: 'Advanced', icon: 'postman' },
    ],
  },
];
