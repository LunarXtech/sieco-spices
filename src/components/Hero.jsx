import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, Award, ChevronDown } from 'lucide-react';

const AMBIENT_PARTICLES = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  left: `${(i * 7 + 5) % 92}%`,
  top: `${(i * 11 + 10) % 82}%`,
  size: 4 + (i % 4) * 2,
  duration: 6 + (i % 5) * 2,
  delay: (i % 4) * 0.8,
}));

const MARQUEE_ITEMS = [
  'EU PGI CERTIFIED · EDB/PGI/026',
  'GMP CERTIFIED FACILITY',
  'HACCP FOOD SAFETY SLS 1266',
  'EU ORGANIC STANDARD',
  'SL-GAP CERTIFIED ESTATES',
  'JICA ESPD INCLUSIVE EMPLOYER 2025',
  '70+ ACRES IN SRI LANKA',
  'VERTICALLY INTEGRATED SINCE 2004',
];

export default function Hero({ onOpenInquiry }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const opacityOut = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-0 bg-white"
    >
      {/* Subtle Sunlit Parallax Background Texture */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="images/pdf/p02_i01_1200x800.jpeg"
          alt="Pure Ceylon Spices Flatlay"
          className="w-full h-full object-cover object-center opacity-[0.11]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/75 to-[#FAF4EA]/60" />
      </motion.div>

      {/* Ambient Floating Warm Spice Dust */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {AMBIENT_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{
              y: [0, -26, 0],
              x: [0, 10, -8, 0],
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#C8923E]/70 blur-[1px]"
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        style={{ y: textY, opacity: opacityOut }}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full my-auto py-10 lg:py-16"
      >
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FAF4EA] border border-[#9E622B]/25 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E622B] shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B87A2E]" />
              <span>Sri Lanka’s First-Batch EU PGI Certified Exporter</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.03] tracking-tight text-[#1C1510]"
            >
              From Sri Lanka’s Soil to{' '}
              <span className="text-gold-gradient italic font-medium">
                Global Tables.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="text-base sm:text-lg text-[#4A3D33] max-w-2xl leading-relaxed"
            >
              <strong className="text-[#1C1510] font-semibold">
                SIECO Agriculture Development (Private) Limited
              </strong>{' '}
              — home of <span className="text-[#9E622B] font-semibold">SpizOrganiC</span> — is a
              vertically integrated grower, processor, and exporter of pure{' '}
              <strong className="text-[#1C1510] font-semibold">Ceylon Cinnamon</strong> and{' '}
              <strong className="text-[#1C1510] font-semibold">EU Organic Black Pepper</strong> across
              70+ acres of our own fertile estates since 2004.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold-gradient text-white font-semibold text-sm sm:text-base shadow-[0_12px_30px_rgba(158,98,43,0.28)] hover:brightness-105 transition-all"
              >
                <span>Explore Pure Spices</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-[#9E622B]/35 text-[#1C1510] font-semibold text-sm sm:text-base hover:bg-[#FAF4EA] hover:border-[#9E622B] transition-all shadow-sm"
              >
                <span>Request Export Samples</span>
              </button>
            </motion.div>

            {/* Trust Micro-strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="flex flex-wrap items-center gap-5 pt-4 text-xs font-medium text-[#5C4C3E]"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2D5A3D]" />
                <span>GMP & HACCP Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#9E622B]" />
                <span>JICA ESPD Inclusive Leader 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="images/pdf/p01_i02_500x500.png"
                  alt="PGI"
                  className="w-5 h-5 object-contain"
                />
                <span>PGI Reg: EDB/PGI/026</span>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Floating Showcase */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-md mx-auto">
              {/* Soft sunlit aura */}
              <div className="absolute -inset-6 rounded-full bg-[#E6BC73]/25 blur-3xl pointer-events-none" />

              {/* Main Featured Card: Cinnamon Bark Oil */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.2 }}
                whileHover={{ y: -6, rotate: -0.5 }}
                className="relative rounded-3xl overflow-hidden border border-[#9E622B]/20 shadow-[0_25px_60px_rgba(28,21,16,0.14)] bg-white"
              >
                <img
                  src="images/uploaded/cinnamon-bark-oil-bottle.jpg"
                  alt="SIECO Ceylon's Finest Cinnamon Bark Oil"
                  className="w-full h-[360px] sm:h-[410px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1510]/85 via-[#1C1510]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/90 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9E622B] mb-1.5">
                      Signature Reserve
                    </span>
                    <h3 className="font-serif text-2xl text-white font-semibold">
                      Ceylon Cinnamon Bark Oil
                    </h3>
                    <p className="text-xs text-white/85">
                      Pure Cinnamomum verum · Sri Lanka
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white/80 shrink-0 shadow-lg">
                    <img
                      src="images/pdf/p01_i05_553x536.jpeg"
                      alt="SpizOrganiC Brand"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Floating Secondary Card: EU Organic Black Pepper */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.45 },
                  x: { duration: 0.8, delay: 0.45 },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                }}
                className="hidden sm:flex items-center gap-3 p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#9E622B]/20 shadow-[0_18px_45px_rgba(28,21,16,0.12)] absolute -bottom-7 -left-8 max-w-[265px]"
              >
                <img
                  src="images/uploaded/eu-organic-black-pepper-pouches.jpg"
                  alt="EU Organic Black Pepper"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#9E622B]/15"
                />
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-[#2D5A3D]">
                    EU Organic Certified
                  </div>
                  <div className="font-serif text-base font-semibold text-[#1C1510] leading-tight">
                    Ceylon Black Pepper
                  </div>
                  <div className="text-[11px] text-[#6A5A4D]">50g – 5Kg Export Packs</div>
                </div>
              </motion.div>

              {/* Floating PGI Badge Top Right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="absolute -top-5 -right-4 sm:-right-6 w-20 h-20 rounded-full bg-white border border-[#9E622B]/25 p-2 shadow-xl flex items-center justify-center"
              >
                <img
                  src="images/pdf/p01_i02_500x500.png"
                  alt="Protected Geographical Indication"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator + Marquee Strip */}
      <div className="relative z-10 mt-10">
        <div className="flex justify-center pb-5">
          <motion.a
            href="#heritage"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-[0.25em] text-[#9E622B] hover:text-[#1C1510]"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="border-y border-[#9E622B]/15 bg-[#FAF6F0] py-3.5 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={idx} className="flex items-center gap-10">
                <span className="text-xs font-semibold tracking-[0.26em] text-[#8A4F1D]">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8923E]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
