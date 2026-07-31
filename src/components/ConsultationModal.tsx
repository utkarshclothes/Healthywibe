import React, { useState } from 'react';
import { Crown, Calendar, Clock, CheckCircle2, Send, X, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { addStoredLead } from '../utils/storage';

interface ConsultationModalProps {
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ onClose }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState('Tomorrow at 3:00 PM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('12-Week Fat Shred & Recomp');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      addStoredLead({
        id: "LEAD-" + Date.now().toString(36).toUpperCase(),
        name,
        email,
        phone: phone || "Not provided",
        goal: goal + ` (Call: ${selectedDate})`,
        experience: "VIP Strategy Call",
        budget: "VIP Coaching",
        status: "NEW",
        createdAt: new Date().toISOString()
      });
    }
    setStep(2);
    confetti({
      particleCount: 110,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-zinc-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl gold-glow">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-amber-400" />
            <span className="font-serif text-sm font-bold text-white">VIP 1-on-1 Strategy Call Booking</span>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 rounded-lg bg-zinc-900 border border-zinc-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 1 ? (
          <form onSubmit={handleBooking} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300">
              <strong className="block uppercase font-bold text-amber-400 mb-0.5">Complimentary 20-Min Assessment</strong>
              You will speak directly with Head Coach Vikram's team to evaluate your metabolic history and build a custom strategy.
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-300 block mb-1">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Vikram Malhotra"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-zinc-300 block mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="vikram@executive.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-300 block mb-1">WhatsApp Mobile *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-zinc-300 block mb-1">Preferred Time Window</label>
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:border-amber-400 focus:outline-none"
              >
                <option value="Tomorrow at 11:00 AM IST">Tomorrow at 11:00 AM IST</option>
                <option value="Tomorrow at 3:00 PM IST">Tomorrow at 3:00 PM IST</option>
                <option value="Tomorrow at 7:00 PM IST">Tomorrow at 7:00 PM IST</option>
                <option value="Day After Tomorrow at 4:00 PM IST">Day After Tomorrow at 4:00 PM IST</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider gold-glow hover:scale-105 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>CONFIRM RESERVED TIME SLOT</span>
            </button>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-serif text-white">STRATEGY CALL CONFIRMED</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Thank you, <strong className="text-white">{name}</strong>. Your strategy call has been reserved for <strong className="text-amber-300">{selectedDate}</strong>. We have dispatched a calendar invite to <strong className="text-amber-300">{email}</strong> and a WhatsApp confirmation message to <strong className="text-amber-300">{phone}</strong>.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
