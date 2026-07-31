import React, { useState } from 'react';
import { Crown, MessageSquare, Send, CheckCircle2, Phone, Mail, MapPin, Loader2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { addStoredLead } from '../utils/storage';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goal: 'Fat Loss & Ab Shred',
    experience: 'Intermediate (1-3 yrs lifting)',
    budget: '12-Week Transformation ($499)'
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      const newLeadObj = data.lead || {
        id: "LEAD-" + Date.now().toString(36).toUpperCase(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        goal: formData.goal,
        experience: formData.experience,
        budget: formData.budget,
        status: "NEW",
        createdAt: new Date().toISOString()
      };
      addStoredLead(newLeadObj);

      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error(err);
      // Fallback save in case network fails
      addStoredLead({
        id: "LEAD-" + Date.now().toString(36).toUpperCase(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        goal: formData.goal,
        experience: formData.experience,
        budget: formData.budget,
        status: "NEW",
        createdAt: new Date().toISOString()
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const data = await res.json();
      if (data.success) {
        setNewsletterSuccess(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#08080A] border-t border-zinc-900 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>APPLY FOR ROYAL COACHING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            CLAIM YOUR <span className="text-gold-gradient">1-ON-1 VIP SPOT</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            We strictly limit intake to 15 clients per month to ensure uncompromised 1-on-1 oversight. Submit your application below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl glass-panel border border-amber-500/20 space-y-6">
              <h3 className="text-2xl font-bold font-serif text-white">HEADQUARTERS & CONCIERGE</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Direct concierge access for active clients, media inquiries, and high-net-worth 1-on-1 coaching requests.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-xs text-zinc-300">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block">VIP Concierge Call</span>
                    <span className="font-bold text-white">+91 98765 43210</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-300">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block">Official Email</span>
                    <span className="font-bold text-white">vip@mahraja-fitness.com</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-300">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block">Global Hubs</span>
                    <span className="font-bold text-white">DIFC, Dubai | Mayfair, London</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="p-5 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4" />
                  <span>Instant WhatsApp Priority Line</span>
                </div>
                <p className="text-xs text-zinc-300">
                  Prefer instant texting? Chat directly with Founder Vikram's lead coach right now.
                </p>
                <a
                  href="https://wa.me/919876543210?text=Hello%20MAHRAJA%20Team,%20I%20am%20ready%20to%20apply%20for%201-on-1%20VIP%20Coaching."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-emerald-500 text-black font-extrabold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Open WhatsApp Direct Chat</span>
                </a>
              </div>
            </div>

            {/* Newsletter VIP Club */}
            <div className="p-6 rounded-3xl glass-panel border border-amber-500/20 space-y-4">
              <h4 className="text-sm font-bold font-serif text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>MAHRAJA INNER CIRCLE NEWSLETTER</span>
              </h4>
              <p className="text-xs text-zinc-400">
                Join 18,000+ subscribers receiving weekly bio-hacking protocols, gourmet high-protein recipes, and training periodization tips.
              </p>

              {!newsletterSuccess ? (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-3 rounded-xl bg-amber-400 text-black font-extrabold text-xs uppercase hover:bg-amber-300 transition-all cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              ) : (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-bold text-center">
                  Check your inbox for your complimentary Luxury Nutrition Guide!
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Lead Application Form */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-amber-500/30 gold-glow">
            
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-zinc-800 pb-4">
                  <h3 className="text-2xl font-black font-serif text-white">VIP COACHING APPLICATION</h3>
                  <p className="text-xs text-amber-300 font-medium mt-1">
                    Fill out your physiological profile. Response time: Under 2 hours.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-zinc-300 block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-300 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="vikram@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-zinc-300 block mb-1">WhatsApp Mobile *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-300 block mb-1">Primary Transformation Goal</label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="Fat Loss & Ab Shred">Fat Loss & Ab Shred</option>
                      <option value="Hypertrophy & V-Taper Mass">Hypertrophy & V-Taper Mass</option>
                      <option value="Executive Recomposition">Executive Recomposition</option>
                      <option value="Olympic Strength & Power">Olympic Strength & Power</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-zinc-300 block mb-1">Lifting Experience</label>
                    <select
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="Beginner (< 1 yr)">Beginner (&lt; 1 yr)</option>
                      <option value="Intermediate (1-3 yrs lifting)">Intermediate (1-3 yrs lifting)</option>
                      <option value="Advanced (4+ yrs lifting)">Advanced (4+ yrs lifting)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-zinc-300 block mb-1">Target Package Choice</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                    >
                      <option value="Royal Monthly ($199/mo)">Royal Monthly ($199/mo)</option>
                      <option value="12-Week Transformation ($499)">12-Week Transformation ($499)</option>
                      <option value="VIP 1-on-1 Coaching ($999/mo)">VIP 1-on-1 Coaching ($999/mo)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider gold-glow hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Profile to Head Coach...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SUBMIT APPLICATION FOR REVIEW</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-6">
                <div className="w-20 h-20 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400 mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black font-serif text-white">APPLICATION RECEIVED, {formData.name.toUpperCase()}</h3>
                <p className="text-xs text-zinc-300 leading-relaxed max-w-md mx-auto">
                  Your physiological profile has been transmitted directly to Founder Vikram 'Maharaja' Singh. A senior coach will reach out to you via WhatsApp at <span className="text-amber-300 font-bold">{formData.phone}</span> within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-bold uppercase hover:text-white"
                >
                  Submit Another Profile
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
