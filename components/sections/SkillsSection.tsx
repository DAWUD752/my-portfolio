"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { skillsData } from '@/data/skills';
import { motion } from 'framer-motion';
import { ServerCog, PenTool, Layers, GitMerge } from 'lucide-react';

const renderIcon = (iconName: string, name: string) => {
  if (iconName.startsWith('lucide:')) {
    const lucideName = iconName.split(':')[1];
    switch (lucideName) {
      case 'ServerCog': return <ServerCog className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'PenTool': return <PenTool className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'Layers': return <Layers className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      case 'GitMerge': return <GitMerge className="w-12 h-12 text-primary" strokeWidth={1.5} />;
      default: return null;
    }
  }

  let deviconClass = `${iconName}/${iconName}-original`;
  if (iconName === 'tailwindcss') deviconClass = 'tailwindcss/tailwindcss-original';
  else if (iconName === 'nextjs') deviconClass = 'nextjs/nextjs-original';
  else if (iconName === 'postman') deviconClass = 'postman/postman-original';
  else if (iconName === 'codeigniter') deviconClass = 'codeigniter/codeigniter-plain';

  return (
    <img 
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${deviconClass}.svg`}
      alt={name}
      className="w-12 h-12"
      onError={(e) => {
        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${name[0]}&background=F8FAFC&color=0F172A`;
      }}
    />
  );
};

export const SkillsSection = () => {
  return (
    <Section 
      id="skills" 
      title="Keahlian & Teknologi" 
      subtitle="Tech stack yang biasa saya gunakan untuk membangun solusi digital terbaik."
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {category.items.map((skill, index) => (
                <Card 
                  key={index} 
                  glassmorphism 
                  className="flex flex-col items-center justify-center p-6 text-center gap-4 hover:border-primary/30"
                >
                  {renderIcon(skill.icon, skill.name)}
                  <div>
                    <h4 className="font-semibold text-secondary">{skill.name}</h4>
                  </div>
                  <Badge 
                    variant={
                      skill.level === 'Expert' ? 'success' : 
                      skill.level === 'Advanced' ? 'primary' as any : 
                      'default'
                    }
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
