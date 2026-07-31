import React from 'react';
import { Crown, ShieldCheck, MessageSquare, ArrowUp, FileText } from 'lucide-react';

interface FooterProps {
  onOpenDocs: () => void;
  onOpenAdmin: () => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDocs, onOpenAdmin, onOpenConsultation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-12 text-xs text-gray-400 relative overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C5A059]/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-[#C5A059] flex items-center justify-center text-black font-bold shadow-md">
                <Crown className="w-5 h-5 text-black" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-[0.2em] text-[#C5A059] leading-none block">
                  MAHRAJA
                </span>
                <span className="text-[9px] tracking-[0.3em] text-gray-400 font-medium uppercase mt-0.5 block">
                  ELITE PERFORMANCE & COHORT
                </span>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              The world's premier luxury fitness coaching platform. We engineer bespoke metabolic recomposition, 1-on-1 athletic conditioning, and executive longevity protocols.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={onOpenDocs}
                className="px-3 py-1.5 bg-[#0F0F0F] border border-white/10 hover:border-[#C5A059]/40 text-gray-300 text-[11px] font-semibold flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="uppercase text-[10px] tracking-wider">Blueprint</span>
              </button>

              <button
                onClick={onOpenAdmin}
                className="px-3 py-1.5 bg-[#0F0F0F] border border-white/10 hover:border-[#C5A059]/40 text-[#C5A059] text-[11px] font-semibold flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="uppercase text-[10px] tracking-wider">Admin Panel</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">Navigation</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-[#C5A059] transition-colors">About Founder</a></li>
              <li><a href="#programs" className="hover:text-[#C5A059] transition-colors">Royal Programs</a></li>
              <li><a href="#transformations" className="hover:text-[#C5A059] transition-colors">Transformations</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition-colors">VIP Services</a></li>
              <li><a href="#calculators" className="hover:text-[#C5A059] transition-colors">Macro Engine</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">Flagship Protocols</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#programs" className="hover:text-[#C5A059] transition-colors">Royal Fat Loss Shred (12 Wks)</a></li>
              <li><a href="#programs" className="hover:text-[#C5A059] transition-colors">Hypertrophy & Mass Mastery</a></li>
              <li><a href="#programs" className="hover:text-[#C5A059] transition-colors">Executive Peak Recomposition</a></li>
              <li><a href="#programs" className="hover:text-[#C5A059] transition-colors">Olympic Strength & Power</a></li>
            </ul>
          </div>

          {/* Global Hubs */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">Global Concierge</h4>
            <p className="text-gray-400 leading-relaxed">
              DIFC Tower 2, Dubai, UAE <br />
              Mayfair Plaza, London, W1K <br />
              Direct Call: +91 98765 43210
            </p>

            <button
              onClick={onOpenConsultation}
              className="w-full py-3 bg-[#C5A059] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#b08d48] transition-all mt-2 cursor-pointer"
            >
              Book Consultation
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div>
            © {new Date().getFullYear()} MAHRAJA ROYAL FITNESS LLC. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer">Medical Disclaimer</span>
            <button
              onClick={scrollToTop}
              className="px-3 py-1.5 bg-[#0F0F0F] border border-white/10 text-[#C5A059] hover:text-white transition-all flex items-center gap-1 cursor-pointer"
            >
              <span className="uppercase text-[10px] tracking-wider">Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
