"use client";

import React, { useState } from 'react';
import { Section } from '../layout/Section';
import { Badge } from '../ui/Badge';
import { portfolioData } from '@/data/portfolio';
import { ExternalLink, Sparkles } from 'lucide-react';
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
      subtitle="Koleksi proyek website, sistem terintegrasi, dan platform digital yang telah saya kembangkan."
      className="bg-gradient-to-b from-slate-50/50 via-white to-slate-50/50"
    >
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-12">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300",
              filter === f 
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-105" 
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 shadow-xs"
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
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              className="group rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-2xl hover:border-indigo-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <a 
                  href={project.demoUrl || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block relative aspect-video overflow-hidden bg-slate-900 cursor-pointer"
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/600x400/F8FAFC/0F172A?text=' + encodeURIComponent(project.title);
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-indigo-950/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-6 text-center">
                    <h4 className="text-white font-poppins font-bold text-lg mb-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {project.title}
                    </h4>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      <span>Kunjungi Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
                
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-lg border border-indigo-100">
                      {project.role}
                    </span>
                    <span className="text-[11px] font-extrabold text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-poppins text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    <a href={project.demoUrl || '#'} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {project.title}
                    </a>
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mb-5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="default" className="bg-slate-100 text-slate-700 text-xs hover:bg-indigo-50 hover:text-indigo-700 transition-colors">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="default" className="bg-slate-100 text-slate-700 text-xs">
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
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-2xl bg-slate-50 hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 hover:text-white border border-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-all duration-200 group/btn shadow-2xs hover:shadow-md"
                  >
                    <span>Kunjungi Website Live</span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover/btn:text-white transition-colors" />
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
