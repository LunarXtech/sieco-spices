import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartHandshake, Users, Award, Leaf, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/companyData';

const PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Inclusion of Persons with Disabilities',
    body: 'SIECO proudly integrates persons with disabilities into our workforce with meaningful careers, vocational training, adapted infrastructure, and workplace dignity — honored by JICA ESPD 2025.',
  },
  {
    icon: Users,
    title: '50%+ Women Empowerment',
    body: 'Over half of our workforce consists of skilled women artisans, particularly from economically marginalized rural households, achieving financial independence and leadership.',
  },
  {
    icon: Leaf,
    title: 'Cooperative Organic Farming',
    body: 'We partner with certified organic smallholder farmers across Sri Lanka, sharing agronomy knowledge, in-house organic fertilizer, and fair trade value equally.',
  },
  {
    icon: Award,
    title: 'Skills & Export Compliance',
    body: 'Ongoing vocational training in food hygiene, GMP/HACCP quality protocols, and precision cinnamon peeling preserves Sri Lanka’s heritage for future generations.',
  },
];

export default function SocialImpactAndGallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const nextImg = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };
  const prevImg = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  return (
    <section id="impact" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9E622B] mb-3">
              <HeartHandshake className="w-4 h-4" />
              <span>People · Planet · Purpose</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1510] leading-[1.08]">
              True Success Is Measured by the{' '}
              <span className="text-gold-gradient italic font-medium">Lives We Uplift.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#EBF5EE] border border-[#2D5A3D]/20 p-5 shadow-sm">
              <div className="text-xs uppercase tracking-[0.2em] text-[#235336] font-semibold">
                JICA ESPD Member Company 2025
              </div>
              <p className="font-serif italic text-lg sm:text-xl text-[#1C1510] mt-1.5 leading-snug">
                “Be the finest model for other companies for creating a more inclusive Sri Lankan
                labour market.”
              </p>
              <div className="text-xs text-[#4A3D33] mt-2">
                Awarded 1st October 2025 · Japan International Cooperation Agency (JICA)
              </div>
            </div>
          </div>
        </div>

        {/* 4 Social Responsibility Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-[#FAF7F2] border border-[#9E622B]/15 p-6 flex flex-col gap-4 hover:border-[#9E622B]/40 hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-[#9E622B]/20 flex items-center justify-center text-[#9E622B] shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1510]">{p.title}</h3>
                  <p className="text-sm text-[#4A3D33] mt-2 leading-relaxed">{p.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Photo Gallery */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-serif text-3xl font-semibold text-[#1C1510]">
                Inside SIECO Estates & Facilities
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4C3E] mt-1">
                Click any photograph to explore our people, craft, and global milestones in detail.
              </p>
            </div>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#9E622B]">
              {GALLERY_ITEMS.length} Stories
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <motion.button
                key={item.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
                whileHover={{ y: -4 }}
                onClick={() => setLightboxIdx(idx)}
                className={`group relative rounded-2xl overflow-hidden border border-[#9E622B]/18 hover:border-[#9E622B]/50 text-left bg-[#FAF7F2] shadow-sm hover:shadow-xl transition-all ${
                  idx === 0 || idx === 4 ? 'sm:col-span-2 h-64 sm:h-72' : 'h-64 sm:h-72'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1510]/85 via-[#1C1510]/20 to-transparent opacity-90" />

                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 border border-[#9E622B]/25 flex items-center justify-center text-[#9E622B] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F3D59B]">
                    {item.category}
                  </span>
                  <div className="font-serif text-xl font-semibold text-white leading-tight mt-0.5">
                    {item.title}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] bg-[#1C1510]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white border border-[#9E622B]/25 flex items-center justify-center text-[#1C1510] hover:bg-[#9E622B] hover:text-white transition-colors shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={prevImg}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/95 border border-[#9E622B]/25 flex items-center justify-center text-[#1C1510] hover:bg-[#9E622B] hover:text-white transition-colors shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={nextImg}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/95 border border-[#9E622B]/25 flex items-center justify-center text-[#1C1510] hover:bg-[#9E622B] hover:text-white transition-colors shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-3xl overflow-hidden bg-white border border-[#9E622B]/25 shadow-2xl"
            >
              <div className="bg-[#FAF7F2] max-h-[68vh] flex items-center justify-center overflow-hidden">
                <img
                  src={GALLERY_ITEMS[lightboxIdx].src}
                  alt={GALLERY_ITEMS[lightboxIdx].title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E622B]">
                    {GALLERY_ITEMS[lightboxIdx].category}
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[#1C1510]">
                    {GALLERY_ITEMS[lightboxIdx].title}
                  </h4>
                  <p className="text-sm text-[#4A3D33] mt-1">
                    {GALLERY_ITEMS[lightboxIdx].caption}
                  </p>
                </div>
                <span className="text-xs font-mono font-semibold text-[#9E622B] shrink-0">
                  {lightboxIdx + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
