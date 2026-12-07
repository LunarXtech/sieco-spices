import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Heritage', href: '#heritage' },
  { label: 'Products', href: '#products' },
  { label: 'Ceylon vs Cassia', href: '#science' },
  { label: 'Market & Vision', href: '#market' },
  { label: 'Social Impact', href: '#impact' },
  { label: 'Certifications', href: '#certifications' },
];

export default function Navbar({ onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top golden scroll progress thread */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#9E622B] via-[#C8923E] to-[#8A4F1D] origin-left z-[60]"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-white/90 backdrop-blur-xl border-b border-[#9E622B]/15 shadow-[0_8px_30px_rgba(28,21,16,0.06)]'
            : 'py-5 bg-white/70 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#9E622B]/20 p-1.5 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <img
                src="images/pdf/p01_i01_357x718.png"
                alt="SIECO Group Logo"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#1C1510]">
                SIECO <span className="text-[#9E622B]">Agriculture</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-[#7A5B3E]">
                PV18687 · Ceylon Since 1998
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#4A3D33] hover:text-[#9E622B] transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#9E622B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenInquiry()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-white font-semibold text-sm shadow-md shadow-[#9E622B]/20 hover:brightness-105 active:scale-95 transition-all"
            >
              <Globe className="w-4 h-4" />
              <span>Export Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-xl bg-[#FAF7F2] border border-[#9E622B]/20 text-[#1C1510]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-x-4 top-20 z-50 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#9E622B]/20 p-6 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#1C1510] hover:text-[#9E622B] py-1.5 border-b border-[#9E622B]/10"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold-gradient text-white font-semibold text-sm"
              >
                <Globe className="w-4 h-4" />
                Request Export Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
