import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeritagePipeline from './components/HeritagePipeline';
import ProductShowcase from './components/ProductShowcase';
import CinnamonScience from './components/CinnamonScience';
import MarketAndExpansion from './components/MarketAndExpansion';
import SocialImpactAndGallery from './components/SocialImpactAndGallery';
import CertificationsVault from './components/CertificationsVault';
import InquiryModal from './components/InquiryModal';
import Footer from './components/Footer';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState('');

  const handleOpenInquiry = (productSummary = '') => {
    setInquiryProduct(productSummary);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#1C1510] overflow-x-hidden">
      <Navbar onOpenInquiry={handleOpenInquiry} />
      <main>
        <Hero onOpenInquiry={handleOpenInquiry} />
        <HeritagePipeline />
        <ProductShowcase onOpenInquiry={handleOpenInquiry} />
        <CinnamonScience />
        <MarketAndExpansion onOpenInquiry={handleOpenInquiry} />
        <SocialImpactAndGallery />
        <CertificationsVault />
      </main>
      <Footer onOpenInquiry={handleOpenInquiry} />
      <InquiryModal
        isOpen={inquiryOpen}
        initialProduct={inquiryProduct}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
