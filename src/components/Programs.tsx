import React, { useState, useEffect } from 'react';
import { Program, GoalCategory } from '../types';
import { Crown, Star, Clock, Flame, Shield, ArrowRight, Check, X, Sparkles, Utensils, Calendar } from 'lucide-react';
import { getStoredPrograms } from '../utils/storage';

interface ProgramsProps {
  onOpenConsultation: () => void;
}

export const Programs: React.FC<ProgramsProps> = ({ onOpenConsultation }) => {
  const [programsList, setProgramsList] = useState<Program[]>(() => getStoredPrograms());
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeModalProgram, setActiveModalProgram] = useState<Program | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setProgramsList(getStoredPrograms());
    };
    window.addEventListener('mahraja_data_updated', handleUpdate);
    return () => window.removeEventListener('mahraja_data_updated', handleUpdate);
  }, []);

  const categories = [
    { id: 'ALL', label: 'All Royal Programs' },
    { id: 'FAT_LOSS', label: 'Fat Loss Shred' },
    { id: 'MUSCLE_GAIN', label: 'Hypertrophy & Mass' },
    { id: 'EXECUTIVE_PEAK', label: 'Executive Recomp' },
    { id: 'STRENGTH', label: 'Olympic Strength' },
  ];

  const filteredPrograms = selectedCategory === 'ALL'
    ? programsList
    : programsList.filter(p => p.category === selectedCategory);

  return (
    <section id="programs" className="py-24 relative bg-[#050505] border-t border-white/10 overflow-hidden">
      {/* Background Lights */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#C5A059]/5 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="text-[#C5A059] text-xs uppercase tracking-[0.3em] font-medium block">
            Bespoke Transformation Systems
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight uppercase">
            SELECT YOUR <span className="text-[#C5A059]">ROYAL BLUEPRINT</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Every protocol is engineered with metabolic precision, progressive biomechanics, and 24/7 direct coach oversight.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#C5A059] text-black shadow-lg'
                    : 'bg-[#0F0F0F] text-gray-400 hover:text-white border border-white/10 hover:border-[#C5A059]/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredPrograms.map((prog) => (
            <div
              key={prog.id}
              className="bg-[#0F0F0F] rounded-none overflow-hidden border border-white/10 flex flex-col justify-between relative group hover:border-[#C5A059]/40 transition-all duration-300"
            >
              {/* Tag Badge */}
              {prog.tag && (
                <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-[#C5A059] text-black text-[10px] font-bold uppercase tracking-widest shadow-lg">
                  {prog.tag}
                </div>
              )}

              {/* Card Image Header */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/40 to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059] bg-black/80 backdrop-blur-md px-3 py-1 border border-white/10">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{prog.durationWeeks} Weeks Protocol</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#C5A059] bg-black/80 backdrop-blur-md px-2.5 py-1 border border-white/10">
                    <Star className="w-3.5 h-3.5 fill-[#C5A059]" />
                    <span>{prog.rating}</span>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold block">
                    {prog.intensity} Intensity
                  </span>
                  <h3 className="text-xl font-bold font-serif text-white group-hover:text-[#C5A059] transition-colors">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {prog.description}
                  </p>
                </div>

                {/* Key Features List */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  {prog.keyFeatures.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Price & Action */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold font-serif text-[#C5A059]">${prog.price}</span>
                      <span className="text-xs text-zinc-500 line-through">${prog.originalPrice}</span>
                    </div>
                    <span className="text-[10px] text-zinc-400">One-Time / 12-Wk Coaching</span>
                  </div>

                  <button
                    onClick={() => setActiveModalProgram(prog)}
                    className="px-4 py-2.5 bg-[#C5A059]/10 hover:bg-[#C5A059] text-[#C5A059] hover:text-black border border-[#C5A059]/30 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Program Detail Modal */}
      {activeModalProgram && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-zinc-950 border border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl my-8">
            
            {/* Modal Header */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={activeModalProgram.image}
                alt={activeModalProgram.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
              
              <button
                onClick={() => setActiveModalProgram(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-zinc-400 hover:text-white border border-zinc-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 rounded-full bg-amber-400 text-black font-black text-[10px] uppercase tracking-widest inline-block mb-2">
                  {activeModalProgram.intensity} PROTOCOL
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                  {activeModalProgram.title}
                </h3>
                <p className="text-xs text-amber-300 font-medium mt-1">
                  {activeModalProgram.subtitle}
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
                  Program Overview
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {activeModalProgram.description}
                </p>
              </div>

              {/* Curriculum Phases */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>3-Phase Periodization Curriculum</span>
                </h4>
                <div className="space-y-2">
                  {activeModalProgram.curriculum.map((c, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs space-y-1">
                      <div className="flex justify-between items-center text-amber-300 font-bold">
                        <span>{c.phase}</span>
                        <span className="text-[10px] uppercase tracking-wider text-zinc-500">{c.focus}</span>
                      </div>
                      <p className="text-zinc-400">{c.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Meal Plan Preview */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-amber-400" />
                  <span>Sample Gourmet Meal Architecture</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {activeModalProgram.sampleMealPlan.map((meal, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{meal}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-2xl font-black font-serif text-gold-gradient">${activeModalProgram.price}</div>
                  <div className="text-[11px] text-zinc-400">Includes 24/7 Coach Access & Guarantee</div>
                </div>

                <button
                  onClick={() => {
                    setActiveModalProgram(null);
                    onOpenConsultation();
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider gold-glow hover:scale-105 transition-all cursor-pointer"
                >
                  Enroll In This Program
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};
