import React, { useState } from 'react';
import { Crown, FileText, Code, Database, Server, CheckCircle2, Copy, Check } from 'lucide-react';

interface BrandDocsModalProps {
  onClose: () => void;
}

export const BrandDocsModal: React.FC<BrandDocsModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<'STRATEGY' | 'SITEMAP' | 'SCHEMA' | 'DEPLOYMENT'>('STRATEGY');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const dbSchemaCode = `
-- MAHRAJA SUPABASE POSTGRESQL SCHEMA --

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  goal VARCHAR(100),
  experience VARCHAR(50),
  budget VARCHAR(100),
  status VARCHAR(20) DEFAULT 'NEW',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  subtitle TEXT,
  category VARCHAR(50) NOT NULL,
  duration_weeks INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE transformations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name VARCHAR(255) NOT NULL,
  age INT,
  weight_before DECIMAL(5,2),
  weight_after DECIMAL(5,2),
  image_before TEXT,
  image_after TEXT,
  quote TEXT,
  verified BOOLEAN DEFAULT TRUE
);
`;

  const vercelConfigJson = `
{
  "version": 2,
  "builds": [
    { "src": "package.json", "use": "@vercel/next" }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "/$1" }
  ]
}
`;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-zinc-950 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl my-6 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-[#0A0A0E] border-b border-zinc-800 p-6 flex justify-between items-center sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">MAHRAJA enterprise Blueprint & Documentation</h3>
              <span className="text-xs text-amber-400 font-semibold">$50,000+ Brand Strategy, System Architecture & Deployment Config</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white text-xs font-bold uppercase"
          >
            Close
          </button>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex border-b border-zinc-800 bg-zinc-900/50 px-6 pt-3 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveSection('STRATEGY')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-t-lg transition-all ${
              activeSection === 'STRATEGY' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            1. Brand Strategy & Design System
          </button>
          <button
            onClick={() => setActiveSection('SITEMAP')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-t-lg transition-all ${
              activeSection === 'SITEMAP' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            2. Sitemap & UX Hierarchy
          </button>
          <button
            onClick={() => setActiveSection('SCHEMA')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-t-lg transition-all ${
              activeSection === 'SCHEMA' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            3. Database Schema (Supabase)
          </button>
          <button
            onClick={() => setActiveSection('DEPLOYMENT')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-t-lg transition-all ${
              activeSection === 'DEPLOYMENT' ? 'bg-amber-400 text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            4. GitHub & Vercel Config
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-zinc-300 leading-relaxed flex-1">
          
          {activeSection === 'STRATEGY' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
                <h4 className="text-sm font-bold font-serif text-white uppercase text-amber-300">Brand Strategy Overview</h4>
                <p className="mt-1">
                  <strong>Brand Name:</strong> MAHRAJA <br />
                  <strong>Industry:</strong> Luxury Fitness Coaching & Executive Metabolic Recomposition <br />
                  <strong>Target Audience:</strong> High-Net-Worth Executives, Entrepreneurs, Athletes & Busy Professionals (ages 18-45) <br />
                  <strong>Positioning:</strong> The $50,000+ Gold Standard in bespoke 1-on-1 athletic coaching, combining IFBB Pro mechanics, hormonal optimization, and VIP concierge oversight.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <h5 className="font-bold text-amber-400 text-xs uppercase">Color Palette Architecture</h5>
                  <ul className="space-y-1 text-zinc-400">
                    <li><strong className="text-white">Primary Dark:</strong> #08080A (Obsidian Black)</li>
                    <li><strong className="text-white">Gold Metallic Accent:</strong> #D4AF37 / #F5D061 / #AA7C11</li>
                    <li><strong className="text-white">Secondary Glass Panel:</strong> rgba(18, 18, 22, 0.7)</li>
                    <li><strong className="text-white">High Contrast Text:</strong> #FFFFFF & #F3F4F6</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <h5 className="font-bold text-amber-400 text-xs uppercase">Typography Hierarchy</h5>
                  <ul className="space-y-1 text-zinc-400">
                    <li><strong className="text-white">Headings:</strong> Cinzel (Regal Display Serif)</li>
                    <li><strong className="text-white">Body Text:</strong> Plus Jakarta Sans</li>
                    <li><strong className="text-white">Code/Metrics:</strong> Space Grotesk</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'SITEMAP' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-amber-400 uppercase">Complete Site Architecture</h4>
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2 font-mono text-[11px] text-zinc-300">
                <div>/ - Home Page (Hero, Live Stats, Founder Bio, Social Proof)</div>
                <div>├── #about - Founder Vikram Story & IFBB Credentials</div>
                <div>├── #programs - 5 Core Transformation Blueprints & Detail Modals</div>
                <div>├── #transformations - Interactive Before/After Split Comparison Slider</div>
                <div>├── #services - White-Glove VIP Services Breakdown</div>
                <div>├── #calculators - AI Macro, TDEE & Timeline Estimator Engine</div>
                <div>├── #pricing - Monthly, 12-Wk Transformation & VIP Tiers + Checkout</div>
                <div>├── #faq - Filterable Accordions & Search</div>
                <div>└── #contact - Lead Application Form, WhatsApp Link & Newsletter</div>
                <div>/admin - Executive Admin Control Dashboard</div>
                <div>/api/ai-coaching - Server-Side Gemini AI Metabolic Analysis</div>
                <div>/api/leads - Lead Application Ingestion Engine</div>
                <div>/api/subscribe - Newsletter Subscription API</div>
              </div>
            </div>
          )}

          {activeSection === 'SCHEMA' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold text-amber-400 uppercase">Supabase PostgreSQL Schema</h4>
                <button
                  onClick={() => handleCopy(dbSchemaCode)}
                  className="px-3 py-1 bg-amber-400 text-black font-bold rounded text-[10px] uppercase flex items-center gap-1"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>Copy SQL DDL</span>
                </button>
              </div>

              <pre className="p-4 rounded-2xl bg-black border border-zinc-800 text-amber-300 text-[11px] overflow-x-auto font-mono">
                {dbSchemaCode}
              </pre>
            </div>
          )}

          {activeSection === 'DEPLOYMENT' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-amber-400 uppercase">Vercel & GitHub Config</h4>
              <p className="text-zinc-400">
                This project is configured for direct zero-error deployment on Vercel and GitHub Actions CI/CD.
              </p>

              <div className="space-y-2">
                <span className="text-xs font-bold text-white block">vercel.json</span>
                <pre className="p-3 rounded-xl bg-black border border-zinc-800 text-amber-200 text-[11px] font-mono">
                  {vercelConfigJson}
                </pre>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
