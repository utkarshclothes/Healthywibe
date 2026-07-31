import React, { useState, useEffect } from 'react';
import { Transformation, GoalCategory } from '../types';
import { Crown, CheckCircle2, Sliders, Star, TrendingDown, ArrowRight, ShieldCheck, Flame, Scale } from 'lucide-react';
import { getStoredTransformations } from '../utils/storage';

interface TransformationsProps {
  onOpenConsultation: () => void;
}

export const Transformations: React.FC<TransformationsProps> = ({ onOpenConsultation }) => {
  const [transformations, setTransformations] = useState<Transformation[]>(() => getStoredTransformations());
  const [selectedCat, setSelectedCat] = useState<string>('ALL');
  const [activeClient, setActiveClient] = useState<Transformation>(() => transformations[0] || getStoredTransformations()[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  useEffect(() => {
    const handleUpdate = () => {
      const updated = getStoredTransformations();
      setTransformations(updated);
      if (!updated.some(t => t.id === activeClient.id) && updated.length > 0) {
        setActiveClient(updated[0]);
      }
    };
    window.addEventListener('mahraja_data_updated', handleUpdate);
    return () => window.removeEventListener('mahraja_data_updated', handleUpdate);
  }, [activeClient.id]);

  const categories = [
    { id: 'ALL', label: 'All Results' },
    { id: 'FAT_LOSS', label: 'Fat Loss' },
    { id: 'RECOMPOSITION', label: 'Body Recomp' },
    { id: 'EXECUTIVE_PEAK', label: 'C-Suite Execs' },
    { id: 'MUSCLE_GAIN', label: 'Lean Muscle' },
  ];

  const filteredList = selectedCat === 'ALL'
    ? transformations
    : transformations.filter(t => t.category === selectedCat);

  return (
    <section id="transformations" className="py-24 relative bg-[#08080A] border-t border-zinc-900 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>HALL OF ROYAL RESULTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            PROVEN PHYSICAL <span className="text-gold-gradient">MASTERY</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            No stock photos, no photoshop tricks. 100% verified real client transformations with documented body composition scans.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCat === cat.id
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-black shadow-lg'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Interactive Before / After Comparison Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/20 mb-12">
          
          {/* Interactive Before/After Split Slider */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-bold uppercase tracking-widest">
              <span className="text-zinc-400">Drag Slider to Reveal Transformation</span>
              <span className="text-amber-400 font-semibold">{activeClient.name} ({activeClient.durationWeeks} Weeks)</span>
            </div>

            <div className="relative h-[420px] sm:h-[480px] w-full rounded-2xl overflow-hidden select-none touch-none border border-amber-500/30 shadow-2xl">
              
              {/* "After" Image (Background) */}
              <img
                src={activeClient.imageAfter}
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-md bg-amber-400 text-black font-black text-xs uppercase tracking-widest shadow-lg">
                AFTER ({activeClient.weightAfter} kg | {activeClient.bodyFatAfter}% BF)
              </div>

              {/* "Before" Image (Foreground clipped by sliderPosition) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeClient.imageBefore}
                  alt="Before Transformation"
                  className="absolute inset-0 w-full h-full object-cover object-top filter grayscale contrast-110"
                  style={{ width: '100%', maxWidth: 'none' }}
                />
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-black/80 text-zinc-300 font-bold text-xs uppercase tracking-widest border border-zinc-700">
                  BEFORE ({activeClient.weightBefore} kg | {activeClient.bodyFatBefore}% BF)
                </div>
              </div>

              {/* Slider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-amber-400 cursor-ew-resize z-20 shadow-[0_0_15px_#D4AF37]"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-400 border-2 border-black flex items-center justify-center text-black font-black shadow-2xl">
                  <Sliders className="w-4 h-4" />
                </div>
              </div>

              {/* Range Input for Touch/Mouse Interaction */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
            </div>
          </div>

          {/* Detailed Transformation Metrics & Story */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">VERIFIED MAHRAJA GRADUATE</span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">{activeClient.name}</h3>
              <p className="text-xs text-zinc-400 font-medium">{activeClient.profession}, {activeClient.age} yrs</p>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-center">
                <div className="text-[10px] uppercase text-zinc-400 font-semibold">Total Weight Change</div>
                <div className="text-xl font-black font-serif text-amber-400 mt-1">
                  {(activeClient.weightAfter - activeClient.weightBefore).toFixed(1)} kg
                </div>
                <div className="text-[10px] text-zinc-500">{activeClient.weightBefore}kg → {activeClient.weightAfter}kg</div>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-center">
                <div className="text-[10px] uppercase text-zinc-400 font-semibold">Body Fat Reduction</div>
                <div className="text-xl font-black font-serif text-emerald-400 mt-1">
                  -{(activeClient.bodyFatBefore - activeClient.bodyFatAfter).toFixed(1)}% BF
                </div>
                <div className="text-[10px] text-zinc-500">{activeClient.bodyFatBefore}% → {activeClient.bodyFatAfter}%</div>
              </div>
            </div>

            {/* Quote */}
            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 italic text-xs text-zinc-300 leading-relaxed">
              "{activeClient.quote}"
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black text-xs uppercase tracking-wider gold-glow hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>GET RESULTS LIKE {activeClient.name.toUpperCase()}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Client Roster Thumbnails to Switch Featured Client */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {filteredList.map((client) => (
            <button
              key={client.id}
              onClick={() => {
                setActiveClient(client);
                setSliderPosition(50);
              }}
              className={`p-3 rounded-2xl glass-panel border text-left transition-all cursor-pointer ${
                activeClient.id === client.id
                  ? 'border-amber-400 bg-amber-500/10 gold-glow-sm'
                  : 'border-zinc-800 hover:border-amber-500/30'
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={client.imageAfter}
                  alt={client.name}
                  className="w-12 h-12 rounded-lg object-cover border border-amber-500/30"
                />
                <div>
                  <div className="text-xs font-bold text-white">{client.name}</div>
                  <div className="text-[10px] text-amber-400 font-semibold">{client.durationWeeks} Wks Transformation</div>
                </div>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
