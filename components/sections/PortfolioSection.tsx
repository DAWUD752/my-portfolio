"use client";

import React, { useState } from 'react';
import { Section } from '../layout/Section';
import { Badge } from '../ui/Badge';
import { portfolioData } from '@/data/portfolio';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export const PortfolioSection = () => {
  const [filter, setFilter] = useState<'All' | 'Frontend' | 'Full Stack' | 'UI/UX'>('All');
  const filters = ['All', 'Frontend', 'Full Stack', 'UI/UX'];

  const filteredProjects = filter === 'All' 
    ? portfolioData 
    : portfolioData.filter(project => project.category === filter);

  return (
    <Section 
      id="portfolio" 
      title="Portfolio Karya" 
      subtitle="Kumpulan project terbaik yang pernah saya kerjakan."
      className="bg-white"
    >
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-6 py-2 rounded-full font-medium transition-all duration-300",
              filter === f 
                ? "bg-primary text-white shadow-md" 
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group rounded-2xl overflow-hidden bg-white border border-border shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/600x400/F8FAFC/0F172A?text=' + encodeURIComponent(project.title);
                  }}
                />
                <div className="absolute inset-0 bg-secondary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 backdrop-blur-sm">
                  <h4 className="text-white font-poppins font-bold text-xl px-4 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {project.demoUrl && (
                      <a 
                        href={project.demoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-white text-secondary flex items-center justify-center hover:scale-110 transition-transform"
                        title="Source Code"
                      >
                        <FaGithub className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-sm font-medium text-primary mb-2">
                  {project.role}
                </div>
                <h3 className="text-lg font-bold font-poppins text-secondary mb-3">
                  {project.title}
                </h3>
                <p className="text-muted text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="default" className="bg-slate-100 text-slate-600">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 4 && (
                    <Badge variant="default" className="bg-slate-100 text-slate-600">
                      +{project.technologies.length - 4}
                    </Badge>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};
