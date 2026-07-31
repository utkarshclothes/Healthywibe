import React, { useState } from 'react';
import { INITIAL_PRICING } from '../data/initialData';
import { PricingPlan } from '../types';
import { Crown, Check, ShieldCheck, ArrowRight, Zap, Star, Lock, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PricingProps {
  onOpenConsultation: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenConsultation }) => {
  const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'QUARTERLY' | 'ANNUAL'>('QUARTERLY');
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<PricingPlan | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutSuccess(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="pricing" className="py-24 relative bg-[#0A0A0E] border-t border-zinc-900 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/10 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>EXCLUSIVE COHORT PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            INVEST IN YOUR <span className="text-gold-gradient">PHYSICAL EMPIRE</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Transparent investment options backed by our 100% Transformation Money-Back Guarantee.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 mt-4">
            <button
              onClick={() => setBillingCycle('MONTHLY')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                billingCycle === 'MONTHLY' ? 'bg-amber-400 text-black shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Pay Monthly
            </button>
            <button
              onClick={() => setBillingCycle('QUARTERLY')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                billingCycle === 'QUARTERLY' ? 'bg-amber-400 text-black shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              12-Week Transformation <span className="text-[10px] text-amber-900 font-extrabold ml-1">(POPULAR)</span>
            </button>
            <button
              onClick={() => setBillingCycle('ANNUAL')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                billingCycle === 'ANNUAL' ? 'bg-amber-400 text-black shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Annual Royalty (-30%)
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {INITIAL_PRICING.map((plan) => {
            const displayPrice = billingCycle === 'MONTHLY'
              ? plan.priceMonthly
              : billingCycle === 'QUARTERLY'
              ? plan.priceQuarterly
              : plan.priceAnnual;

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                  plan.popular
                    ? 'bg-zinc-900/90 border-2 border-amber-400 gold-glow scale-105 z-20'
                    : 'glass-panel border border-amber-500/20 hover:border-amber-500/40'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center gap-1">
                    <Star className="w-3 h-3 fill-black" />
                    <span>MOST REQUESTED PROTOCOL</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black font-serif text-white">{plan.name}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{plan.tagline}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/50 border border-amber-500/20">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black font-serif text-gold-gradient">${displayPrice}</span>
                      <span className="text-xs text-zinc-400">/ month</span>
                    </div>
                    <span className="text-[10px] text-amber-400 font-semibold block mt-1 uppercase tracking-wider">
                      {plan.savings}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold block">
                      WHAT'S INCLUDED:
                    </span>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 space-y-3">
                  <button
                    onClick={() => {
                      setSelectedPlanForCheckout(plan);
                      setCheckoutSuccess(false);
                    }}
                    className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black gold-glow hover:scale-105'
                        : 'bg-zinc-800 hover:bg-amber-500 hover:text-black text-white border border-amber-500/20'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <span className="text-[10px] text-zinc-500 flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3 text-amber-400" />
                      <span>256-Bit Encrypted Secure Checkout</span>
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Money Back Guarantee Banner */}
        <div className="mt-16 p-6 rounded-2xl glass-panel border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 flex-shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold font-serif text-white">THE MAHRAJA 100% TRANSFORMATION GUARANTEE</h4>
              <p className="text-xs text-zinc-300 mt-0.5">
                Execute the 12-Week Transformation protocol as prescribed. If you do not achieve a dramatic physical transformation, we refund 100% of your investment.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-6 py-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer"
          >
            Read Guarantee Terms
          </button>
        </div>

      </div>

      {/* Checkout Modal */}
      {selectedPlanForCheckout && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md bg-zinc-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <span className="font-serif text-sm font-bold text-white">MAHRAJA Checkout</span>
              </div>
              <button
                onClick={() => setSelectedPlanForCheckout(null)}
                className="text-zinc-400 hover:text-white text-xs font-bold"
              >
                Close
              </button>
            </div>

            {!checkoutSuccess ? (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/20 text-xs">
                  <div className="text-amber-400 font-bold uppercase">{selectedPlanForCheckout.name}</div>
                  <div className="text-lg font-black font-serif text-white mt-0.5">
                    ${billingCycle === 'MONTHLY' ? selectedPlanForCheckout.priceMonthly : selectedPlanForCheckout.priceQuarterly} / month
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-300 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Malhotra"
                    className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-300 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="vikram@executive.com"
                    className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-zinc-300 block mb-1">WhatsApp Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider gold-glow hover:scale-105 transition-all cursor-pointer"
                >
                  Complete Royal Enrollment
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400 mx-auto">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-serif text-white">WELCOME TO MAHRAJA ROYAL COHORT</h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Your enrollment application has been verified! Check your WhatsApp and email in the next 15 minutes for your direct coach introduction and mobile app login link.
                </p>
                <button
                  onClick={() => setSelectedPlanForCheckout(null)}
                  className="px-6 py-2.5 rounded-xl bg-zinc-800 text-amber-300 font-bold text-xs uppercase"
                >
                  Return to Site
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
