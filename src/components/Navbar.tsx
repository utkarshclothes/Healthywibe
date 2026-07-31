import React, { useState, useEffect } from 'react';
import { Crown, MessageSquare, ShieldCheck, Menu, X, ChevronRight, Calculator, FileText } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenAdmin: () => void;
  onOpenDocs: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenAdmin, onOpenDocs }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Transformations', href: '#transformations' },
    { name: 'Services', href: '#services' },
    { name: 'AI Calculators', href: '#calculators' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/10 py-4 shadow-2xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded bg-[#C5A059] flex items-center justify-center shadow-md text-black group-hover:bg-[#d4b069] transition-colors">
                <Crown className="w-5 h-5 text-black" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-[0.2em] text-[#C5A059] leading-none">
                  MAHRAJA
                </span>
                <span className="text-[9px] tracking-[0.3em] text-zinc-400 font-medium uppercase mt-0.5">
                  ELITE PERFORMANCE
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs uppercase tracking-widest text-zinc-300 hover:text-[#C5A059] font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={onOpenDocs}
                title="View Brand Strategy & Deployment Blueprint"
                className="px-3 py-2 text-xs font-semibold text-zinc-400 hover:text-[#C5A059] transition-colors flex items-center gap-1.5 border border-white/10 hover:border-[#C5A059]/40 rounded bg-[#0A0A0A]"
              >
                <FileText className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="uppercase text-[10px] tracking-wider">Blueprint</span>
              </button>

              <button
                onClick={onOpenAdmin}
                className="px-3 py-2 text-xs font-semibold text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 border border-white/10 hover:border-[#C5A059]/40 rounded bg-[#0A0A0A]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="uppercase text-[10px] tracking-wider">Admin</span>
              </button>

              <a
                href="https://wa.me/919876543210?text=Hello%20MAHRAJA%20Team,%20I%20would%20like%20to%20inquire%20about%20Elite%20Fitness%20Coaching."
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-emerald-400 hover:text-emerald-300 border border-emerald-500/20 rounded bg-emerald-950/20 hover:bg-emerald-900/40 transition-all"
                title="Direct WhatsApp Chat"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenConsultation}
                className="px-6 py-2.5 border border-[#C5A059] text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer rounded-sm"
              >
                Apply Now
              </button>
            </div>

            {/* Mobile Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={onOpenConsultation}
                className="px-3 py-1.5 text-xs font-bold text-black bg-gradient-to-r from-amber-300 to-amber-500 rounded-md"
              >
                Apply
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-zinc-300 hover:text-amber-400 bg-zinc-900 border border-zinc-800 rounded-lg"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#08080A]/98 backdrop-blur-xl pt-24 px-6 pb-10 flex flex-col justify-between lg:hidden border-b border-amber-500/20">
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                Royal Navigation
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-zinc-400 hover:text-white text-xs"
              >
                Close
              </button>
            </div>
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-serif tracking-wider text-zinc-200 hover:text-amber-400 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-amber-500/50" />
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 pt-6 border-t border-zinc-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDocs();
              }}
              className="w-full py-3 bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-lg font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Brand Strategy & Blueprint</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-3 bg-zinc-900 border border-amber-500/30 text-amber-300 rounded-lg font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Admin Management Dashboard</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-black rounded-lg text-sm uppercase tracking-wider gold-glow"
            >
              Book 1-on-1 Consultation
            </button>
          </div>
        </div>
      )}
    </>
  );
};
