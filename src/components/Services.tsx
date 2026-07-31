import React from 'react';
import { Crown, Users, Smartphone, Utensils, Dumbbell, PhoneCall, Check, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onOpenConsultation: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenConsultation }) => {
  const servicesList = [
    {
      icon: Users,
      title: "VIP 1-on-1 Personal Training",
      subtitle: "In-Person Executive Coaching (Dubai & London)",
      description: "Direct 1-on-1 training sessions focusing on high-tension biomechanics, lifting technique refinement, and instant posture corrections.",
      features: ["Private Facility Training", "Complete Bloodwork Review", "In-Person Body Fat Caliper Audits", "Custom Post-Workout Recovery Shakes"]
    },
    {
      icon: Smartphone,
      title: "Elite Online Coaching",
      subtitle: "Global 24/7 Digital Concierge",
      description: "Complete remote transformation architecture powered by weekly video check-ins, custom workout app logging, and instant WhatsApp support.",
      features: ["Daily WhatsApp Direct Coach Access", "Weekly Form Video Critique", "Custom Mobile App Logging", "Travel & Hotel Gym Workouts"]
    },
    {
      icon: Utensils,
      title: "Gourmet Nutrition Blueprint",
      subtitle: "No Starvation, High-Protein Meals",
      description: "Custom macro calculations engineered specifically for your gut health, metabolic rate, and food preferences. Eat steaks, seafood, and fragrant rice.",
      features: ["Dynamic Caloric Wave Cycles", "Restaurant Menu Curation", "Grocery Shopping Cheat Sheet", "Bio-Hacking Supplement Stack"]
    },
    {
      icon: Dumbbell,
      title: "Custom Workout Plans",
      subtitle: "Hypertrophy & Strength Periodization",
      description: "Periodized training programs built specifically for your gym's equipment layout and biomechanical needs. Every exercise includes HD video demos.",
      features: ["Periodized RPE Progression", "Warm-up & Mobility Routines", "Deload & Recovery Protocols", "Exercise Substitute Matrix"]
    },
    {
      icon: PhoneCall,
      title: "1-on-1 Consultation Calls",
      subtitle: "60-Minute Strategy Deep Dive",
      description: "A comprehensive audit of your current training, diet, stress levels, and sleep architecture to pinpoint exact growth bottlenecks.",
      features: ["Full Metabolic Assessment", "Hormonal Marker Review", "Actionable 90-Day Roadmap", "Recorded Strategy Zoom Call"]
    }
  ];

  return (
    <section id="services" className="py-24 relative bg-[#0A0A0E] border-t border-zinc-900 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-amber-500/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>WHITE-GLOVE FITNESS SERVICES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            EXECUTIVE <span className="text-gold-gradient">CAPABILITIES</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Whether in-person or digitally across the globe, experience the gold standard in bespoke human performance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((srv, idx) => {
            const IconComp = srv.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-8 rounded-2xl border border-amber-500/20 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-black flex items-center justify-center font-bold shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">
                      {srv.subtitle}
                    </span>
                    <h3 className="text-xl font-bold font-serif text-white mt-1 group-hover:text-amber-300 transition-colors">
                      {srv.title}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-zinc-800">
                    {srv.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={onOpenConsultation}
                    className="w-full py-3 rounded-xl bg-zinc-900 group-hover:bg-amber-500 group-hover:text-black text-amber-300 border border-amber-500/30 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
