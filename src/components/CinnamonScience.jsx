import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, FlaskConical } from 'lucide-react';
import { CEYLON_VS_CASSIA } from '../data/companyData';

export default function CinnamonScience() {
  const [focusMode, setFocusMode] = useState('both'); // 'both' | 'ceylon' | 'cassia'

  return (
    <section id="science" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9E622B]">
            <FlaskConical className="w-4 h-4" />
            <span>Know Your Cinnamon · Botanical Truth</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1510]">
            Why True <span className="text-gold-gradient italic font-medium">Ceylon</span> Matters
          </h2>
          <p className="text-sm sm:text-base text-[#4A3D33] leading-relaxed">
            True Ceylon Cinnamon (<em>Cinnamomum zeylanicum</em>) is indigenous to Sri Lanka and
            naturally contains up to <strong className="text-[#9E622B]">1,250× less coumarin</strong>{' '}
            than common Cassia cinnamon — delivering delicate sweetness without liver or blood-thinning risks.
          </p>
        </div>

        {/* Visual Side-by-Side & Coumarin Meter */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Authentic PDF Comparison Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#9E622B]/18 bg-white flex flex-col justify-between shadow-[0_16px_45px_rgba(28,21,16,0.06)]"
          >
            <div className="p-4 sm:p-6 bg-[#FAF7F2] border-b border-[#9E622B]/15 flex items-center justify-between">
              <span className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1510]">
                Visual Quill Anatomy
              </span>
              <span className="text-xs font-semibold text-[#9E622B]">Multi-Layer vs. Single Bark</span>
            </div>
            <div className="p-4 sm:p-6 flex-1 flex items-center justify-center bg-white">
              <img
                src="images/pdf/p13_i03_985x337.jpeg"
                alt="Ceylon Cinnamon vs Cassia Cinnamon visual comparison"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 text-center text-xs sm:text-sm font-semibold bg-[#FAF7F2] border-t border-[#9E622B]/15">
              <div className="py-3 text-[#2D5A3D] border-r border-[#9E622B]/15">
                CEYLON · Delicate Cigar-Like Layers
              </div>
              <div className="py-3 text-[#6A5A4D]">
                CASSIA · Thick Single Hollow Roll
              </div>
            </div>
          </motion.div>

          {/* Animated Coumarin Safety Meter */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl bg-[#FAF7F2] border border-[#9E622B]/18 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_16px_45px_rgba(28,21,16,0.05)]"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E622B]">
                Coumarin Concentration
              </span>
              <h3 className="font-serif text-3xl font-semibold text-[#1C1510] mt-1">
                Health & Purity Index
              </h3>
              <p className="text-xs sm:text-sm text-[#4A3D33] mt-2 leading-relaxed">
                Coumarin is a natural plant compound that acts as a blood thinner and can stress the
                liver in high doses. True Ceylon Cinnamon is safe for everyday culinary and wellness use.
              </p>
            </div>

            <div className="space-y-6">
              {/* Ceylon Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#235336]">
                    <ShieldCheck className="w-4 h-4" />
                    SIECO Ceylon Cinnamon
                  </span>
                  <span className="font-mono font-bold text-[#235336]">0.004%</span>
                </div>
                <div className="h-3.5 rounded-full bg-white border border-[#235336]/25 overflow-hidden p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '4%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#2D5A3D] to-[#4CA66D]"
                  />
                </div>
                <div className="text-[11px] text-[#5C4C3E]">
                  Trace level — ultra-safe for daily teas, bakeries & supplements
                </div>
              </div>

              {/* Cassia Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#B43C24]">
                    <ShieldAlert className="w-4 h-4" />
                    Standard Cassia Cinnamon
                  </span>
                  <span className="font-mono font-bold text-[#B43C24]">Up to 5.0%</span>
                </div>
                <div className="h-3.5 rounded-full bg-white border border-[#B43C24]/25 overflow-hidden p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '96%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#C84B31] to-[#E57358]"
                  />
                </div>
                <div className="text-[11px] text-[#5C4C3E]">
                  High coumarin — caution advised with liver conditions or blood thinners
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#EBF5EE] border border-[#2D5A3D]/20 p-4 text-xs text-[#234730] leading-relaxed">
              <strong className="font-semibold">Tip:</strong> Generic powdered cinnamon often omits
              its botanical origin. Authentic Sri Lankan Ceylon Cinnamon is always explicitly labeled.
            </div>
          </motion.div>
        </div>

        {/* Interactive Comparison Table */}
        <div className="rounded-3xl bg-white border border-[#9E622B]/18 shadow-[0_14px_40px_rgba(28,21,16,0.05)] overflow-hidden">
          <div className="p-4 sm:p-6 bg-[#FAF7F2] border-b border-[#9E622B]/15 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1510]">
              How to Identify Ceylon vs. Cassia
            </h3>
            <div className="flex items-center gap-2 text-xs">
              {[
                { id: 'both', label: 'Compare Both' },
                { id: 'ceylon', label: 'Highlight Ceylon' },
                { id: 'cassia', label: 'Highlight Cassia' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setFocusMode(m.id)}
                  className={`px-3.5 py-1.5 rounded-full border transition-all ${
                    focusMode === m.id
                      ? 'bg-gold-gradient text-white border-transparent font-semibold'
                      : 'bg-white border-[#9E622B]/25 text-[#4A3D33] hover:border-[#9E622B]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#9E622B]/12">
            {CEYLON_VS_CASSIA.map((row, idx) => (
              <motion.div
                key={row.trait}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`grid grid-cols-1 md:grid-cols-12 items-center px-5 sm:px-7 py-4 gap-2 md:gap-4 transition-colors ${
                  row.highlight ? 'bg-[#FAF4EA]' : 'hover:bg-[#FAF7F2]/70'
                }`}
              >
                <div
                  className={`md:col-span-5 text-sm sm:text-base transition-opacity ${
                    focusMode === 'cassia' ? 'opacity-30' : 'opacity-100'
                  } ${row.highlight ? 'text-[#235336] font-semibold' : 'text-[#8A4F1D] font-semibold'}`}
                >
                  <span className="md:hidden text-[10px] uppercase tracking-widest text-[#9E622B] block">
                    Ceylon Cinnamon
                  </span>
                  {row.ceylon}
                </div>
                <div className="md:col-span-2 md:text-center text-xs uppercase tracking-[0.2em] text-[#7A6A5C] font-semibold">
                  {row.trait}
                </div>
                <div
                  className={`md:col-span-5 md:text-right text-sm sm:text-base transition-opacity ${
                    focusMode === 'ceylon' ? 'opacity-30' : 'opacity-100'
                  } ${row.highlight ? 'text-[#B43C24] font-semibold' : 'text-[#5C4C3E]'}`}
                >
                  <span className="md:hidden text-[10px] uppercase tracking-widest text-[#7A6A5C] block">
                    Cassia Cinnamon
                  </span>
                  {row.cassia}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
