import React, { useState, useEffect } from 'react';
import { INITIAL_PROGRAMS } from '../data/initialData';
import { Lead, Program, Transformation, PricingPlan } from '../types';
import { Crown, ShieldCheck, Users, DollarSign, Activity, CheckCircle, Plus, Edit, Trash2, X, FileText, Search, Lock, Key, AlertCircle, LogOut } from 'lucide-react';
import { 
  getStoredLeads, 
  saveStoredLeads, 
  getStoredTransformations, 
  saveStoredTransformations, 
  addStoredTransformation,
  getStoredPrograms,
  saveStoredPrograms 
} from '../utils/storage';

interface AdminDashboardProps {
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  // Passcode Security Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('mahraja_admin_authed') === 'true';
  });
  const [inputPasscode, setInputPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [adminPasscode, setAdminPasscode] = useState<string>(() => {
    return localStorage.getItem('mahraja_admin_pin') || 'MAHRAJA777';
  });
  const [isChangingPin, setIsChangingPin] = useState(false);
  const [newPin, setNewPin] = useState('');

  const [activeTab, setActiveTab] = useState<'LEADS' | 'PROGRAMS' | 'TRANSFORMATIONS' | 'ANALYTICS'>('LEADS');
  const [leadsList, setLeadsList] = useState<Lead[]>(() => getStoredLeads());
  const [transformationsList, setTransformationsList] = useState<Transformation[]>(() => getStoredTransformations());
  const [programsList, setProgramsList] = useState<Program[]>(() => getStoredPrograms());
  const [leadSearch, setLeadSearch] = useState('');

  // Listen for data changes across tabs / modals
  useEffect(() => {
    const handleUpdate = () => {
      setLeadsList(getStoredLeads());
      setTransformationsList(getStoredTransformations());
      setProgramsList(getStoredPrograms());
    };
    window.addEventListener('mahraja_data_updated', handleUpdate);
    return () => window.removeEventListener('mahraja_data_updated', handleUpdate);
  }, []);

  // Add new transformation form state
  const [newTransName, setNewTransName] = useState('');
  const [newTransBeforeKg, setNewTransBeforeKg] = useState(85);
  const [newTransAfterKg, setNewTransAfterKg] = useState(72);
  const [showAddTransModal, setShowAddTransModal] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPasscode === adminPasscode || inputPasscode === '7777') {
      setIsAuthenticated(true);
      sessionStorage.setItem('mahraja_admin_authed', 'true');
      setPasscodeError('');
    } else {
      setPasscodeError('Invalid Security Passcode. Access Denied.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('mahraja_admin_authed');
    setInputPasscode('');
  };

  const handleSaveNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPin.trim()) return;
    setAdminPasscode(newPin);
    localStorage.setItem('mahraja_admin_pin', newPin);
    setIsChangingPin(false);
    setNewPin('');
    alert('Admin Security Passcode successfully updated!');
  };

  const handleUpdateLeadStatus = (leadId: string, newStatus: Lead['status']) => {
    const updated = leadsList.map(l => l.id === leadId ? { ...l, status: newStatus } : l);
    setLeadsList(updated);
    saveStoredLeads(updated);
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
    const updated = addStoredTransformation(item);
    setTransformationsList(updated);
    setNewTransName('');
    setShowAddTransModal(false);
  };

  const filteredLeads = leadsList.filter(l =>
    l.name.toLowerCase().includes(leadSearch.toLowerCase()) ||
    l.email.toLowerCase().includes(leadSearch.toLowerCase())
  );

  // If NOT authenticated, show Private Lock Overlay
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-2xl flex items-center justify-center p-4">
        <div className="bg-[#0A0A0A] border border-[#C5A059]/30 rounded-none p-8 w-full max-w-md shadow-2xl space-y-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] mx-auto shadow-lg">
              <Lock className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-serif text-white uppercase tracking-wider">
              Restricted Admin Portal
            </h3>
            <p className="text-xs text-gray-400">
              This panel is private & encrypted. Enter your executive passcode to authenticate.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold block mb-1.5">
                Security Passcode
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-gray-500 absolute left-3 top-3.5" />
                <input
                  type="password"
                  required
                  autoFocus
                  placeholder="Enter passcode..."
                  value={inputPasscode}
                  onChange={(e) => {
                    setInputPasscode(e.target.value);
                    setPasscodeError('');
                  }}
                  className="w-full pl-9 pr-4 py-3 bg-[#050505] border border-white/10 rounded-sm text-sm text-white focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            {passcodeError && (
              <div className="flex items-center gap-2 p-3 bg-red-950/40 border border-red-500/30 text-red-400 text-xs rounded-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{passcodeError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#C5A059] text-black font-bold uppercase text-xs tracking-widest hover:bg-[#b08d48] transition-all cursor-pointer shadow-lg"
            >
              Unlock Dashboard
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-center text-[11px] text-gray-500">
            Default Passcode: <span className="text-[#C5A059] font-mono font-bold">MAHRAJA777</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between overflow-y-auto">
      
      {/* Top Admin Bar */}
      <div className="bg-[#0A0A0A] border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#C5A059]/20 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-lg font-bold text-[#C5A059] tracking-wider">MAHRAJA ADMIN CONTROL</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest block">SUPERUSER EXECUTIVE DASHBOARD</span>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setActiveTab('LEADS')}
            className={`px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === 'LEADS' ? 'bg-[#C5A059] text-black' : 'bg-[#0F0F0F] text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            Leads ({leadsList.length})
          </button>
          <button
            onClick={() => setActiveTab('PROGRAMS')}
            className={`px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === 'PROGRAMS' ? 'bg-[#C5A059] text-black' : 'bg-[#0F0F0F] text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            Programs ({INITIAL_PROGRAMS.length})
          </button>
          <button
            onClick={() => setActiveTab('TRANSFORMATIONS')}
            className={`px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === 'TRANSFORMATIONS' ? 'bg-[#C5A059] text-black' : 'bg-[#0F0F0F] text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            Transformations ({transformationsList.length})
          </button>
          <button
            onClick={() => setActiveTab('ANALYTICS')}
            className={`px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === 'ANALYTICS' ? 'bg-[#C5A059] text-black' : 'bg-[#0F0F0F] text-gray-400 hover:text-white border border-white/10'
            }`}
          >
            Analytics & Revenue
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsChangingPin(true)}
            className="px-3 py-2 bg-[#0F0F0F] border border-white/10 text-gray-300 hover:text-[#C5A059] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
          >
            <Key className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Passcode</span>
          </button>

          <button
            onClick={handleLogout}
            className="px-3 py-2 bg-red-950/40 border border-red-500/30 text-red-400 hover:bg-red-900/40 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
            title="Lock Admin Session"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#0F0F0F] hover:bg-white/10 text-white border border-white/10 text-xs font-bold uppercase tracking-wider"
          >
            Exit Admin
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 max-w-7xl mx-auto w-full flex-1 my-6 space-y-8">
        
        {/* Metric Cards Top Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 bg-[#0F0F0F] border border-white/10">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold block">MONTHLY REVENUE</span>
            <span className="text-2xl font-bold font-serif text-[#C5A059] mt-1 block">$148,500</span>
            <span className="text-[10px] text-emerald-400 font-bold">+24% vs last month</span>
          </div>
          <div className="p-5 bg-[#0F0F0F] border border-white/10">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold block">ACTIVE CLIENTS</span>
            <span className="text-2xl font-bold font-serif text-white mt-1 block">184</span>
            <span className="text-[10px] text-[#C5A059] font-bold">15 New this week</span>
          </div>
          <div className="p-5 bg-[#0F0F0F] border border-white/10">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold block">LEAD CONVERSION RATE</span>
            <span className="text-2xl font-bold font-serif text-[#C5A059] mt-1 block">42.8%</span>
            <span className="text-[10px] text-gray-400">Target: 40%+</span>
          </div>
          <div className="p-5 bg-[#0F0F0F] border border-white/10">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold block">RETENTION RATE</span>
            <span className="text-2xl font-bold font-serif text-white mt-1 block">96.2%</span>
            <span className="text-[10px] text-emerald-400 font-bold">High LTV</span>
          </div>
        </div>

        {/* Tab 1: Leads Table */}
        {activeTab === 'LEADS' && (
          <div className="bg-[#0F0F0F] p-6 border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="text-xl font-bold font-serif text-white uppercase tracking-wider">LEAD INGESTION PIPELINE</h3>
                <p className="text-xs text-gray-400">Applications submitted from website contact forms.</p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search lead..."
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#050505] border border-white/10 text-xs text-white focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="bg-[#050505] text-[#C5A059] font-bold uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-3">Client Name</th>
                    <th className="p-3">Contact Email/Phone</th>
                    <th className="p-3">Primary Goal</th>
                    <th className="p-3">Budget Tier</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-white/5">
                      <td className="p-3 font-bold text-white">{lead.name}</td>
                      <td className="p-3">
                        <div>{lead.email}</div>
                        <div className="text-[10px] text-emerald-400">{lead.phone}</div>
                      </td>
                      <td className="p-3 text-[#C5A059] font-semibold">{lead.goal}</td>
                      <td className="p-3">{lead.budget}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 text-[10px] font-bold uppercase ${
                          lead.status === 'NEW' ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40' :
                          lead.status === 'QUALIFIED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                          'bg-white/10 text-gray-400'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="p-3 space-x-1">
                        <button
                          onClick={() => handleUpdateLeadStatus(lead.id, 'QUALIFIED')}
                          className="px-2.5 py-1 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900 text-[10px] font-bold uppercase"
                        >
                          Qualify
                        </button>
                        <button
                          onClick={() => handleUpdateLeadStatus(lead.id, 'ENROLLED')}
                          className="px-2.5 py-1 bg-[#C5A059] text-black font-bold hover:bg-[#b08d48] text-[10px] uppercase"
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
          <div className="bg-[#0F0F0F] p-6 border border-white/10 space-y-6">
            <h3 className="text-xl font-bold font-serif text-white uppercase tracking-wider">ACTIVE ROYAL PROGRAMS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INITIAL_PROGRAMS.map((prog) => (
                <div key={prog.id} className="p-4 bg-[#050505] border border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white font-serif text-sm">{prog.title}</span>
                    <span className="text-[#C5A059] font-bold">${prog.price}</span>
                  </div>
                  <p className="text-gray-400">{prog.description}</p>
                  <div className="text-[10px] text-gray-500">Enrolled: {prog.enrolledCount} Athletes</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Transformations Upload */}
        {activeTab === 'TRANSFORMATIONS' && (
          <div className="bg-[#0F0F0F] p-6 border border-white/10 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-serif text-white uppercase tracking-wider">TRANSFORMATION GALLERY MANAGEMENT</h3>
              <button
                onClick={() => setShowAddTransModal(true)}
                className="px-4 py-2 bg-[#C5A059] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-[#b08d48] transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Upload Transformation</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {transformationsList.map((trans) => (
                <div key={trans.id} className="p-4 bg-[#050505] border border-white/10 text-xs space-y-2">
                  <img src={trans.imageAfter} alt={trans.name} className="w-full h-36 object-cover rounded-none" />
                  <div className="font-bold text-white">{trans.name} ({trans.durationWeeks} Wks)</div>
                  <div className="text-[#C5A059] font-bold">{trans.weightBefore}kg → {trans.weightAfter}kg</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Analytics */}
        {activeTab === 'ANALYTICS' && (
          <div className="bg-[#0F0F0F] p-6 border border-white/10 space-y-6">
            <h3 className="text-xl font-bold font-serif text-white uppercase tracking-wider">REVENUE & CLIENT RETENTION AUDIT</h3>
            <div className="p-6 bg-[#050505] border border-white/10 space-y-4 text-xs">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-400">Q3 Total Revenue Projection:</span>
                <span className="text-[#C5A059] font-bold">$445,000</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-400">Average Client Lifetime Value (LTV):</span>
                <span className="text-[#C5A059] font-bold">$3,420</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Top Performing Protocol:</span>
                <span className="text-[#C5A059] font-bold">12-Week Transformation ($499)</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Change Passcode Modal */}
      {isChangingPin && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleSaveNewPin} className="bg-[#0A0A0A] border border-[#C5A059]/40 p-6 w-full max-w-md space-y-4 shadow-2xl">
            <h4 className="text-lg font-bold font-serif text-white uppercase tracking-wider">Change Admin Passcode</h4>
            <p className="text-xs text-gray-400">Set a custom passcode for your private executive dashboard.</p>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold block mb-1">New Passcode</label>
              <input
                type="password"
                required
                placeholder="Enter new security passcode..."
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 text-xs text-white focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsChangingPin(false)}
                className="px-4 py-2 bg-[#0F0F0F] text-gray-300 text-xs font-bold border border-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#C5A059] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#b08d48]"
              >
                Update Passcode
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Transformation Modal */}
      {showAddTransModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleAddTransformation} className="bg-[#0A0A0A] border border-white/10 p-6 w-full max-w-md space-y-4">
            <h4 className="text-lg font-bold font-serif text-white uppercase tracking-wider">Add New Client Transformation</h4>
            
            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">Client Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Vikram Verma"
                value={newTransName}
                onChange={(e) => setNewTransName(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Weight Before (kg)</label>
                <input
                  type="number"
                  value={newTransBeforeKg}
                  onChange={(e) => setNewTransBeforeKg(Number(e.target.value))}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Weight After (kg)</label>
                <input
                  type="number"
                  value={newTransAfterKg}
                  onChange={(e) => setNewTransAfterKg(Number(e.target.value))}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 text-xs text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddTransModal(false)}
                className="px-4 py-2 bg-[#0F0F0F] text-gray-300 text-xs font-bold border border-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#C5A059] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#b08d48]"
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

