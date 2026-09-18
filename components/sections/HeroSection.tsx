"use client";

import React from 'react';
import { ArrowDown, Download, Sparkles, CheckCircle, ExternalLink } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { TypewriterText } from '../ui/TypewriterText';
import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-[32rem] h-[32rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[32rem] h-[32rem] rounded-full bg-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 font-semibold text-xs mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>S1 Teknik Informatika • Lulusan Cumlaude (IPK 3.78)</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-poppins text-secondary mb-4 leading-[1.15] tracking-tight">
              Halo, Saya <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-600 to-indigo-600">
                Zahri Aksa Dautd
              </span>
            </h1>

            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 mb-6 h-9 sm:h-10 flex items-center">
              <TypewriterText 
                texts={[
                  'Full Stack Web Developer',
                  'Laravel & Next.js Specialist',
                  'Data Analytics & BI Enthusiast',
                  'AI & Deep Learning Researcher',
                ]} 
              />
            </div>

            <p className="text-base sm:text-lg text-muted mb-8 max-w-xl text-balance leading-relaxed">
              Membangun aplikasi web modern, sistem terintegrasi, dan solusi berbasis data yang cepat, aman, ramah pengguna, dan berorientasi bisnis.
            </p>
            
            {/* Main Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-10 w-full sm:w-auto">
              <Button asChild size="lg" className="shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                <a href="#portfolio">Lihat Hasil Karya</a>
              </Button>

              <Button asChild variant="outline" size="lg" className="border-slate-300 hover:border-primary">
                <a 
                  href="/CV-Zahri-Aksa-Dautd.pdf" 
                  download="CV_Zahri_Aksa_Dautd.pdf"
                  className="inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-primary" />
                  <span>Download CV</span>
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a href="https://wa.me/6282260900132" target="_blank" rel="noopener noreferrer">
                  Hubungi Saya
                </a>
              </Button>
            </div>

            {/* Social Links & Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 border-t border-slate-200/80 w-full">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Social:</span>
                <a href="https://github.com/DAWUD752" target="_blank" rel="noopener noreferrer" className="p-2.5 text-slate-600 hover:text-primary transition-all bg-white hover:bg-slate-50 rounded-xl shadow-xs border border-border flex items-center justify-center" aria-label="GitHub">
                  <FaGithub className="w-4 h-4" />
                </a>
                <a href="https://www.linkedin.com/in/zahri-aksa-dautd-8ab3b9321/" target="_blank" rel="noopener noreferrer" className="p-2.5 text-slate-600 hover:text-primary transition-all bg-white hover:bg-slate-50 rounded-xl shadow-xs border border-border flex items-center justify-center" aria-label="LinkedIn">
                  <FaLinkedin className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/zahri_aksa/" target="_blank" rel="noopener noreferrer" className="p-2.5 text-slate-600 hover:text-primary transition-all bg-white hover:bg-slate-50 rounded-xl shadow-xs border border-border flex items-center justify-center" aria-label="Instagram">
                  <FaInstagram className="w-4 h-4" />
                </a>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-500">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span>Terbuka untuk Freelance & Full-time</span>
              </div>
            </div>
          </motion.div>

          {/* Right Profile Showcase */}
          <motion.div 
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-96 lg:h-96">
              {/* Pulsing Gradient Backdrops */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-primary via-indigo-500 to-accent blur-xl opacity-30 animate-pulse"></div>
              
              {/* Main Card Frame */}
              <div className="relative w-full h-full rounded-3xl border-4 border-white shadow-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                <img 
                  src="/images/Gemini_Generated_Image_.png" 
                  alt="Zahri Aksa Dautd - Full Stack Developer" 
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Zahri+Aksa+Dautd&size=512&background=2563EB&color=fff';
                  }}
                />

                {/* Floating Achievement Badge */}
                <div className="absolute bottom-4 inset-x-4 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-secondary truncate">
                      Publikasi Jurnal Riset NLP
                    </p>
                    <p className="text-[11px] text-muted truncate">
                      DistilBERT • Akurasi 94.8%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <a href="#about" aria-label="Scroll Down" className="text-muted hover:text-primary transition-colors p-2">
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
