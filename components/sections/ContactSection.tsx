"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Mail, MessageCircle, Phone, Send, Sparkles } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const ContactSection = () => {
  return (
    <Section id="contact" className="bg-gradient-to-b from-white via-indigo-50/40 to-white">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="inline-flex items-center justify-center p-4 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white mb-8 shadow-lg shadow-indigo-500/25">
          <MessageCircle className="w-10 h-10" />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-black font-poppins text-slate-900 mb-6 leading-tight">
          Mulai Project Anda Sekarang
        </h2>
        
        <p className="text-base md:text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Punya ide aplikasi, kebutuhan sistem perusahaan, atau ingin berdiskusi seputar peluang kolaborasi? Konsultasi pertama selalu terbuka!
        </p>

        {/* Contact Info Cards with Rich Vibrant Styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10 text-left">
          <a
            href="https://wa.me/6282260900132?text=Halo,%20saya%20ingin%20konsultasi%20mengenai%20pembuatan%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 to-teal-50/50 hover:border-emerald-400 hover:shadow-lg transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">WhatsApp Direct</span>
              <span className="text-slate-900 font-bold font-mono text-base">082260900132</span>
            </div>
          </a>

          <a
            href="mailto:zahriaksa@gmail.com"
            className="p-5 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/70 to-indigo-50/50 hover:border-blue-400 hover:shadow-lg transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-800 block">Email Resmi</span>
              <span className="text-slate-900 font-bold text-sm sm:text-base truncate max-w-[200px] block">zahriaksa@gmail.com</span>
            </div>
          </a>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold shadow-lg shadow-emerald-600/25 hover:scale-105 hover:shadow-xl transition-all border-none">
            <a 
              href="https://wa.me/6282260900132?text=Halo,%20saya%20ingin%20konsultasi%20mengenai%20pembuatan%20website" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </Button>
          
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-base border-2 border-slate-300 font-bold hover:border-indigo-600 hover:text-indigo-600">
            <a 
              href="mailto:zahriaksa@gmail.com" 
              className="flex items-center gap-2"
            >
              <Mail className="w-5 h-5" />
              <span>Kirim Email</span>
            </a>
          </Button>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">Sosial Media & Profil:</span>
          <div className="flex items-center justify-center gap-3.5">
            <a href="https://github.com/DAWUD752" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-900 hover:text-white transition-all shadow-xs" aria-label="GitHub">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/zahri-aksa-dautd-8ab3b9321/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-xs" aria-label="LinkedIn">
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/zahri_aksa/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-pink-600 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white transition-all shadow-xs" aria-label="Instagram">
              <FaInstagram className="w-5 h-5" />
            </a>
            <a href="https://x.com/Acong1925169" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-black hover:text-white transition-all shadow-xs" aria-label="Twitter">
              <FaTwitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};
