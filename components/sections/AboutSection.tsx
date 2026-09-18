"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { StatCounter } from '../ui/StatCounter';
import { Download, CheckCircle2, GraduationCap, Award, Code2, Database } from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutSection = () => {
  return (
    <Section 
      id="about" 
      title="Tentang Saya" 
      subtitle="Mengenal latar belakang, visi, dan kompetensi teknis yang saya miliki."
      className="bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Bio Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 order-2 lg:order-1 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Profil Profesional
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-secondary">
              Lulusan S1 Teknik Informatika (Cumlaude) & Full Stack Developer
            </h3>
          </div>

          <div className="space-y-4 text-muted leading-relaxed text-sm sm:text-base">
            <p>
              Halo! Saya <strong>Zahri Aksa Dautd</strong>, lulusan S1 Teknik Informatika dari <strong>Universitas Widya Gama Malang dengan IPK 3.78 (Predikat Cumlaude)</strong>. Saya memiliki minat dan kapabilitas mendalam dalam bidang <strong>Web Development (Full Stack), Analisis Data & Business Intelligence, serta Artificial Intelligence (NLP & Deep Learning)</strong>.
            </p>
            <p>
              Dengan pengalaman sebagai <strong>Freelance Web Developer</strong> dan pengalaman kerja di <strong>Harvest Digital</strong> serta <strong>Harvest Solution</strong>, saya terbiasa membangun arsitektur sistem berbasis web dari hulu ke hilir—mulai dari perancangan antarmuka pengguna (UI/UX), integrasi database relasional, implementasi backend MVC (Laravel, CodeIgniter), hingga framework frontend modern (Next.js, React, Tailwind CSS).
            </p>
            <p>
              Saya juga aktif dalam riset ilmiah terapan, salah satunya berhasil menerbitkan jurnal riset analisis sentimen e-commerce menggunakan <strong>DistilBERT</strong> dengan tingkat akurasi mencapai <strong>94.8%</strong>.
            </p>
          </div>

          {/* Key Competency Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <Code2 className="w-5 h-5 text-primary shrink-0" />
              <span className="text-xs font-semibold text-secondary">Full Stack Web (Laravel, CI, Next.js)</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <Database className="w-5 h-5 text-indigo-600 shrink-0" />
              <span className="text-xs font-semibold text-secondary">Data Analytics & SQL / Power BI</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <GraduationCap className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-secondary">IPK 3.78 (Lulusan Cumlaude UWG)</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <Award className="w-5 h-5 text-amber-600 shrink-0" />
              <span className="text-xs font-semibold text-secondary">Penulis Utama Riset AI DistilBERT</span>
            </div>
          </div>
          
          <div className="pt-2 flex flex-wrap gap-4">
            <Button asChild size="md">
              <a 
                href="/CV-Zahri-Aksa-Dautd.pdf" 
                download="CV_Zahri_Aksa_Dautd.pdf" 
                className="inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Curriculum Vitae (PDF)</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="md">
              <a href="#resume">
                Lihat Pengalaman & Riset →
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Right Stats Showcase */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 order-1 lg:order-2"
        >
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Ringkasan Statistik</span>
                <h4 className="text-xl font-bold font-poppins text-white mt-1">Dedikasi & Kompetensi</h4>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-amber-400 font-poppins">3.78</div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">IPK Kelulusan (Cumlaude)</p>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-primary font-poppins">94.8%</div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Akurasi Riset AI Model</p>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-poppins">10+</div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Proyek Web & Sistem</p>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-rose-400 font-poppins">6+</div>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Sertifikasi & Pelatihan</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Siap berkontribusi secara profesional untuk instansi & perusahaan</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
