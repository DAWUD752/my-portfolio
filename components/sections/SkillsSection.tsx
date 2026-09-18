"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { skillsData } from '@/data/skills';
import { motion } from 'framer-motion';
import {
  ServerCog,
  PenTool,
  Layers,
  GitMerge,
  Database,
  BarChart3,
  LineChart,
  FileSpreadsheet,
  BrainCircuit,
  Cpu,
} from 'lucide-react';

const renderIcon = (iconName: string, name: string) => {
  if (iconName.startsWith('lucide:')) {
    const lucideName = iconName.split(':')[1];
    switch (lucideName) {
      case 'ServerCog': return <ServerCog className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'PenTool': return <PenTool className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'Layers': return <Layers className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'GitMerge': return <GitMerge className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'Database': return <Database className="w-12 h-12 text-indigo-600" strokeWidth={1.5} />;
      case 'BarChart3': return <BarChart3 className="w-12 h-12 text-amber-500" strokeWidth={1.5} />;
      case 'LineChart': return <LineChart className="w-12 h-12 text-amber-600" strokeWidth={1.5} />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-12 h-12 text-emerald-600" strokeWidth={1.5} />;
      case 'BrainCircuit': return <BrainCircuit className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'Cpu': return <Cpu className="w-12 h-12 text-purple-600" strokeWidth={1.5} />;
      default: return null;
    }
  }

  let deviconClass = `${iconName}/${iconName}-original`;
  if (iconName === 'tailwindcss') deviconClass = 'tailwindcss/tailwindcss-original';
  else if (iconName === 'nextjs') deviconClass = 'nextjs/nextjs-original';
  else if (iconName === 'postman') deviconClass = 'postman/postman-original';
  else if (iconName === 'codeigniter') deviconClass = 'codeigniter/codeigniter-plain';
  else if (iconName === 'bootstrap') deviconClass = 'bootstrap/bootstrap-original';
  else if (iconName === 'typescript') deviconClass = 'typescript/typescript-original';
  else if (iconName === 'python') deviconClass = 'python/python-original';

  return (
    <img 
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${deviconClass}.svg`}
      alt={name}
      className="w-12 h-12 object-contain"
      onError={(e) => {
        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name.substring(0, 2))}&background=F8FAFC&color=0F172A`;
      }}
    />
  );
};

export const SkillsSection = () => {
  return (
    <Section 
      id="skills" 
      title="Keahlian & Teknologi" 
      subtitle="Tech stack dan perangkat yang saya gunakan dalam pengembangan web, analisis data, dan machine learning."
      className="bg-white"
    >
      <div className="flex flex-col gap-12">
        {skillsData.map((category, catIndex) => (
          <motion.div 
            key={category.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
          >
            <h3 className="text-xl font-bold font-poppins text-secondary mb-6 pl-4 border-l-4 border-primary">
              {category.category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {category.items.map((skill, index) => (
                <Card 
                  key={index} 
                  glassmorphism 
                  className="flex flex-col items-center justify-center p-5 text-center gap-3.5 hover:border-primary/40 hover:shadow-md transition-all"
                >
                  <div className="h-12 flex items-center justify-center">
                    {renderIcon(skill.icon, skill.name)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm text-secondary leading-snug">
                      {skill.name}
                    </h4>
                  </div>
                  <Badge 
                    variant={
                      skill.level === 'Expert' ? 'success' : 
                      skill.level === 'Advanced' ? 'primary' as any : 
                      'default'
                    }
                    className="text-[10px] px-2 py-0.5"
                  >
                    {skill.level}
                  </Badge>
                </Card>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
