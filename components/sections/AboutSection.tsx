"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { StatCounter } from '../ui/StatCounter';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutSection = () => {
  return (
    <Section id="about" title="Tentang Saya" subtitle="Kenali lebih dekat siapa saya dan apa yang saya lakukan.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="order-2 lg:order-1"
        >
          <h3 className="text-2xl font-bold font-poppins text-secondary mb-4">
            Pengembang Web yang Penuh Dedikasi
          </h3>
          <div className="space-y-4 text-muted mb-8 leading-relaxed">
            <p>
              Halo! Saya Zahri Aksa Dautd, seorang mahasiswa Teknik Informatika yang memiliki passion besar dalam dunia teknologi, khususnya pengembangan web dan desain antarmuka (UI/UX).
            </p>
            <p>
              Saya percaya bahwa sebuah website bukan hanya sekadar kode, melainkan medium komunikasi digital yang harus indah, fungsional, dan mampu memecahkan masalah pengguna. Selama perjalanan karir saya, saya telah membantu berbagai klien mulai dari UMKM, startup, hingga institusi pendidikan untuk memiliki kehadiran digital yang kuat.
            </p>
            <p>
              Pendekatan saya selalu berfokus pada kualitas kode yang bersih (clean code), desain yang intuitif, serta pengalaman pengguna yang optimal di semua perangkat.
            </p>
          </div>
          
          <Button asChild>
            <a href="/CV-Zahri-Aksa-Dautd.pdf" download className="inline-flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="order-1 lg:order-2"
        >
          <div className="bg-white rounded-2xl p-8 border border-border shadow-sm grid grid-cols-2 gap-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
            <StatCounter end={50} suffix="+" title="Projects Completed" />
            <StatCounter end={3} suffix="+" title="Years of Experience" />
            <StatCounter end={30} suffix="+" title="Happy Clients" />
            <StatCounter end={98} suffix="%" title="Client Satisfaction" />
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
