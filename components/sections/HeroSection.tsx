"use client";

import React from 'react';
import { ArrowDown } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { TypewriterText } from '../ui/TypewriterText';
import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden bg-bg">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[30rem] h-[30rem] rounded-full bg-accent/5 blur-3xl" />
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 inline-block">
              👋 Halo, selamat datang!
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins text-secondary mb-4 leading-tight">
              Saya <span className="text-primary">Zahri Aksa Dautd</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-600 mb-6 h-10">
              <TypewriterText 
                texts={['Full Stack Web Developer', 'UI/UX Designer', 'Freelancer']} 
              />
            </h2>
            <p className="text-base md:text-lg text-muted mb-8 max-w-xl text-balance">
              Membantu bisnis dan individu mewujudkan ide digital mereka menjadi website yang profesional, modern, dan berkinerja tinggi.
            </p>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              <Button asChild size="lg">
                <a href="#portfolio">Lihat Portfolio</a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="https://wa.me/6292260900132" target="_blank" rel="noopener noreferrer">Hubungi Saya</a>
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-muted mr-2">Temukan saya di:</span>
              <a href="https://github.com/DAWUD752" target="_blank" rel="noopener noreferrer" className="p-2 text-muted hover:text-primary transition-colors bg-white rounded-full shadow-sm border border-border flex items-center justify-center" aria-label="GitHub">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/zahri-aksa-dautd-8ab3b9321/" target="_blank" rel="noopener noreferrer" className="p-2 text-muted hover:text-primary transition-colors bg-white rounded-full shadow-sm border border-border flex items-center justify-center" aria-label="LinkedIn">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/zahri_aksa/" target="_blank" rel="noopener noreferrer" className="p-2 text-muted hover:text-primary transition-colors bg-white rounded-full shadow-sm border border-border flex items-center justify-center" aria-label="Instagram">
                <FaInstagram className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-accent blur-md opacity-30 animate-pulse"></div>
              {/* placeholder for profile image, ideally using Next Image */}
              <div className="relative w-full h-full rounded-full border-4 border-white shadow-xl overflow-hidden bg-slate-200">
                <img 
                  src="/images/Gemini_Generated_Image_.png" 
                  alt="Zahri Aksa Dautd Profile" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Zahri+Aksa+Dautd&size=512&background=2563EB&color=fff';
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <a href="#about" aria-label="Scroll Down" className="text-muted hover:text-primary transition-colors">
          <ArrowDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
};
