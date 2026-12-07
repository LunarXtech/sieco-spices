import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Globe } from 'lucide-react';

export default function InquiryModal({ isOpen, initialProduct, onClose }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setInterest(initialProduct || 'Pure Ceylon Cinnamon Quills (ALBA / C5 Special)');
    }
  }, [isOpen, initialProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#1C1510]/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl bg-white border border-[#9E622B]/25 shadow-2xl overflow-hidden"
          >
            <div className="p-6 sm:p-8 border-b border-[#9E622B]/15 bg-[#FAF7F2] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center text-white shadow-sm">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1510]">
                    Global Export Inquiry
                  </h3>
                  <p className="text-xs font-medium text-[#9E622B]">
                    Direct from SIECO Agriculture Development (Pvt) Ltd · Sri Lanka
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close inquiry modal"
                className="w-9 h-9 rounded-full bg-white border border-[#9E622B]/25 flex items-center justify-center text-[#1C1510] hover:bg-[#9E622B] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#EBF5EE] border border-[#2D5A3D]/25 flex items-center justify-center text-[#235336] mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-3xl font-semibold text-[#1C1510]">
                    Export Request Received
                  </h4>
                  <p className="text-sm text-[#4A3D33] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#1C1510]">{name || 'Partner'}</strong>. Our
                    Sri Lanka export desk has logged your inquiry for{' '}
                    <span className="text-[#9E622B] font-semibold">{interest}</span> and will respond
                    with specifications, PGI documentation, and FOB/CIF pricing.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-4 px-7 py-3 rounded-full bg-gold-gradient text-white font-semibold text-sm shadow-md"
                  >
                    Return to Website
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4C3E] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Elena Rossi"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9E622B]/20 text-sm text-[#1C1510] focus:outline-none focus:border-[#9E622B] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4C3E] mb-1.5">
                        Company / Brand
                      </label>
                      <input
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Alpine Organics GmbH"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9E622B]/20 text-sm text-[#1C1510] focus:outline-none focus:border-[#9E622B] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4C3E] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9E622B]/20 text-sm text-[#1C1510] focus:outline-none focus:border-[#9E622B] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4C3E] mb-1.5">
                        Destination Country *
                      </label>
                      <input
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g. Germany, Italy, USA"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9E622B]/20 text-sm text-[#1C1510] focus:outline-none focus:border-[#9E622B] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4C3E] mb-1.5">
                      Product / Specification of Interest
                    </label>
                    <input
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF4EA] border border-[#9E622B]/25 text-sm font-medium text-[#8A4F1D] focus:outline-none focus:border-[#9E622B] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4C3E] mb-1.5">
                      Order Volume / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Let us know your desired grades (ALBA, C5, H1, Black Pepper), pack sizes (50g–5Kg or bulk), or sample needs..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#9E622B]/20 text-sm text-[#1C1510] focus:outline-none focus:border-[#9E622B] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gold-gradient text-white font-semibold text-sm hover:brightness-105 transition-all shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Export & Sample Request</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
