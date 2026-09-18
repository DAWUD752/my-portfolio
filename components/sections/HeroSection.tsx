"use client";

import React from 'react';
import { ArrowDown, Download, Sparkles, CheckCircle2, Award, Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { TypewriterText } from '../ui/TypewriterText';
import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-[95vh] flex items-center pt-28 pb-20 overflow-hidden bg-gradient-to-b from-blue-50/50 via-indigo-50/30 to-white">
      {/* Dynamic Background Glow Blobs */}
      <div className="absolute top-10 left-1/4 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-blue-400/20 via-indigo-400/15 to-purple-400/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[32rem] h-[32rem] rounded-full bg-gradient-to-tr from-cyan-400/15 via-blue-500/15 to-indigo-500/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div 
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Top Credential Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 border border-emerald-500/30 text-emerald-900 font-bold text-xs mb-6 shadow-sm backdrop-blur-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>S1 Teknik Informatika • Lulusan Cumlaude (IPK 3.78)</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-poppins text-slate-900 mb-4 leading-[1.12] tracking-tight">
              Halo, Saya <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                Zahri Aksa Dautd
              </span>
            </h1>

            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 mb-6 h-9 sm:h-10 flex items-center">
              <TypewriterText 
                texts={[
                  'Full Stack Web Developer',
                  'Laravel & Next.js Specialist',
                  'Business Intelligence & Data',
                  'AI & NLP Researcher',
                ]} 
              />
            </div>

            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl text-balance leading-relaxed">
              Membangun aplikasi web tangguh, platform full-stack modern, serta sistem berbasis data yang cepat, aman, dan dirancang untuk akselerasi bisnis Anda.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-10 w-full sm:w-auto">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/35 hover:scale-105 transition-all text-white border-none">
                <a href="#portfolio">Lihat Hasil Karya</a>
              </Button>

              <Button asChild variant="outline" size="lg" className="border-2 border-indigo-200 hover:border-indigo-600 bg-white/80 backdrop-blur-sm text-indigo-950 font-bold shadow-sm hover:bg-indigo-50">
                <a 
                  href="/CV-Zahri-Aksa-Dautd.pdf" 
                  download="CV_Zahri_Aksa_Dautd.pdf"
                  className="inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-indigo-600" />
                  <span>Download CV</span>
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg" className="border-2 border-slate-800 text-slate-900 hover:bg-slate-900 hover:text-white font-bold">
                <a href="https://wa.me/6282260900132" target="_blank" rel="noopener noreferrer">
                  Hubungi Saya
                </a>
              </Button>
            </div>

            {/* Social Links & Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-5 border-t border-slate-200 w-full">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Social:</span>
                <a href="https://github.com/DAWUD752" target="_blank" rel="noopener noreferrer" className="p-2.5 text-slate-700 hover:text-white hover:bg-slate-900 transition-all bg-white rounded-xl shadow-xs border border-slate-200 flex items-center justify-center" aria-label="GitHub">
                  <FaGithub className="w-4 h-4" />
                </a>
                <a href="https://www.linkedin.com/in/zahri-aksa-dautd-8ab3b9321/" target="_blank" rel="noopener noreferrer" className="p-2.5 text-blue-600 hover:text-white hover:bg-blue-600 transition-all bg-white rounded-xl shadow-xs border border-slate-200 flex items-center justify-center" aria-label="LinkedIn">
                  <FaLinkedin className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/zahri_aksa/" target="_blank" rel="noopener noreferrer" className="p-2.5 text-pink-600 hover:text-white hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 transition-all bg-white rounded-xl shadow-xs border border-slate-200 flex items-center justify-center" aria-label="Instagram">
                  <FaInstagram className="w-4 h-4" />
                </a>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Available for Freelance & Career</span>
              </div>
            </div>
          </motion.div>

          {/* Right Profile Showcase: Full Body in Tall Box */}
          <motion.div 
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
              
              {/* Outer Vibrant Glowing Aura */}
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 opacity-40 blur-2xl animate-pulse"></div>
              
              {/* Main Card Wrapper with Gradient Border */}
              <div className="relative rounded-[2rem] p-1.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-600 shadow-2xl shadow-indigo-950/20">
                <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] rounded-[1.8rem] overflow-hidden bg-slate-900 border border-white/20">
                  <img 
                    src="/images/Gemini_Generated_Image_.png" 
                    alt="Zahri Aksa Dautd - Full Body Portrait" 
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Zahri+Aksa+Dautd&size=512&background=2563EB&color=fff';
                    }}
                  />
                  
                  {/* Subtle Gradient Shadow at Bottom for Clean Contrast */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Badge 1: Top Left/Right (Cumlaude) */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -top-4 -right-4 sm:-right-6 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-100 shadow-xl flex items-center gap-2.5 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900">IPK 3.78 Cumlaude</p>
                  <p className="text-[10px] font-semibold text-emerald-700">S1 Teknik Informatika UWG</p>
                </div>
              </motion.div>

              {/* Floating Badge 2: Bottom Left (NLP Research & Full Stack) */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-5 -left-4 sm:-left-6 p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-100 shadow-xl flex items-center gap-2.5 z-20 max-w-[240px]"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold text-xs shadow-sm shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">Riset NLP DistilBERT</p>
                  <p className="text-[10px] font-semibold text-indigo-600 truncate">Akurasi 94.8% • Lead Author</p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </Container>
      
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <a href="#about" aria-label="Scroll Down" className="text-slate-400 hover:text-indigo-600 transition-colors p-2">
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
