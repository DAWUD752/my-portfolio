"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const ContactSection = () => {
  return (
    <Section id="contact" className="bg-white">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 text-primary mb-8">
          <MessageCircle className="w-10 h-10" />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold font-poppins text-secondary mb-6 leading-tight">
          Mulai Project Anda Sekarang
        </h2>
        
        <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl mx-auto">
          Punya ide luar biasa? Mari diskusikan bagaimana kita bisa mewujudkannya. Konsultasi pertama selalu gratis!
        </p>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10 text-left">
          <a
            href="https://wa.me/6292260900132?text=Halo,%20saya%20ingin%20konsultasi%20mengenai%20pembuatan%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl border border-border bg-slate-50/50 hover:bg-slate-100 transition-colors flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-lg bg-green-500/10 text-green-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted block">WhatsApp</span>
              <span className="text-secondary font-medium font-mono text-base">092260900132</span>
            </div>
          </a>

          <a
            href="mailto:zahriaksa@gmail.com"
            className="p-4 rounded-xl border border-border bg-slate-50/50 hover:bg-slate-100 transition-colors flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted block">Email</span>
              <span className="text-secondary font-medium text-base">zahriaksa@gmail.com</span>
            </div>
          </a>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-lg shadow-lg hover:shadow-xl">
            <a 
              href="https://wa.me/6292260900132?text=Halo,%20saya%20ingin%20konsultasi%20mengenai%20pembuatan%20website" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              Hubungi via WhatsApp
            </a>
          </Button>
          
          <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto h-14 px-8 text-lg">
            <a 
              href="mailto:zahriaksa@gmail.com" 
              className="flex items-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Kirim Email
            </a>
          </Button>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col items-center">
          <span className="text-sm font-medium text-muted mb-6">Atau temukan saya di sosial media:</span>
          <div className="flex items-center justify-center gap-4">
            <a href="https://github.com/DAWUD752" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors shadow-sm" aria-label="GitHub">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/zahri-aksa-dautd-8ab3b9321/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors shadow-sm" aria-label="LinkedIn">
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/zahri_aksa/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors shadow-sm" aria-label="Instagram">
              <FaInstagram className="w-5 h-5" />
            </a>
            <a href="https://x.com/Acong1925169" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-colors shadow-sm" aria-label="Twitter">
              <FaTwitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};
