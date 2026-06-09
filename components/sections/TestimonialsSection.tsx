"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { testimonialsData } from '@/data/testimonials';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const TestimonialsSection = () => {
  return (
    <Section 
      id="testimonials" 
      title="Testimoni Klien" 
      subtitle="Apa kata mereka yang telah bekerja sama dengan saya."
      className="bg-slate-50"
    >
      <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 snap-x snap-mandatory hide-scrollbar">
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="min-w-[85vw] sm:min-w-[400px] md:min-w-0 snap-center"
          >
            <Card className="h-full flex flex-col hover:border-primary/30">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} 
                  />
                ))}
              </div>
              
              <p className="text-secondary italic mb-8 flex-grow line-clamp-4">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover bg-slate-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(testimonial.name) + '&background=random';
                  }}
                />
                <div>
                  <h4 className="font-bold text-secondary text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-muted">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </Section>
  );
};
