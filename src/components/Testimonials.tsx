import React, { useState } from 'react';
import { INITIAL_TESTIMONIALS } from '../data/initialData';
import { Testimonial } from '../types';
import { Crown, Star, Play, Quote, CheckCircle, Award } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null);

  return (
    <section className="py-24 relative bg-[#08080A] border-t border-zinc-900 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>UNFILTERED CLIENT TESTIMONIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            VOICES OF THE <span className="text-gold-gradient">MAHRAJA COHORT</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Hear from managing directors, triathletes, and executives who achieved peak athletic conditioning under our guidance.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INITIAL_TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="glass-panel glass-panel-hover p-8 rounded-3xl border border-amber-500/20 flex flex-col justify-between relative group"
            >
              <div className="space-y-6">
                
                {/* Header Profile */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={test.image}
                      alt={test.clientName}
                      className="w-14 h-14 rounded-full object-cover border-2 border-amber-400"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-black">
                      <CheckCircle className="w-3.5 h-3.5 fill-black text-amber-400" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white font-serif">{test.clientName}</h3>
                    <p className="text-xs text-zinc-400">{test.title}</p>
                    <span className="text-[10px] text-amber-400 font-semibold">{test.location}</span>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-zinc-400 ml-2">{test.badge}</span>
                </div>

                {/* Quote Text */}
                <p className="text-xs text-zinc-300 leading-relaxed italic">
                  "{test.text}"
                </p>

              </div>

              {/* Result Pill */}
              <div className="pt-6 border-t border-zinc-800/80 mt-6 flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-md border border-amber-500/30">
                  {test.resultMetric}
                </span>

                <button
                  onClick={() => setActiveVideo(test)}
                  className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>Video Story ({test.videoDuration})</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-zinc-950 border border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-4 border-b border-zinc-800">
              <span className="font-serif text-sm font-bold text-white">{activeVideo.clientName} - Client Transformation Story</span>
              <button
                onClick={() => setActiveVideo(null)}
                className="text-zinc-400 hover:text-white px-3 py-1 rounded bg-zinc-800 text-xs font-bold"
              >
                Close
              </button>
            </div>
            <div className="aspect-video w-full bg-black relative flex items-center justify-center">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title={`${activeVideo.clientName} Video Review`}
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
