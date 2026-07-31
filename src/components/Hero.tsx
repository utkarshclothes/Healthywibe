import React, { useState } from 'react';
import { Crown, Play, ArrowRight, ShieldCheck, Star, Award, Zap, Flame, Users, CheckCircle } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onScrollToCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onScrollToCalculator }) => {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-between overflow-hidden bg-[#050505]">
      {/* Dark Luxury Ambient Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 blur-[160px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-[#C5A059]/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#C5A059]/5 blur-[140px] rounded-full pointer-events-none"></div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#C5A059 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Subtitle Eyebrow */}
            <span className="text-[#C5A059] text-xs uppercase tracking-[0.3em] font-medium block">
              Elite Performance Coaching
            </span>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-bold tracking-tighter font-serif text-white leading-[0.95] uppercase">
              FORGE YOUR <br />
              <span className="text-[#C5A059]">
                LEGACY.
              </span>
            </h1>

            {/* Paragraph Subtitle */}
            <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed mx-auto lg:mx-0">
              The world's most exclusive fitness transformation program for peak performers, high-impact leaders, and transformation seekers.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto bg-[#C5A059] text-black px-10 py-4 font-bold uppercase text-xs tracking-widest hover:bg-[#b08d48] transition-all cursor-pointer shadow-xl flex items-center justify-center gap-3"
              >
                <span>CLAIM YOUR TRANSFORMATION</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onScrollToCalculator}
                className="w-full sm:w-auto px-8 py-4 border border-[#C5A059] text-[#C5A059] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-black transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>Calculate Your Macros</span>
              </button>
            </div>

            {/* Quick Guarantees Bar */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-zinc-400 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                <span>100% Guaranteed Transformation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                <span>No Starvation Diets</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                <span>24/7 VIP Concierge Coach</span>
              </div>
            </div>

            {/* Social Proof Star Rating */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-[#C5A059]/40 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" alt="Client" />
                <img className="w-10 h-10 rounded-full border-2 border-[#C5A059]/40 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="Client" />
                <img className="w-10 h-10 rounded-full border-2 border-[#C5A059]/40 object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80" alt="Client" />
                <img className="w-10 h-10 rounded-full border-2 border-[#C5A059]/40 object-cover" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Client" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                  <span className="text-xs font-bold text-white ml-1">4.99 / 5.0</span>
                </div>
                <p className="text-xs text-zinc-400 font-medium mt-0.5">
                  Over <span className="text-[#C5A059] font-semibold">4,500+ Verified Clients</span> Transformed
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glowing Border Card */}
              <div className="relative rounded-none overflow-hidden border border-white/10 bg-[#0F0F0F] shadow-2xl p-2">
                <div className="relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=80"
                    alt="MAHRAJA Founder Athlete"
                    className="w-full h-[480px] object-cover object-top opacity-90 transition-transform duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>

                  {/* Play Video Button Overlay */}
                  <button
                    onClick={() => setVideoModalOpen(true)}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#C5A059] text-black flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer group"
                    title="Watch Brand Documentary"
                  >
                    <Play className="w-7 h-7 fill-black ml-1 group-hover:scale-110 transition-transform" />
                  </button>

                  {/* Bottom Floating Stats Bar inside Hero Image */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#0A0A0A]/95 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-semibold block">FOUNDER & HEAD COACH</span>
                      <span className="text-sm font-bold text-white font-serif">Vikram 'Maharaja' Singh</span>
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1.5 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-xs font-bold">
                      <Award className="w-3.5 h-3.5" />
                      <span>IFBB Pro Specialist</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Right Floating Transformation Card */}
              <div className="absolute -top-6 -right-6 hidden sm:flex items-center gap-3 p-3 rounded bg-[#0F0F0F] border border-white/10 shadow-2xl">
                <div className="w-10 h-10 rounded bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Shredded Recomp</div>
                  <div className="text-[11px] text-[#C5A059] font-semibold">-18.3 kg Fat | +4.2 kg Muscle</div>
                </div>
              </div>

              {/* Bottom Left Floating VIP Badge */}
              <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 p-3 rounded bg-[#0F0F0F] border border-white/10 shadow-2xl">
                <div className="w-10 h-10 rounded bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-xs">
                  99.4%
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Client Success Rate</div>
                  <div className="text-[10px] text-zinc-400">Verified Transformation Protocol</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Global Statistics Counter Strip */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-0 bg-[#0A0A0A] border border-white/10">
          <div className="text-center p-6 border-r border-b lg:border-b-0 border-white/10">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">$12M+</div>
            <div className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mt-1">Client Value Created</div>
          </div>
          <div className="text-center p-6 border-r border-b lg:border-b-0 border-white/10">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">4,500+</div>
            <div className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mt-1">Athletes & Executives</div>
          </div>
          <div className="text-center p-6 border-r border-white/10">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">32,000+ KG</div>
            <div className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mt-1">Fat Mass Reduced</div>
          </div>
          <div className="text-center p-6">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-[#C5A059]">28 COUNTRIES</div>
            <div className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mt-1">Global Client Reach</div>
          </div>
        </div>

      </div>

      {/* Brand Documentary Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-zinc-900 border border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <span className="font-serif text-sm font-bold text-white">MAHRAJA Documentary & Coaching Philosophy</span>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="text-zinc-400 hover:text-white px-3 py-1 rounded bg-zinc-800 text-xs font-bold"
              >
                Close (ESC)
              </button>
            </div>
            <div className="aspect-video w-full bg-black relative flex items-center justify-center">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="MAHRAJA Luxury Fitness Documentary"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
