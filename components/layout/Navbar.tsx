"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Download, FileText } from 'lucide-react';
import { Container } from './Container';
import { Button } from '../ui/Button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Resume', href: '#resume' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Scroll spy logic
      const sections = navLinks.map(link => link.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= window.innerHeight / 2;
        }
        return false;
      });

      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled 
            ? "bg-white/85 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-3" 
            : "bg-transparent py-5"
        )}
      >
        <Container>
          <div className="flex items-center justify-between">
            <a 
              href="#hero" 
              onClick={(e) => scrollTo(e, '#hero')} 
              className="text-lg sm:text-xl font-poppins font-bold text-secondary flex items-center gap-2.5 group"
            >
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-indigo-600 text-white flex items-center justify-center font-black shadow-xs group-hover:scale-105 transition-transform">
                Z
              </span>
              <span className="tracking-tight group-hover:text-primary transition-colors">
                Zahri Aksa Dautd
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              <ul className="flex items-center gap-5">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollTo(e, link.href)}
                      className={cn(
                        "text-sm font-medium transition-colors hover:text-primary px-1 py-1 rounded-md",
                        activeSection === link.href.substring(1) 
                          ? "text-primary font-bold" 
                          : "text-slate-600"
                      )}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
                <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex border-slate-200">
                  <a 
                    href="/CV-Zahri-Aksa-Dautd.pdf" 
                    download="CV_Zahri_Aksa_Dautd.pdf"
                    className="inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-primary" />
                    <span>CV</span>
                  </a>
                </Button>
                
                <Button size="sm" onClick={(e: any) => scrollTo(e, '#contact')}>
                  Hubungi Saya
                </Button>
              </div>
            </nav>

            {/* Mobile Nav Toggle & Quick CV Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="/CV-Zahri-Aksa-Dautd.pdf"
                download="CV_Zahri_Aksa_Dautd.pdf"
                className="p-2 rounded-xl bg-primary/10 text-primary text-xs font-bold flex items-center gap-1"
                title="Download CV"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">CV</span>
              </a>

              <button
                className="p-2 text-secondary rounded-xl hover:bg-slate-100 transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-white transform transition-transform duration-300 ease-in-out lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-sm">
                Z
              </span>
              <span className="font-poppins font-bold text-secondary text-base">
                Zahri Aksa Dautd
              </span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-secondary hover:bg-slate-100 rounded-xl"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={cn(
                    "text-xl font-semibold block py-2 px-3 rounded-xl transition-all",
                    activeSection === link.href.substring(1) 
                      ? "text-primary bg-primary/10" 
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6 border-t border-slate-100 space-y-3">
            <a
              href="/CV-Zahri-Aksa-Dautd.pdf"
              download="CV_Zahri_Aksa_Dautd.pdf"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-slate-100 text-slate-800 font-bold text-sm hover:bg-slate-200 transition-colors"
            >
              <Download className="w-4 h-4 text-primary" />
              <span>Download CV (PDF)</span>
            </a>
            
            <Button className="w-full" size="lg" onClick={(e: any) => scrollTo(e, '#contact')}>
              Hubungi Saya
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
