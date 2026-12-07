import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { CheckCircle2, Sprout, ArrowRight } from 'lucide-react';
import { IMPACT_STATS, PROCESS_STAGES } from '../data/companyData';

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function HeritagePipeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = PROCESS_STAGES[activeIdx];

  return (
    <section id="heritage" className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-white">
      {/* Subtle warm sunlit radial */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[#E6BC73]/15 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Impact Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-24">
          {IMPACT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="rounded-2xl bg-[#FAF7F2] border border-[#9E622B]/15 p-5 sm:p-6 hover:border-[#9E622B]/40 hover:shadow-md transition-all"
            >
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-gold-gradient">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-semibold text-[#1C1510] mt-1.5">{stat.label}</div>
              <div className="text-xs text-[#6A5A4D] mt-1">{stat.detail}</div>
            </motion.div>
          ))}
        </div>

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9E622B] mb-3">
              <Sprout className="w-4 h-4" />
              <span>Vertically Integrated · Soil to Global Table</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1510] leading-[1.08]">
              Every Step Carried Out{' '}
              <span className="text-gold-gradient italic font-medium">In-House.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A3D33] max-w-md leading-relaxed">
            From our own organic fertilizer and 70+ acres in Kalutara to GMP & HACCP processing
            and EU PGI export, we guarantee purity, authenticity, and full traceability.
          </p>
        </div>

        {/* Interactive 5-Stage Pipeline */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Step Selector */}
          <div className="lg:col-span-5 space-y-3">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                    isActive
                      ? 'bg-[#FAF4EA] border-[#9E622B]/50 shadow-[0_12px_32px_rgba(158,98,43,0.1)]'
                      : 'bg-white border-[#9E622B]/12 hover:border-[#9E622B]/35 hover:bg-[#FAF7F2]/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStepBar"
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-gold-gradient"
                    />
                  )}
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-serif text-2xl font-semibold leading-none mt-0.5 ${
                        isActive ? 'text-[#9E622B]' : 'text-[#9E622B]/40'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div className="flex-1">
                      <div
                        className={`font-serif text-xl font-semibold ${
                          isActive ? 'text-[#1C1510]' : 'text-[#4A3D33]'
                        }`}
                      >
                        {stage.title}
                      </div>
                      <div className="text-xs text-[#8A5A2B] mt-0.5">{stage.subtitle}</div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 mt-1 transition-transform ${
                        isActive ? 'text-[#9E622B] translate-x-1' : 'text-[#1C1510]/25'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Animated Stage Showcase */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="rounded-3xl overflow-hidden border border-[#9E622B]/18 bg-white shadow-[0_20px_50px_rgba(28,21,16,0.08)]"
              >
                <div className="relative h-[300px] sm:h-[380px] overflow-hidden">
                  <motion.img
                    key={activeStage.image}
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    src={activeStage.image}
                    alt={activeStage.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#9E622B]/25 text-xs font-semibold tracking-widest text-[#9E622B] shadow-sm">
                    STAGE {activeStage.step} / 05
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1510]">
                      {activeStage.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A3D33] leading-relaxed mt-3">
                      {activeStage.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {activeStage.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF4EA] border border-[#9E622B]/20 text-xs font-medium text-[#7A491C]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A3D]" />
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
