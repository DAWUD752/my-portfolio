"use client";

import React, { useState } from 'react';
import { Section } from '../layout/Section';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  workExperience,
  educationData,
  achievementsData,
  certificationsData,
} from '@/data/experience';
import {
  Briefcase,
  GraduationCap,
  Award,
  FileBadge,
  Download,
  ExternalLink,
  Calendar,
  MapPin,
  Sparkles,
  CheckCircle2,
  BrainCircuit,
  FileText,
  Eye,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

type TabType = 'experience' | 'education' | 'achievements' | 'certifications';

export const ExperienceResumeSection = () => {
  const [activeTab, setActiveTab] = useState<TabType>('experience');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <Section
      id="resume"
      title="Pengalaman & Kualifikasi"
      subtitle="Rekam jejak profesional, latar belakang pendidikan, publikasi riset, serta sertifikasi keahlian."
      className="bg-slate-50/60"
    >
      {/* Top Action Bar: Download CV & Preview CV */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 p-6 rounded-2xl bg-white border border-border shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold font-poppins text-secondary text-base">
              Curriculum Vitae (CV) Resmi
            </h4>
            <p className="text-xs text-muted">
              Dokumen resmi format PDF siap unduh • Zahri Aksa Dautd, S.Kom.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPreviewOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4 text-primary" />
            <span>Preview CV</span>
          </Button>
          <Button asChild size="sm" className="flex-1 sm:flex-initial">
            <a
              href="/CV-Zahri-Aksa-Dautd.pdf"
              download="CV_Zahri_Aksa_Dautd.pdf"
              className="inline-flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download CV (PDF)</span>
            </a>
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
        <button
          onClick={() => setActiveTab('experience')}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
            activeTab === 'experience'
              ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          )}
        >
          <Briefcase className="w-4 h-4" />
          <span>Pengalaman Kerja</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 ml-1">
            {workExperience.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('education')}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
            activeTab === 'education'
              ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          )}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Pendidikan</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 ml-1">
            {educationData.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('achievements')}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
            activeTab === 'achievements'
              ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          )}
        >
          <Award className="w-4 h-4" />
          <span>Publikasi & Prestasi</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 ml-1">
            {achievementsData.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('certifications')}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
            activeTab === 'certifications'
              ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          )}
        >
          <FileBadge className="w-4 h-4" />
          <span>Sertifikasi & Pelatihan</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 ml-1">
            {certificationsData.length}
          </span>
        </button>
      </div>

      {/* Tab Contents */}
      <AnimatePresence mode="wait">
        {activeTab === 'experience' && (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {workExperience.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary to-accent" />
                
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-poppins text-secondary">
                      {item.role}
                    </h3>
                    <p className="text-base font-semibold text-primary">
                      {item.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted font-medium">
                    <span className="inline-flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-full">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-full">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6 text-sm text-slate-600">
                  {item.description.map((desc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{desc}</span>
                    </li>
                  ))}
                </ul>

                {item.skills && (
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="default" className="bg-slate-100 text-slate-700 text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'education' && (
          <motion.div
            key="education"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {educationData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-border shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary to-accent" />
                
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-poppins text-secondary">
                      {item.role}
                    </h3>
                    <p className="text-base font-semibold text-primary">
                      {item.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted font-medium">
                    <span className="inline-flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-full">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-full">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {item.highlight && (
                  <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-xs shadow-xs">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>{item.highlight}</span>
                  </div>
                )}

                <ul className="space-y-2.5 mb-6 text-sm text-slate-600">
                  {item.description.map((desc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{desc}</span>
                    </li>
                  ))}
                </ul>

                {item.skills && (
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="default" className="bg-slate-100 text-slate-700 text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'achievements' && (
          <motion.div
            key="achievements"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {achievementsData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-border shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {item.category}
                    </span>
                    <span className="text-xs text-muted font-bold">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-poppins text-secondary mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-500 mb-3">
                    {item.role}
                  </p>

                  <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    <BrainCircuit className="w-4 h-4 text-emerald-600" />
                    <span>{item.highlight}</span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="default" className="bg-slate-100 text-slate-600 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'certifications' && (
          <motion.div
            key="certifications"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto"
          >
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-2xl p-5 border border-border shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                    <FileBadge className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-secondary leading-snug mb-1">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-primary font-medium">
                    {cert.issuer}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-muted">
                  <span className="font-medium">{cert.category}</span>
                  <span className="font-semibold text-slate-700">{cert.period}</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* CV Preview Modal */}
      <AnimatePresence>
        {isPreviewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-primary" />
                  <span className="font-bold font-poppins text-secondary text-sm sm:text-base">
                    Preview CV — Zahri Aksa Dautd, S.Kom.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button asChild size="sm">
                    <a href="/CV-Zahri-Aksa-Dautd.pdf" download="CV_Zahri_Aksa_Dautd.pdf">
                      <Download className="w-3.5 h-3.5 mr-1.5" />
                      <span>Download PDF</span>
                    </a>
                  </Button>
                  <button
                    onClick={() => setIsPreviewOpen(false)}
                    className="p-2 rounded-xl hover:bg-slate-200 text-slate-500 hover:text-secondary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-8 bg-slate-100">
                <div className="bg-white rounded-2xl shadow-md p-6 sm:p-10 max-w-2xl mx-auto space-y-6 text-slate-800">
                  <div className="text-center border-b-2 border-slate-900 pb-4">
                    <h2 className="text-2xl font-black text-slate-900 tracking-wide uppercase">
                      ZAHRI AKSA DAUTD
                    </h2>
                    <p className="text-xs text-slate-600 mt-1 font-medium">
                      Pagerungan Besar • zahriaksa@gmail.com • 082260900132
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                      Profil & Ringkasan
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed text-justify">
                      Lulusan <strong>S1 Teknik Informatika Universitas Widya Gama Malang dengan IPK 3.78 (Cumlaude)</strong>. Memiliki minat dan kompetensi kuat di bidang <strong>Business Intelligence, Analisis Data, dan Full Stack Web Development</strong>. Terbiasa bekerja secara mandiri maupun dalam tim melalui pengalaman sebagai Freelance Web Developer dan kepemimpinan organisasi kampus.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                      Pengalaman Kerja
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-900">
                          <span>Harvest Digital - Kota Malang</span>
                          <span>April 2026 - Juli 2026</span>
                        </div>
                        <p className="text-[11px] text-primary font-semibold italic">Web Development (Full Stack)</p>
                        <ul className="list-disc pl-4 text-[11px] text-slate-600 mt-1 space-y-0.5">
                          <li>Mengembangkan dan merancang website secara full-stack sesuai spesifikasi klien.</li>
                          <li>Pemeliharaan, debugging, dan pembaruan fitur untuk performa website optimal.</li>
                          <li>Memastikan website responsif, user-friendly, dan tepat waktu.</li>
                        </ul>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-900">
                          <span>Harvest Solution - Kota Malang</span>
                          <span>Juni 2025 - Juli 2025</span>
                        </div>
                        <p className="text-[11px] text-primary font-semibold italic">PKL Web Developer (Korean Grill Malang)</p>
                        <ul className="list-disc pl-4 text-[11px] text-slate-600 mt-1 space-y-0.5">
                          <li>Menganalisis kebutuhan & merancang sistem pemesanan website Korean Grill Malang.</li>
                          <li>Mengembangkan fitur, mengelola basis data, dan implementasi aplikasi web.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                      Pendidikan & Prestasi
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-900">
                        <span>S1 Teknik Informatika — Universitas Widya Gama Malang</span>
                        <span>2022 - 2026</span>
                      </div>
                      <p className="text-[11px] text-emerald-700 font-bold">IPK: 3.78 • Lulusan Dengan Pujian (Cumlaude)</p>
                      <p className="text-[11px] text-slate-700 mt-1">
                        <strong>Publikasi Ilmiah:</strong> DistilBERT-Based E-Commerce Sentiment Analysis (Lead Author, Akurasi 94.8% pada ~1 juta ulasan).
                      </p>
                    </div>
                  </div>

                  <div className="text-center pt-4">
                    <a
                      href="/CV-Zahri-Aksa-Dautd.pdf"
                      download="CV_Zahri_Aksa_Dautd.pdf"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-xs shadow-md hover:bg-primary/90 transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Dokumen Lengkap (PDF)</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
};
