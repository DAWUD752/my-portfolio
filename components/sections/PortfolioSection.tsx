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
              className="group rounded-2xl overflow-hidden bg-white border border-border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <a 
                  href={project.demoUrl || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block relative aspect-video overflow-hidden bg-slate-100 cursor-pointer"
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/600x400/F8FAFC/0F172A?text=' + encodeURIComponent(project.title);
                    }}
                  />
                  <div className="absolute inset-0 bg-secondary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 backdrop-blur-xs">
                    <h4 className="text-white font-poppins font-bold text-lg px-4 text-center transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                      {project.title}
                    </h4>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold shadow-md transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      <span>Buka Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
                
                <div className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                    {project.role}
                  </div>
                  <h3 className="text-lg font-bold font-poppins text-secondary mb-2 group-hover:text-primary transition-colors">
                    <a href={project.demoUrl || '#'} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {project.title}
                    </a>
                  </h3>
                  <p className="text-muted text-sm mb-5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="default" className="bg-slate-100 text-slate-600 text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="default" className="bg-slate-100 text-slate-600 text-xs">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {project.demoUrl && (
                <div className="px-6 pb-6 pt-0">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-primary hover:text-white border border-slate-200 text-secondary font-medium text-sm transition-all duration-200 group/btn"
                  >
                    <span>Kunjungi Website Live</span>
                    <ExternalLink className="w-4 h-4 text-muted group-hover/btn:text-white transition-colors" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};
