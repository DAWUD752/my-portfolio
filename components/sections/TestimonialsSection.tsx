"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { testimonialsData } from '@/data/testimonials';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const TestimonialsSection = () => {
  return (
    <Section 
      id="testimonials" 
      title="Testimoni Klien" 
      subtitle="Apa kata klien dan mitra bisnis tentang hasil kerja sama dengan saya."
      className="bg-slate-50 relative overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="h-full"
          >
            <div className="relative h-full flex flex-col justify-between p-7 md:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 group overflow-hidden">
              {/* Background Quote Watermark */}
              <Quote className="absolute -bottom-2 -right-2 w-32 h-32 text-slate-100 group-hover:text-primary/10 transition-colors pointer-events-none -z-0" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200/60">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < testimonial.rating ? 'fill-amber-400 text-amber-400 drop-shadow-sm' : 'text-slate-300'}`} 
                      />
                    ))}
                    <span className="text-xs font-bold text-amber-700 ml-1">5.0</span>
                  </div>

                  {/* Verified badge */}
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Klien Terverifikasi
                  </span>
                </div>

                <p className="text-secondary/90 font-sans text-base leading-relaxed mb-8 relative">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="relative z-10 flex items-center gap-4 pt-6 border-t border-slate-100">
                <div className="relative">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-13 h-13 rounded-full object-cover ring-2 ring-primary/20 shadow-sm"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(testimonial.name) + '&background=2563EB&color=fff';
                    }}
                  />
                </div>

                <div>
                  <h4 className="font-bold font-poppins text-secondary text-base group-hover:text-primary transition-colors">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs font-medium text-muted">
                    {testimonial.role} {testimonial.company && <span className="text-primary font-semibold"> • {testimonial.company}</span>}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
