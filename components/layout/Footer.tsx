import React from 'react';
import { Container } from './Container';
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="md:col-span-2">
            <a href="#hero" className="text-2xl font-poppins font-bold text-white flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center">Z</span>
              Zahri Aksa Dautd
            </a>
            <p className="text-slate-300 max-w-sm">
              Freelance Full Stack Web Developer & UI/UX Designer yang siap membantu mewujudkan ide digital Anda menjadi produk nyata yang berkualitas.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="#about" className="text-slate-300 hover:text-white transition-colors">About Me</a></li>
              <li><a href="#services" className="text-slate-300 hover:text-white transition-colors">Services</a></li>
              <li><a href="#portfolio" className="text-slate-300 hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#faq" className="text-slate-300 hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Connect</h3>
            <ul className="flex flex-col gap-2 text-slate-300 text-sm mb-4">
              <li>
                <a href="https://wa.me/6282260900132" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                  <span>WA:</span> <span>082260900132</span>
                </a>
              </li>
              <li>
                <a href="mailto:zahriaksa@gmail.com" className="hover:text-white transition-colors flex items-center gap-2">
                  <span>Email:</span> <span>zahriaksa@gmail.com</span>
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-4">
              <a href="https://github.com/DAWUD752" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="GitHub">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/zahri-aksa-dautd-8ab3b9321/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="LinkedIn">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/zahri_aksa/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="Instagram">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://x.com/Acong1925169" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="Twitter">
                <FaTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-slate-400 text-sm">
          <p>© 2026 Zahri Aksa Dautd. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed & Built with Next.js & Tailwind CSS</p>
        </div>
      </Container>
    </footer>
  );
};
