"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Download, CheckCircle2, GraduationCap, Award, Code2, Database, Sparkles, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutSection = () => {
  return (
    <Section 
      id="about" 
      title="Tentang Saya" 
      subtitle="Mengenal latar belakang, dedikasi, dan kapabilitas teknis yang saya miliki."
      className="bg-gradient-to-b from-white via-slate-50/50 to-white"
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
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              Profil Profesional
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-poppins text-slate-900 leading-tight">
              Lulusan S1 Teknik Informatika <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">(Cumlaude)</span> & Full Stack Developer
            </h3>
          </div>

          <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            <p>
              Halo! Saya <strong>Zahri Aksa Dautd</strong>, lulusan S1 Teknik Informatika dari <strong>Universitas Widya Gama Malang dengan IPK 3.78 (Predikat Cumlaude)</strong>. Saya memiliki ketertarikan mendalam dan keahlian teruji di bidang <strong>Web Development (Full Stack), Business Intelligence & Analisis Data, serta Riset AI (NLP & Deep Learning)</strong>.
            </p>
            <p>
              Melalui pengalaman kerja di <strong>Harvest Digital</strong> dan <strong>Harvest Solution</strong> serta proyek freelance, saya terbiasa mengembangkan aplikasi end-to-end: merancang antarmuka intuitif (UI/UX), membangun backend berbasis <strong>Laravel & CodeIgniter</strong>, arsitektur frontend modern <strong>Next.js, React, & Tailwind CSS</strong>, serta optimasi basis data <strong>MySQL</strong>.
            </p>
            <p>
              Sebagai peneliti utama (lead author), saya telah mempublikasikan artikel riset analisis sentimen ulasan e-commerce menggunakan model transformer <strong>DistilBERT</strong> yang mencapai akurasi hingga <strong>94.8%</strong>.
            </p>
          </div>

          {/* Key Competency Badges with Rich Vibrant Styling */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50/50 border border-blue-100/80 shadow-xs hover:border-blue-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Full Stack Web</span>
                <span className="text-[11px] text-slate-500">Laravel, CI, Next.js, React</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50/50 border border-purple-100/80 shadow-xs hover:border-purple-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Data & Analytics</span>
                <span className="text-[11px] text-slate-500">SQL, Power BI, Excel, BI</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50/50 border border-emerald-100/80 shadow-xs hover:border-emerald-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">IPK 3.78 Cumlaude</span>
                <span className="text-[11px] text-slate-500">Universitas Widya Gama Malang</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50/50 border border-amber-100/80 shadow-xs hover:border-amber-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 block">Penulis Riset NLP AI</span>
                <span className="text-[11px] text-slate-500">DistilBERT Akurasi 94.8%</span>
              </div>
            </div>
          </div>
          
          <div className="pt-3 flex flex-wrap gap-4">
            <Button asChild size="md" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20 hover:scale-105 transition-all border-none">
              <a 
                href="/CV-Zahri-Aksa-Dautd.pdf" 
                download="CV_Zahri_Aksa_Dautd.pdf" 
                className="inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Unduh CV Lengkap (PDF)</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="md" className="border-2 border-indigo-200 text-indigo-950 font-bold hover:bg-indigo-50">
              <a href="#resume">
                Lihat Pengalaman & Riset →
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Right Stats Showcase with Vibrant Dark Gradient Card */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 order-1 lg:order-2"
        >
          <div className="relative rounded-3xl p-1 bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 shadow-2xl shadow-indigo-950/25">
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white rounded-[1.4rem] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/15 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400">Ringkasan Prestasi & Kapabilitas</span>
                  <h4 className="text-xl font-bold font-poppins text-white mt-1">Dedikasi & Standar Tinggi</h4>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl sm:text-4xl font-black text-amber-400 font-poppins">3.78</div>
                    <p className="text-xs text-slate-300 mt-1 font-medium">IPK Kelulusan (Cumlaude)</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-poppins">94.8%</div>
                    <p className="text-xs text-slate-300 mt-1 font-medium">Akurasi Riset AI Model</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-poppins">10+</div>
                    <p className="text-xs text-slate-300 mt-1 font-medium">Proyek Web & Sistem</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl sm:text-4xl font-black text-purple-400 font-poppins">6+</div>
                    <p className="text-xs text-slate-300 mt-1 font-medium">Sertifikasi & Pelatihan</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 text-xs text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Siap berkontribusi secara profesional untuk instansi & perusahaan</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
