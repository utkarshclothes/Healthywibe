import React, { useState } from 'react';
import { INITIAL_LEADS, INITIAL_PROGRAMS, INITIAL_TRANSFORMATIONS, INITIAL_PRICING } from '../data/initialData';
import { Lead, Program, Transformation, PricingPlan } from '../types';
import { Crown, ShieldCheck, Users, DollarSign, Activity, CheckCircle, Plus, Edit, Trash2, X, FileText, Search } from 'lucide-react';

interface AdminDashboardProps {
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'LEADS' | 'PROGRAMS' | 'TRANSFORMATIONS' | 'ANALYTICS'>('LEADS');
  const [leadsList, setLeadsList] = useState<Lead[]>(INITIAL_LEADS);
  const [transformationsList, setTransformationsList] = useState<Transformation[]>(INITIAL_TRANSFORMATIONS);
  const [leadSearch, setLeadSearch] = useState('');

  // Add new transformation form state
  const [newTransName, setNewTransName] = useState('');
  const [newTransBeforeKg, setNewTransBeforeKg] = useState(85);
  const [newTransAfterKg, setNewTransAfterKg] = useState(72);
  const [showAddTransModal, setShowAddTransModal] = useState(false);

  const handleUpdateLeadStatus = (leadId: string, newStatus: Lead['status']) => {
    setLeadsList(leadsList.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const handleAddTransformation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTransName) return;
    const item: Transformation = {
      id: 'trans-' + Date.now(),
      name: newTransName,
      age: 32,
      profession: 'Executive Client',
      category: 'FAT_LOSS',
      durationWeeks: 12,
      weightBefore: newTransBeforeKg,
      weightAfter: newTransAfterKg,
      bodyFatBefore: 24,
      bodyFatAfter: 12,
      imageBefore: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80',
      imageAfter: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
      quote: 'Exceptional 12-week transformation protocol under Maharaja coaching.',
      rating: 5,
      verified: true
    };
    setTransformationsList([item, ...transformationsList]);
    setNewTransName('');
    setShowAddTransModal(false);
  };

