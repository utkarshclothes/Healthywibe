import React from 'react';
import { FOUNDER_DATA } from '../data/initialData';
import { Crown, ShieldCheck, Award, Target, Flame, CheckCircle2, Sparkles, ChevronRight } from 'lucide-react';

interface AboutProps {
  onOpenConsultation: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenConsultation }) => {
  return (
    <section id="about" className="py-24 relative bg-[#08080A] border-t border-zinc-900 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>THE ARCHITECT OF MAHRAJA</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            MEET THE FOUNDER & <br />
            <span className="text-gold-gradient">MASTER COACH VIKRAM</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            14+ years of clinical biomechanics, hormonal optimization, and high-performance physical transformation.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Founder Photo & Credentials */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden glass-panel border border-amber-500/30 shadow-2xl">
              <img
                src={FOUNDER_DATA.avatar}
                alt={FOUNDER_DATA.name}
                className="w-full h-[520px] object-cover object-center filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-amber-500/20">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">FOUNDER & CHIEF FITNESS OFFICER</span>
                <h3 className="text-xl font-bold text-white font-serif mt-0.5">{FOUNDER_DATA.name}</h3>
                <p className="text-xs text-zinc-400 mt-1">Former Olympic Strength Specialist & IFBB Pro Mentor</p>
              </div>
            </div>

            {/* Achievement Badge */}
            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-3 p-4 rounded-xl bg-zinc-900 border border-amber-500/30 shadow-2xl gold-glow-sm">
              <Award className="w-8 h-8 text-amber-400" />
              <div>
                <div className="text-sm font-bold text-white">4,500+ Lives Transformed</div>
                <div className="text-xs text-zinc-400">28 Countries Worldwide</div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Story & Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                "GENERIC DIETS DESTROY METABOLISMS. WE BUILD ATHLETIC EMPIRES."
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                {FOUNDER_DATA.bio}
              </p>
            </div>

            {/* Core Philosophy Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl glass-panel border border-amber-500/10 hover:border-amber-500/30 transition-all">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                  <Target className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Cellular Precision</h4>
                <p className="text-xs text-zinc-400 mt-1">Macro ratios engineered around your specific metabolic rate and insulin sensitivity.</p>
              </div>

              <div className="p-4 rounded-xl glass-panel border border-amber-500/10 hover:border-amber-500/30 transition-all">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                  <Flame className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Hormonal Synergy</h4>
                <p className="text-xs text-zinc-400 mt-1">Optimize testosterone, cortisol, and thyroid markers for non-stop daily energy.</p>
              </div>
            </div>

            {/* Achievements List */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Accreditations & Honors
              </h4>
              <div className="space-y-2">
                {FOUNDER_DATA.achievements.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <button
                onClick={onOpenConsultation}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider gold-glow hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
              >
                <span>Book 1-on-1 Consultation With Vikram</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
