import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Package, ArrowUpRight, X, Check, Layers } from 'lucide-react';
import { PRODUCTS, CINNAMON_GRADES } from '../data/companyData';

const CATEGORIES = ['All', 'Ceylon Cinnamon', 'Black Pepper', 'Oils & Extracts', 'Botanical Wellness'];

export default function ProductShowcase({ onOpenInquiry }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeGradeIdx, setActiveGradeIdx] = useState(0);
  const [modalProduct, setModalProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('250g');
  const [selectedGrade, setSelectedGrade] = useState('');

  const filtered =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const openProductModal = (product) => {
    setModalProduct(product);
    setSelectedSize(product.sizes[2] || product.sizes[0]);
    setSelectedGrade(product.grades[0]);
  };

  const activeGrade = CINNAMON_GRADES[activeGradeIdx];

  return (
    <section id="products" className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF7F2] border-t border-[#9E622B]/12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9E622B] mb-3">
              <Sparkles className="w-4 h-4" />
              <span>SpizOrganiC & Bulk Export Collection</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1510]">
              Pure Ceylon{' '}
              <span className="text-gold-gradient italic font-medium">Harvests.</span>
            </h2>
          </div>

          {/* Animated Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#4A3D33] hover:text-[#9E622B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="categoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gold-gradient shadow-md"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                onClick={() => openProductModal(product)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#9E622B]/15 hover:border-[#9E622B]/45 shadow-[0_12px_36px_rgba(28,21,16,0.06)] hover:shadow-[0_20px_50px_rgba(28,21,16,0.11)] transition-all flex flex-col"
              >
                <div className="relative h-64 overflow-hidden bg-[#F5EFE6]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/92 backdrop-blur-md border border-[#9E622B]/20 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E622B] shadow-sm">
                    {product.badge}
                  </span>
                  <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/95 border border-[#9E622B]/25 flex items-center justify-center text-[#9E622B] group-hover:bg-[#9E622B] group-hover:text-white transition-colors shadow-md">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E622B]">
                      {product.brand}
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1C1510] mt-1 group-hover:text-[#9E622B] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#4A3D33] mt-2 leading-relaxed">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#9E622B]/12 flex items-center justify-between text-xs text-[#6A5A4D]">
                    <span className="inline-flex items-center gap-1.5">
                      <Package className="w-3.5 h-3.5 text-[#9E622B]" />
                      {product.sizes[0]} – {product.sizes[product.sizes.length - 1]}
                    </span>
                    <span className="text-[#9E622B] font-semibold group-hover:underline">
                      Configure & Inquire
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Ceylon Cinnamon Grade Explorer */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="mt-20 rounded-3xl bg-white border border-[#9E622B]/18 shadow-[0_18px_50px_rgba(28,21,16,0.06)] p-6 sm:p-10 overflow-hidden"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9E622B] mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Interactive Grading Guide</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1510]">
                  Ceylon Cinnamon Quill Grades
                </h3>
                <p className="text-sm text-[#4A3D33] mt-2">
                  Select any export grade below to inspect quill diameter, aroma profile, and ideal
                  commercial application.
                </p>
              </div>

              {/* Grade Buttons */}
              <div className="flex flex-wrap gap-2">
                {CINNAMON_GRADES.map((g, idx) => {
                  const isSelected = idx === activeGradeIdx;
                  return (
                    <button
                      key={g.code}
                      onClick={() => setActiveGradeIdx(idx)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                        isSelected
                          ? 'bg-gold-gradient text-white border-transparent shadow-md'
                          : 'bg-[#FAF7F2] text-[#4A3D33] border-[#9E622B]/20 hover:border-[#9E622B]/50'
                      }`}
                    >
                      {g.code}
                    </button>
                  );
                })}
              </div>

              {/* Grade Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGrade.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl bg-[#FAF7F2] border border-[#9E622B]/15 p-5 space-y-4"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="font-serif text-2xl font-semibold text-[#1C1510]">
                      {activeGrade.name}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#9E622B]/12 text-[#8A4F1D] text-xs font-semibold">
                      {activeGrade.tier}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-white p-3 border border-[#9E622B]/12">
                      <div className="text-[#6A5A4D]">Quill Diameter</div>
                      <div className="text-[#9E622B] font-semibold text-sm mt-0.5">
                        {activeGrade.diameter}
                      </div>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-[#9E622B]/12">
                      <div className="text-[#6A5A4D]">Avg. Count</div>
                      <div className="text-[#9E622B] font-semibold text-sm mt-0.5">
                        {activeGrade.quillsPerKg}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#4A3D33] leading-relaxed">{activeGrade.profile}</p>
                  <div className="text-xs text-[#6A5A4D]">
                    <strong className="text-[#1C1510]">Best For:</strong> {activeGrade.bestFor}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Visual Comparison Image from PDF */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#9E622B]/20 shadow-lg">
                <img
                  src="images/pdf/p04_i03_1002x652.jpeg"
                  alt="Ceylon Alba vs H1 Cinnamon Quills"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1510]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-medium">Authentic Multi-Layer Ceylon Quills</span>
                  <span className="px-2.5 py-1 rounded-full bg-white/90 text-[#9E622B] font-semibold">
                    50g – 5Kg Export Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Product Detail Quick-View Modal */}
      <AnimatePresence>
        {modalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProduct(null)}
            className="fixed inset-0 z-[70] bg-[#1C1510]/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-white border border-[#9E622B]/25 shadow-2xl grid md:grid-cols-12 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setModalProduct(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 border border-[#9E622B]/25 flex items-center justify-center text-[#1C1510] hover:bg-[#9E622B] hover:text-white transition-colors shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-5 relative min-h-[260px] bg-[#FAF7F2]">
                <img
                  src={modalProduct.image}
                  alt={modalProduct.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/92 border border-[#9E622B]/20 text-[10px] font-semibold uppercase tracking-widest text-[#9E622B]">
                  {modalProduct.origin}
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E622B]">
                    {modalProduct.brand} · {modalProduct.badge}
                  </span>
                  <h3 className="font-serif text-3xl font-semibold text-[#1C1510] mt-1">
                    {modalProduct.name}
                  </h3>
                  <p className="text-sm text-[#4A3D33] mt-2.5 leading-relaxed">
                    {modalProduct.description}
                  </p>
                </div>

                {/* Grade Selector */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6A5A4D] mb-2">
                    Select Grade / Variant
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {modalProduct.grades.map((g) => (
                      <button
                        key={g}
                        onClick={() => setSelectedGrade(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selectedGrade === g
                            ? 'bg-gold-gradient text-white border-transparent'
                            : 'bg-[#FAF7F2] text-[#4A3D33] border-[#9E622B]/20 hover:border-[#9E622B]'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pack Size Selector */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6A5A4D] mb-2">
                    Select Package Size
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {modalProduct.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all inline-flex items-center gap-1 ${
                          selectedSize === s
                            ? 'bg-[#FAF4EA] text-[#9E622B] border-[#9E622B]'
                            : 'bg-white text-[#4A3D33] border-[#9E622B]/20 hover:border-[#9E622B]/50'
                        }`}
                      >
                        {selectedSize === s && <Check className="w-3 h-3" />}
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    const summary = `${modalProduct.name} (${selectedGrade}, ${selectedSize})`;
                    setModalProduct(null);
                    onOpenInquiry(summary);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gold-gradient text-white font-semibold text-sm hover:brightness-105 transition-all shadow-md"
                >
                  Request Export Quote for {selectedSize} · {selectedGrade}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