  const filteredLeads = leadsList.filter(l =>
    l.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
    l.email.toLowerCase().includes(leadSearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col justify-between overflow-y-auto">
      
      {/* Top Admin Bar */}
      <div className="bg-[#0A0A0E] border-b border-amber-500/30 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-lg font-black text-gold-gradient">MAHRAJA ADMIN CONTROL</span>
            <span className="text-[10px] text-zinc-400 uppercase tracking-widest block">SUPERUSER EXECUTIVE DASHBOARD</span>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setActiveTab('LEADS')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'LEADS' ? 'bg-amber-400 text-black' : 'bg-zinc-900 text-zinc-400'
            }`}
          >
            Leads ({leadsList.length})
          </button>
          <button
            onClick={() => setActiveTab('PROGRAMS')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'PROGRAMS' ? 'bg-amber-400 text-black' : 'bg-zinc-900 text-zinc-400'
            }`}
          >
            Programs ({INITIAL_PROGRAMS.length})
          </button>
          <button
            onClick={() => setActiveTab('TRANSFORMATIONS')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'TRANSFORMATIONS' ? 'bg-amber-400 text-black' : 'bg-zinc-900 text-zinc-400'
            }`}
          >
            Transformations ({transformationsList.length})
          </button>
          <button
            onClick={() => setActiveTab('ANALYTICS')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'ANALYTICS' ? 'bg-amber-400 text-black' : 'bg-zinc-900 text-zinc-400'
            }`}
          >
            Analytics & Revenue
          </button>
        </div>

        <button
          onClick={onClose}
          className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold uppercase"
        >
          Exit Admin
        </button>
      </div>

      {/* Main Content Area */}
      <div className="p-6 max-w-7xl mx-auto w-full flex-1 my-6 space-y-8">
        
        {/* Metric Cards Top Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl glass-panel border border-amber-500/20">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold block">MONTHLY REVENUE</span>
            <span className="text-2xl font-black font-serif text-gold-gradient mt-1 block">$148,500</span>
            <span className="text-[10px] text-emerald-400 font-bold">+24% vs last month</span>
          </div>
          <div className="p-5 rounded-2xl glass-panel border border-amber-500/20">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold block">ACTIVE CLIENTS</span>
            <span className="text-2xl font-black font-serif text-white mt-1 block">184</span>
            <span className="text-[10px] text-amber-300 font-bold">15 New this week</span>
          </div>
          <div className="p-5 rounded-2xl glass-panel border border-amber-500/20">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold block">LEAD CONVERSION RATE</span>
            <span className="text-2xl font-black font-serif text-gold-gradient mt-1 block">42.8%</span>
            <span className="text-[10px] text-zinc-400">Target: 40%+</span>
          </div>
          <div className="p-5 rounded-2xl glass-panel border border-amber-500/20">
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold block">RETENTION RATE</span>
            <span className="text-2xl font-black font-serif text-white mt-1 block">96.2%</span>
            <span className="text-[10px] text-emerald-400 font-bold">High LTV</span>
          </div>
        </div>

        {/* Tab 1: Leads Table */}
        {activeTab === 'LEADS' && (
          <div className="glass-panel p-6 rounded-3xl border border-amber-500/20 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="text-xl font-bold font-serif text-white">LEAD INGESTION PIPELINE</h3>
                <p className="text-xs text-zinc-400">Applications submitted from website contact forms.</p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search lead..."
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-zinc-300">
                <thead className="bg-zinc-900 text-amber-400 font-bold uppercase tracking-wider border-b border-zinc-800">
                  <tr>
                    <th className="p-3">Client Name</th>
                    <th className="p-3">Contact Email/Phone</th>
                    <th className="p-3">Primary Goal</th>
                    <th className="p-3">Budget Tier</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-zinc-900/50">
                      <td className="p-3 font-bold text-white">{lead.name}</td>
                      <td className="p-3">
                        <div>{lead.email}</div>
                        <div className="text-[10px] text-emerald-400">{lead.phone}</div>
                      </td>
                      <td className="p-3 text-amber-300 font-semibold">{lead.goal}</td>
                      <td className="p-3">{lead.budget}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${
                          lead.status === 'NEW' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                          lead.status === 'QUALIFIED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                          'bg-zinc-800 text-zinc-400'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="p-3 space-x-1">
                        <button
                          onClick={() => handleUpdateLeadStatus(lead.id, 'QUALIFIED')}
                          className="px-2 py-1 bg-emerald-950 text-emerald-300 rounded hover:bg-emerald-900 text-[10px]"
                        >
                          Qualify
                        </button>
                        <button
                          onClick={() => handleUpdateLeadStatus(lead.id, 'ENROLLED')}
                          className="px-2 py-1 bg-amber-500 text-black font-bold rounded hover:bg-amber-400 text-[10px]"
                        >
                          Enroll
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Programs Editor */}
        {activeTab === 'PROGRAMS' && (
          <div className="glass-panel p-6 rounded-3xl border border-amber-500/20 space-y-6">
            <h3 className="text-xl font-bold font-serif text-white">ACTIVE ROYAL PROGRAMS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INITIAL_PROGRAMS.map((prog) => (
                <div key={prog.id} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white font-serif text-sm">{prog.title}</span>
                    <span className="text-amber-400 font-bold">${prog.price}</span>
                  </div>
                  <p className="text-zinc-400">{prog.description}</p>
                  <div className="text-[10px] text-zinc-500">Enrolled: {prog.enrolledCount} Athletes</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Transformations Upload */}
        {activeTab === 'TRANSFORMATIONS' && (
          <div className="glass-panel p-6 rounded-3xl border border-amber-500/20 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-serif text-white">TRANSFORMATION GALLERY MANAGEMENT</h3>
              <button
                onClick={() => setShowAddTransModal(true)}
                className="px-4 py-2 rounded-xl bg-amber-400 text-black font-bold text-xs uppercase flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Upload Transformation</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {transformationsList.map((trans) => (
                <div key={trans.id} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                  <img src={trans.imageAfter} alt={trans.name} className="w-full h-36 object-cover rounded-lg" />
                  <div className="font-bold text-white">{trans.name} ({trans.durationWeeks} Wks)</div>
                  <div className="text-amber-300">{trans.weightBefore}kg → {trans.weightAfter}kg</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Analytics */}
        {activeTab === 'ANALYTICS' && (
          <div className="glass-panel p-6 rounded-3xl border border-amber-500/20 space-y-6">
            <h3 className="text-xl font-bold font-serif text-white">REVENUE & CLIENT RETENTION AUDIT</h3>
            <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4 text-xs">
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Q3 Total Revenue Projection:</span>
                <span className="text-amber-400 font-bold">$445,000</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Average Client Lifetime Value (LTV):</span>
                <span className="text-amber-400 font-bold">$3,420</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Top Performing Protocol:</span>
                <span className="text-amber-400 font-bold">12-Week Transformation ($499)</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Add Transformation Modal */}
      {showAddTransModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleAddTransformation} className="bg-zinc-950 border border-amber-500/30 rounded-2xl p-6 w-full max-w-md space-y-4">
            <h4 className="text-lg font-bold font-serif text-white">Add New Client Transformation</h4>
            
            <div>
              <label className="text-xs font-bold text-zinc-300 block mb-1">Client Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Vikram Verma"
                value={newTransName}
                onChange={(e) => setNewTransName(e.target.value)}
                className="w-full p-2.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-zinc-300 block mb-1">Weight Before (kg)</label>
                <input
                  type="number"
                  value={newTransBeforeKg}
                  onChange={(e) => setNewTransBeforeKg(Number(e.target.value))}
                  className="w-full p-2.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-zinc-300 block mb-1">Weight After (kg)</label>
                <input
                  type="number"
                  value={newTransAfterKg}
                  onChange={(e) => setNewTransAfterKg(Number(e.target.value))}
                  className="w-full p-2.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddTransModal(false)}
                className="px-4 py-2 rounded bg-zinc-800 text-zinc-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-amber-400 text-black text-xs font-bold uppercase"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
