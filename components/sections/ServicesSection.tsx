"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { servicesData } from '@/data/services';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const iconGradients = [
  'from-blue-600 to-cyan-600',
  'from-indigo-600 to-purple-600',
  'from-purple-600 to-pink-600',
  'from-emerald-600 to-teal-600',
  'from-amber-500 to-orange-600',
  'from-rose-600 to-red-600',
];

export const ServicesSection = () => {
  return (
    <Section 
      id="services" 
      title="Layanan Saya" 
      subtitle="Solusi digital komprehensif yang dirancang khusus untuk memenuhi kebutuhan dan pertumbuhan bisnis Anda."
      className="bg-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => {
          const Icon = service.icon;
          const gradient = iconGradients[index % iconGradients.length];
          
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card className="h-full flex flex-col relative overflow-hidden group hover:border-indigo-400 hover:shadow-2xl transition-all duration-300 rounded-3xl p-7 border-slate-200/80">
                {service.popular && (
                  <div className="absolute top-5 right-5">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-[10px] uppercase tracking-wider shadow-sm">
                      Paling Diminati
                    </span>
                  </div>
                )}
                
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${gradient} text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 group-hover:rotate-2 transition-all duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-bold font-poppins text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                
                <ul className="space-y-2.5 mb-8">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs font-semibold text-slate-500">
                    Estimasi: <span className="text-indigo-600 font-bold">{service.duration}</span>
                  </div>
                  <a 
                    href={`https://wa.me/6282260900132?text=Halo,%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(service.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors group/btn"
                  >
                    <span>Pesan Layanan</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};
