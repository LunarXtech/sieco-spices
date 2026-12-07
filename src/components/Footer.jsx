import React from 'react';
import { MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="relative bg-white border-t border-[#9E622B]/15 pt-20 pb-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#FAF4EA] via-[#F4E9D8] to-[#FAF4EA] border border-[#9E622B]/25 p-8 sm:p-12 mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9E622B]">
              Direct From Our Sri Lankan Estates
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1510] mt-2">
              Ready to Source Pure, Traceable Ceylon Spices?
            </h2>
          </div>
          <button
            onClick={() => onOpenInquiry()}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gold-gradient text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#9E622B]/20 hover:brightness-105 transition-all shrink-0"
          >
            <span>Request Export Catalog & Samples</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Columns */}
        <div className="grid md:grid-cols-12 gap-10 pb-14 border-b border-[#9E622B]/15">
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF7F2] border border-[#9E622B]/20 p-2 flex items-center justify-center shadow-sm">
                <img
                  src="images/pdf/p01_i01_357x718.png"
                  alt="SIECO Group"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#9E622B]/25 shadow-sm">
                <img
                  src="images/pdf/p01_i05_553x536.jpeg"
                  alt="SpizOrganiC"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1510]">
                {COMPANY_INFO.name}
              </h3>
              <p className="text-xs font-semibold text-[#9E622B] mt-1">
                Registration No: {COMPANY_INFO.regNo} · EU PGI Reg: {COMPANY_INFO.pgiRegNo}
              </p>
            </div>
            <p className="text-sm text-[#4A3D33] leading-relaxed max-w-md">
              Vertically integrated grower, processor, and exporter of pure Ceylon Cinnamon, EU
              Organic Black Pepper, and botanical extracts — uplifting Sri Lankan communities since
              2004.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs uppercase tracking-[0.22em] text-[#9E622B] font-semibold">
              Explore
            </div>
            <ul className="space-y-2.5 text-sm text-[#4A3D33]">
              <li><a href="#heritage" className="hover:text-[#9E622B] transition-colors">Our Heritage & Estates</a></li>
              <li><a href="#products" className="hover:text-[#9E622B] transition-colors">SpizOrganiC Products</a></li>
              <li><a href="#science" className="hover:text-[#9E622B] transition-colors">Ceylon vs. Cassia Science</a></li>
              <li><a href="#market" className="hover:text-[#9E622B] transition-colors">Global Market & Oil Plant</a></li>
              <li><a href="#impact" className="hover:text-[#9E622B] transition-colors">Inclusive Social Impact</a></li>
              <li><a href="#certifications" className="hover:text-[#9E622B] transition-colors">Certifications Vault</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="text-xs uppercase tracking-[0.22em] text-[#9E622B] font-semibold">
              Estate & Processing Headquarters
            </div>
            <div className="flex items-start gap-3 text-sm text-[#4A3D33]">
              <MapPin className="w-4 h-4 text-[#9E622B] shrink-0 mt-1" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#4A3D33]">
              <ShieldCheck className="w-4 h-4 text-[#2D5A3D] shrink-0 mt-1" />
              <span>
                5,000 Sq. Ft. Cinnamon Facility · 3,000 Sq. Ft. Black Pepper Facility · GMP, HACCP,
                EU PGI, EU Organic & SL-GAP Certified
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6A5A4D]">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </div>
          <div>SIECO Group (Since 1998) · SpizOrganiC — Pure Ceylon Spices</div>
        </div>
      </div>
    </footer>
  );
}
