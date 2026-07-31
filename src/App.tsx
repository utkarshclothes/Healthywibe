import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { Transformations } from './components/Transformations';
import { Services } from './components/Services';
import { Calculators } from './components/Calculators';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { AdminDashboard } from './components/AdminDashboard';
import { BrandDocsModal } from './components/BrandDocsModal';

export default function App() {
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);

  const scrollToCalculator = () => {
    const el = document.getElementById('calculators');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-zinc-100 selection:bg-amber-400 selection:text-black font-sans relative">
      
      {/* Sticky Luxury Navbar */}
      <Navbar
        onOpenConsultation={() => setConsultationModalOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenDocs={() => setDocsOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenConsultation={() => setConsultationModalOpen(true)}
          onScrollToCalculator={scrollToCalculator}
        />

        <About onOpenConsultation={() => setConsultationModalOpen(true)} />

        <Programs onOpenConsultation={() => setConsultationModalOpen(true)} />

        <Transformations onOpenConsultation={() => setConsultationModalOpen(true)} />

        <Services onOpenConsultation={() => setConsultationModalOpen(true)} />

        <Calculators />

        <Pricing onOpenConsultation={() => setConsultationModalOpen(true)} />

        <Testimonials />

        <FAQ />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenDocs={() => setDocsOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenConsultation={() => setConsultationModalOpen(true)}
      />

      {/* Interactive Modals */}
      {consultationModalOpen && (
        <ConsultationModal onClose={() => setConsultationModalOpen(false)} />
      )}

      {adminOpen && (
        <AdminDashboard onClose={() => setAdminOpen(false)} />
      )}

      {docsOpen && (
        <BrandDocsModal onClose={() => setDocsOpen(false)} />
      )}

    </div>
  );
}
