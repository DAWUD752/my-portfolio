"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { MessageSquare, ClipboardList, PenTool, Code, CheckCircle, Rocket, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const processSteps = [
  { id: 1, title: 'Konsultasi', desc: 'Diskusi awal untuk memahami visi dan kebutuhan klien.', icon: MessageSquare },
  { id: 2, title: 'Analisis Kebutuhan', desc: 'Mendefinisikan ruang lingkup, fitur, dan timeline proyek.', icon: ClipboardList },
  { id: 3, title: 'UI/UX Design', desc: 'Pembuatan wireframe, prototype, dan desain visual.', icon: PenTool },
  { id: 4, title: 'Development', desc: 'Pengembangan aplikasi dengan kode yang bersih dan terstruktur.', icon: Code },
  { id: 5, title: 'Testing', desc: 'Uji coba fungsi dan kompatibilitas di berbagai perangkat.', icon: CheckCircle },
  { id: 6, title: 'Deployment', desc: 'Peluncuran website ke server hosting pilihan.', icon: Rocket },
  { id: 7, title: 'Maintenance', desc: 'Dukungan pasca-peluncuran dan pembaruan sistem.', icon: Wrench },
];

export const ProcessSection = () => {
  return (
    <Section 
      id="process" 
      title="Proses Kerja" 
      subtitle="Pendekatan terstruktur untuk memastikan setiap project selesai tepat waktu dan sesuai ekspektasi."
    >
      <div className="relative mt-12 md:mt-20">
        {/* Desktop Line */}
        <div className="hidden lg:block absolute top-10 left-0 w-full h-[2px] bg-border z-0"></div>
        {/* Mobile Line */}
        <div className="lg:hidden absolute top-0 left-8 bottom-0 w-[2px] bg-border z-0"></div>

        <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-4 relative z-10">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex lg:flex-col items-start lg:items-center gap-6 lg:gap-4 flex-1"
              >
                <div className="relative group">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-border flex items-center justify-center text-muted group-hover:border-primary group-hover:text-primary transition-colors duration-300 relative z-10 shrink-0 shadow-sm group-hover:shadow-md">
                    <Icon className="w-7 h-7" />
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center z-20">
                    {step.id}
                  </div>
                </div>
                
                <div className="lg:text-center mt-2 lg:mt-0 max-w-xs">
                  <h4 className="text-lg font-bold font-poppins text-secondary mb-2">{step.title}</h4>
                  <p className="text-sm text-muted">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
