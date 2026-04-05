import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, BookOpen, CreditCard, UserCheck, Loader2, Sparkles, TrendingUp, ShieldCheck, Zap, ChevronRight, Activity, ArrowUpRight, Target, Activity as Pulse } from 'lucide-react';
import { toast } from 'react-toastify';

const StatCard = ({ title, value, icon: Icon, colorClass, trend, label, primary = false }) => (
  <div className={`p-12 rounded-[3.5rem] border transition-all duration-1000 group relative overflow-hidden flex flex-col justify-between h-[380px] ${
      primary ? 'bg-zinc-900 border-lime-400/20 shadow-2xl shadow-lime-400/5 hover:-translate-y-4' : 'bg-zinc-900/40 border-zinc-800 hover:bg-zinc-900 hover:-translate-y-3'
  }`}>
    <div className="relative z-10 flex items-center justify-between">
      <div className={`p-6 rounded-[1.8rem] transition-all group-hover:scale-110 group-hover:rotate-6 shadow-2xl ${colorClass}`}>
        <Icon size={32} />
      </div>
      <div className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 backdrop-blur-md border ${
          trend === 'up' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-lime-400/10 text-lime-400 border-lime-400/20'
      }`}>
         {trend === 'up' ? <ArrowUpRight size={12} /> : <Pulse size={12} />} {label}
      </div>
    </div>
    
    <div className="relative z-10">
      <p className="text-[10px] font-black text-zinc-500 mb-2 uppercase tracking-[0.4em] italic">{title}</p>
      <h3 className="text-6xl font-black text-white tracking-tighter tabular-nums mb-3 italic">{value}</h3>
    </div>

    <div className="absolute bottom-[-30px] right-[-30px] opacity-10 group-hover:opacity-30 transition-opacity transform rotate-12">
        <Icon size={180} />
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get('http://localhost:8080/api/dashboard/summary');
        setStats(data);
      } catch (error) {
        toast.error('Analytic sync failed.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
      <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
      <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Synchronizing Global Command nodes</p>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
      {/* Admin Hero Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-16 mb-24 relative overflow-visible">
          <div className="max-w-3xl z-10">
              <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center gap-2 bg-lime-400/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl">
                    <ShieldCheck size={14} className="animate-pulse" /> Command Level Verified
                  </div>
                  <div className="flex items-center gap-2 bg-zinc-900 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 border border-zinc-800">
                    <Activity size={12} className="text-amber-400" /> Global Health Optimal
                  </div>
              </div>
              <h1 className="text-7xl lg:text-[10rem] font-black mb-10 leading-[0.85] tracking-tighter uppercase italic transition-all transform-gpu">
                Centralized <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">Authority.</span>
              </h1>
              <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-lime-400/30 pl-8">Real-time analytical mapping and institutional oversight metrics streamed from the centralized management clusters.</p>
              
              <div className="flex flex-wrap gap-6 items-center">
                  <button className="bg-lime-400 text-black font-black px-12 py-6 rounded-2xl shadow-2xl shadow-lime-400/20 hover:bg-white hover:-translate-y-2 transition-all cursor-pointer flex items-center gap-4 uppercase text-[11px] tracking-[0.3em] active:scale-95 group/btn">
                      System Configuration <ChevronRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                  <div className="px-8 py-5 bg-zinc-900 rounded-[2rem] border border-zinc-800 backdrop-blur-3xl flex items-center gap-4">
                      <Pulse size={20} className="text-lime-400 animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-300">Live Telemetry Active</span>
                  </div>
              </div>
          </div>
          
          <div className="hidden lg:flex flex-col items-center gap-6 relative group overflow-visible">
              <div className="absolute inset-0 bg-lime-400/10 blur-[150px] scale-150 animate-pulse"></div>
              <div className="w-[380px] h-[380px] rounded-full border-[20px] border-zinc-900 flex items-center justify-center relative shadow-[0_60px_100px_rgba(0,0,0,0.8)] bg-black/50 backdrop-blur-2xl">
                    <div className="absolute inset-[-10px] border-[10px] border-lime-400 rounded-full border-t-transparent animate-spin-slow opacity-60"></div>
                    <div className="flex flex-col items-center group-hover:scale-110 transition-transform duration-1000">
                        <span className="text-8xl font-black italic tracking-tighter text-white">99%</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-lime-400 mt-2">Network Uptime</span>
                    </div>
              </div>
          </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        <StatCard title="Enrollment Hub" value={stats.totalStudents} icon={Users} colorClass="bg-lime-400 text-black" trend="up" label="+12% Delta" primary={true} />
        <StatCard title="Faculty Cluster" value={stats.totalFaculty} icon={Target} colorClass="bg-zinc-800 text-white" trend="stable" label="Optimal" />
        <StatCard title="Fiscal Archive" value={`₹${stats.collectedFees.toLocaleString()}`} icon={CreditCard} colorClass="bg-zinc-800 text-white" trend="up" label="+₹42.5k" />
        <StatCard title="Live Presence" value={stats.todaysAttendance.present} icon={UserCheck} colorClass="bg-zinc-800 text-white" trend="live" label="Sync Active" />
      </div>

      {/* Action Suite (ZeeFrames Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-24">
           <div className="bg-zinc-900/40 p-14 rounded-[4rem] border border-zinc-800 relative overflow-hidden group hover:bg-zinc-900 transition-all duration-700 h-[480px] flex flex-col justify-between">
                <div className="relative z-10">
                    <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic mb-10 flex items-center gap-6">
                        <TrendingUp className="text-lime-400" size={44} /> Command Nodes
                    </h2>
                    <div className="grid grid-cols-2 gap-6 relative z-10">
                        <button className="flex flex-col items-start p-10 bg-black border border-zinc-800 rounded-[2.5rem] hover:border-lime-400/40 hover:shadow-2xl hover:shadow-lime-400/5 transition-all group/action cursor-pointer">
                            <div className="w-16 h-16 bg-zinc-900 text-lime-400 rounded-2xl flex items-center justify-center mb-6 group-hover/action:scale-110 group-hover/action:rotate-6 transition-all shadow-xl">
                                <Users size={32} />
                            </div>
                            <span className="font-black text-white uppercase tracking-tighter text-2xl italic">Identity Hub</span>
                            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-3 transition-colors group-hover/action:text-lime-400">Initialize New Persona</span>
                        </button>
                        <button className="flex flex-col items-start p-10 bg-black border border-zinc-800 rounded-[2.5rem] hover:border-emerald-400/40 hover:shadow-2xl hover:shadow-emerald-400/5 transition-all group/action cursor-pointer">
                            <div className="w-16 h-16 bg-zinc-900 text-emerald-400 rounded-2xl flex items-center justify-center mb-6 group-hover/action:scale-110 group-hover/action:-rotate-6 transition-all shadow-xl">
                                <CreditCard size={32} />
                            </div>
                            <span className="font-black text-white uppercase tracking-tighter text-2xl italic">Fiscal Ledger</span>
                            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-3 transition-colors group-hover/action:text-emerald-400">Authorize Settlements</span>
                        </button>
                    </div>
                </div>
                <div className="absolute top-0 right-0 p-14 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Pulse size={200} />
                </div>
           </div>

           <div className="bg-zinc-900 p-14 rounded-[4rem] border border-zinc-800 relative overflow-hidden group h-[480px] shadow-[0_60px_100px_rgba(0,0,0,0.5)]">
                <div className="relative z-10">
                    <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic mb-12 flex items-center gap-6">
                        <Pulse size={44} className="text-lime-400" /> Dynamic Health
                    </h2>
                    <div className="space-y-10">
                        {[
                            { label: 'Registry Core', val: 'Optimized', icon: <ShieldCheck size={24} />, color: 'text-lime-400' },
                            { label: 'Auth Stack', val: 'Secure_Node', icon: <Zap size={24} />, color: 'text-amber-400' },
                            { label: 'Financial Interconnect', val: 'Authorizing', icon: <Activity size={24} />, color: 'text-emerald-400' }
                        ].map((node, i) => (
                            <div key={i} className="flex justify-between items-center group/node">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-black rounded-2xl border border-zinc-800 flex items-center justify-center text-zinc-600 group-hover/node:border-white transition-all">
                                        {node.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-1">{node.label}</span>
                                        <span className="text-xl font-bold text-white group-hover/node:translate-x-1 transition-transform tracking-tight">{node.val}</span>
                                    </div>
                                </div>
                                <div className={`px-5 py-2 rounded-xl bg-${node.color.split('-')[1]}-500/10 ${node.color} text-[10px] font-black uppercase tracking-widest border border-current opacity-60`}>ACTIVE</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-lime-400/5 blur-[120px] rounded-full pointer-events-none"></div>
           </div>
      </div>

       {/* Footer Branding style Logos */}
       <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000 mb-24">
            <div className="flex items-center gap-4">
                <Activity size={44} />
                <span className="text-2xl font-black uppercase tracking-tighter italic">AlphaControl</span>
            </div>
            <div className="flex items-center gap-4">
                <ShieldCheck size={44} />
                <span className="text-2xl font-black uppercase tracking-tighter italic">VaultShield_AI</span>
            </div>
            <div className="flex items-center gap-4">
                <Users size={44} />
                <span className="text-2xl font-black uppercase tracking-tighter italic">PersonaNodes</span>
            </div>
       </div>

      <div className="fixed top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-lime-400/5 blur-[180px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
    </div>
  );
};

export default AdminDashboard;
