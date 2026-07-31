import React, { useState } from 'react';
import { INITIAL_FAQS } from '../data/initialData';
import { Crown, HelpCircle, ChevronDown, Search, MessageSquare } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const categories = [
    { id: 'ALL', label: 'All FAQs' },
    { id: 'RESULTS', label: 'Results & Timeline' },
    { id: 'COACHING', label: 'Coaching Logistics' },
    { id: 'NUTRITION', label: 'Nutrition & Diets' },
    { id: 'PRICING', label: 'Pricing & Guarantee' },
  ];

  const filteredFaqs = INITIAL_FAQS.filter((f) => {
    const matchesCat = selectedCat === 'ALL' || f.category === selectedCat;
    const matchesSearch = f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="faq" className="py-24 relative bg-[#0A0A0E] border-t border-zinc-900 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/5 blur-[160px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
            EVERYTHING YOU NEED TO <span className="text-gold-gradient">KNOW</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Have questions before applying? Search or browse through our answers below.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto pt-4">
            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-7" />
            <input
              type="text"
              placeholder="Search questions (e.g. travel, guarantee, nutrition)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 focus:border-amber-400 focus:outline-none shadow-inner"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCat === cat.id
                    ? 'bg-amber-400 text-black shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-panel rounded-2xl border border-amber-500/15 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-zinc-900/50 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-white font-serif">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180 bg-amber-500/20 text-amber-300' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/60 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Prompt */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white font-serif">Have an unlisted custom question?</h4>
            <p className="text-xs text-zinc-400">Speak directly with Head Coach Vikram's team over WhatsApp.</p>
          </div>
          <a
            href="https://wa.me/919876543210?text=Hello%20MAHRAJA%20Coach,%20I%20have%20a%20specific%20question%20regarding%20my%20fitness%20goals."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold text-xs uppercase tracking-wider hover:bg-emerald-900/60 transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
