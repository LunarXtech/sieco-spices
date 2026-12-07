import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Factory, Droplets, ArrowUpRight } from 'lucide-react';
import { MARKET_GROWTH_DATA } from '../data/companyData';

export default function MarketAndExpansion({ onOpenInquiry }) {
  const [hoveredYear, setHoveredYear] = useState('2031');
  const activePoint =
    MARKET_GROWTH_DATA.find((d) => d.year === hoveredYear) ||
    MARKET_GROWTH_DATA[MARKET_GROWTH_DATA.length - 1];

  return (
    <section
      id="market"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF7F2] border-t border-[#9E622B]/12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9E622B] mb-3">
              <TrendingUp className="w-4 h-4" />
              <span>Global Market Intelligence & Expansion</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1510]">
              Scaling Pure Ceylon for a{' '}
              <span className="text-gold-gradient italic font-medium">$18.8B Future.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A3D33] max-w-md leading-relaxed">
            With natural flavoring demand surging globally, Ceylon commands 43% of the global
            cinnamon market by product and grows at an impressive 12.4% CAGR through 2031.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Interactive Animated Market Chart */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#9E622B]/18 shadow-[0_16px_45px_rgba(28,21,16,0.06)] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E622B]">
                  Global Cinnamon Market (2020 – 2031)
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1510] mt-1">
                  ${activePoint.value.toFixed(1)} Billion{' '}
                  <span className="text-lg font-sans font-normal text-[#9E622B]">
                    in {activePoint.year}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="px-3.5 py-2 rounded-xl bg-[#FAF4EA] border border-[#9E622B]/20 text-center">
                  <div className="text-lg font-bold text-[#9E622B]">12.4%</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#6A5A4D]">CAGR</div>
                </div>
                <div className="px-3.5 py-2 rounded-xl bg-[#EBF5EE] border border-[#2D5A3D]/20 text-center">
                  <div className="text-lg font-bold text-[#235336]">43%</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2D5A3D]">
                    Ceylon Share
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Bar Chart */}
            <div className="h-64 flex items-end justify-between gap-1.5 sm:gap-3 pt-6 pb-2 border-b border-[#9E622B]/15">
              {MARKET_GROWTH_DATA.map((d, idx) => {
                const heightPct = (d.value / 19.5) * 100;
                const isSelected = d.year === hoveredYear;
                return (
                  <button
                    key={d.year}
                    onMouseEnter={() => setHoveredYear(d.year)}
                    onFocus={() => setHoveredYear(d.year)}
                    onClick={() => setHoveredYear(d.year)}
                    className="flex-1 h-full flex flex-col justify-end items-center group focus:outline-none"
                  >
                    <span
                      className={`text-[10px] font-semibold mb-1.5 transition-opacity ${
                        isSelected ? 'opacity-100 text-[#9E622B]' : 'opacity-0 group-hover:opacity-80 text-[#6A5A4D]'
                      }`}
                    >
                      ${d.value}B
                    </span>
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${heightPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, delay: idx * 0.04, ease: 'easeOut' }}
                      className={`w-full max-w-[34px] rounded-t-lg transition-all duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-t from-[#8A4F1D] via-[#B87A2E] to-[#DDA853] shadow-[0_6px_18px_rgba(158,98,43,0.3)]'
                          : 'bg-gradient-to-t from-[#E5D5BF] to-[#C8A274] group-hover:to-[#9E622B]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between gap-1.5 sm:gap-3 pt-2.5 text-[10px] sm:text-xs text-[#6A5A4D]">
              {MARKET_GROWTH_DATA.map((d) => (
                <span
                  key={d.year}
                  className={`flex-1 text-center ${
                    d.year === hoveredYear ? 'text-[#9E622B] font-semibold' : ''
                  }`}
                >
                  {d.year.slice(2)}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[#9E622B]/12 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6A5A4D]">
              <span>2023 Global Volume: <strong className="text-[#1C1510]">230,854.2 Tonnes</strong> (+9.5%)</span>
              <span>Source: KBV Research · Hover or tap any year</span>
            </div>
          </div>

          {/* Proposed Distillation Plant Expansion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#9E622B]/18 bg-white flex flex-col justify-between shadow-[0_16px_45px_rgba(28,21,16,0.06)]"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src="images/pdf/p20_i03_1332x683.jpeg"
                alt="Proposed Cinnamon Leaf Oil and Bark Oil Distillation Plant"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/92 border border-[#9E622B]/25 text-[10px] font-semibold uppercase tracking-widest text-[#9E622B] shadow-sm">
                <Droplets className="w-3 h-3" />
                Proposed Expansion
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#1C1510]">
                  Cinnamon Leaf & Bark Oil Distillation Plant
                </h3>
                <p className="text-sm text-[#4A3D33] mt-2.5 leading-relaxed">
                  Expanding into cutting-edge solvent extraction and steam distillation to capture
                  pure botanical essential oils for global perfumery, wellness, and culinary
                  markets — maximizing zero-waste value from every cinnamon harvest.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#FAF7F2] border border-[#9E622B]/15 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6A5A4D]">
                    Infrastructure
                  </div>
                  <div className="font-serif text-2xl font-semibold text-[#9E622B] mt-0.5">
                    $13,500
                  </div>
                </div>
                <div className="rounded-2xl bg-[#FAF7F2] border border-[#9E622B]/15 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6A5A4D]">
                    Machinery
                  </div>
                  <div className="font-serif text-2xl font-semibold text-[#9E622B] mt-0.5">
                    $30,000
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  onOpenInquiry('Partnership / Investment Inquiry: Cinnamon Oil Distillation Plant')
                }
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl border border-[#9E622B]/35 bg-[#FAF4EA] text-[#8A4F1D] font-semibold text-sm hover:bg-gold-gradient hover:text-white hover:border-transparent transition-all"
              >
                <Factory className="w-4 h-4" />
                <span>Inquire About Strategic Partnership</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
