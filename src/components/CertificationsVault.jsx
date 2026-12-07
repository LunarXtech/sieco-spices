import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FileCheck2, X, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/companyData';

export default function CertificationsVault() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF7F2] border-t border-[#9E622B]/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9E622B]">
            <ShieldCheck className="w-4 h-4" />
            <span>Audited Global Standards</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1510]">
            Certifications &{' '}
            <span className="text-gold-gradient italic font-medium">Credentials.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4A3D33]">
            Inspect our official international food safety, geographical indication, organic, and
            inclusive employment certificates. Click any credential to view the official document.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.button
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedCert(cert)}
              className="group text-left rounded-3xl bg-white border border-[#9E622B]/15 p-6 hover:border-[#9E622B]/45 shadow-[0_10px_30px_rgba(28,21,16,0.05)] hover:shadow-[0_18px_45px_rgba(28,21,16,0.1)] transition-all flex flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF7F2] border border-[#9E622B]/12 p-2 flex items-center justify-center shrink-0">
                  <img
                    src={cert.badge}
                    alt={cert.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF4EA] border border-[#9E622B]/20 text-[10px] font-mono font-semibold text-[#8A4F1D]">
                  {cert.code}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1510] group-hover:text-[#9E622B] transition-colors">
                  {cert.title}
                </h3>
                <div className="text-xs font-medium text-[#9E622B] mt-1">{cert.issuer}</div>
                <p className="text-sm text-[#4A3D33] mt-3 leading-relaxed">{cert.summary}</p>
              </div>

              <div className="pt-4 border-t border-[#9E622B]/12 flex items-center justify-between text-xs font-semibold text-[#9E622B]">
                <span className="inline-flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4" />
                  View Official Certificate
                </span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate Inspector Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[80] bg-[#1C1510]/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-white border border-[#9E622B]/25 shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="p-5 border-b border-[#9E622B]/15 bg-[#FAF7F2] flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-[#9E622B]">
                    {selectedCert.code}
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[#1C1510]">
                    {selectedCert.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-9 h-9 rounded-full bg-white border border-[#9E622B]/25 flex items-center justify-center text-[#1C1510] hover:bg-[#9E622B] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto bg-white flex items-center justify-center">
                <img
                  src={selectedCert.certificateImage}
                  alt={selectedCert.title}
                  className="max-h-[65vh] w-auto object-contain rounded-xl shadow-md border border-[#9E622B]/12"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
