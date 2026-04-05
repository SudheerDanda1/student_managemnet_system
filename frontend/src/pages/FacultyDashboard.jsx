import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, Users, CalendarCheck, Sparkles, ChevronRight, Loader2, Award, Zap, TrendingUp, ShieldCheck, Activity, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const FacultyDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
        try {
            const { data } = await axios.get('http://localhost:8080/api/dashboard/summary');
            setStats(data);
        } catch (err) {
            toast.error('Analytic sync failed.');
        } finally {
            setLoading(false);
        }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
      <Loader2 className="animate-spin text-indigo-400" size={80} strokeWidth={1} />
      <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Syncing Professor Vault Nodes</p>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
      {/* Faculty Hero Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-16 mb-24 relative overflow-visible">
          <div className="max-w-3xl z-10 transition-all">
              <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center gap-2 bg-indigo-500/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400 border border-indigo-400/20 backdrop-blur-3xl">
                    <ShieldCheck size={14} className="animate-pulse" /> Authority Token Verified
                  </div>
                  <div className="flex items-center gap-2 bg-zinc-900 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 border border-zinc-800">
                    <Activity size={12} className="text-emerald-400" /> Module Cluster Stream
                  </div>
              </div>
              <h1 className="text-7xl lg:text-[10rem] font-black mb-10 leading-[0.85] tracking-tighter uppercase italic transition-all transform-gpu">
                Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400 animate-gradient-x">Oversight.</span>
              </h1>
              <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-indigo-400/30 pl-8">Manage institutional learning modules, authorize student assessments, and oversee participation clusters with clinical precision.</p>
              
              <div className="flex flex-wrap gap-6 items-center">
                  <button onClick={() => navigate('/faculty/attendance')} className="bg-indigo-500 text-white font-black px-12 py-6 rounded-2xl shadow-2xl shadow-indigo-500/20 hover:bg-white hover:text-black hover:-translate-y-2 transition-all cursor-pointer flex items-center gap-4 uppercase text-[11px] tracking-[0.3em] active:scale-95 group/btn">
                      Launch Register Node <ChevronRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                  <div className="px-8 py-5 bg-zinc-900 rounded-[2rem] border border-zinc-800 backdrop-blur-3xl flex items-center gap-4">
                      <Zap size={20} className="text-indigo-400 animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-300">Auth-Core Stream Live</span>
                  </div>
              </div>
          </div>
          
          <div className="relative group overflow-visible shrink-0 mx-auto lg:mx-0">
             <div className="absolute inset-0 bg-indigo-500/10 blur-[150px] rounded-full scale-150 animate-pulse"></div>
             <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] bg-zinc-900 rounded-[4rem] border border-zinc-800 relative shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] transform hover:rotate-3 transition-all duration-1000 p-10 flex flex-col items-center justify-center group/card overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-indigo-500 via-sky-500 to-indigo-500 animate-gradient-x"></div>
                <div className="flex flex-col items-center group/gpa relative z-10">
                    <Sparkles size={100} className="text-indigo-400 mb-8 opacity-20 filter grayscale group-hover/card:grayscale-0 group-hover/card:opacity-100 transition-all duration-700" />
                    <span className="text-[12px] font-black uppercase tracking-[0.6em] text-zinc-500 mb-4">Module Success Rate</span>
                    <span className="text-9xl lg:text-[11rem] font-black tracking-tighter text-white leading-none drop-shadow-2xl italic">94%</span>
                </div>
                <div className="absolute bottom-[-20px] left-[-20px] opacity-10">
                    <BookOpen size={200} />
                </div>
             </div>
          </div>
      </div>

      {/* Faculty Activity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <div onClick={() => navigate('/faculty/attendance')} className="bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 hover:shadow-2xl hover:shadow-indigo-400/5 transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-[450px] cursor-pointer ring-1 ring-zinc-800 group-hover:border-indigo-500/30">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-40 transition-opacity">
                  <CalendarCheck size={140} strokeWidth={1} className="text-indigo-400 rotate-12" />
              </div>
              <div className="relative z-10">
                  <div className="w-20 h-20 bg-indigo-500 text-white rounded-[1.8rem] flex items-center justify-center mb-8 shadow-2xl shadow-indigo-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                      <CalendarCheck size={36} />
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter italic uppercase mb-2">Presence</h3>
                  <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Verification Matrix</p>
              </div>
              <div className="relative z-10">
                  <div className="flex items-baseline gap-4 mb-10 translate-y-4">
                      <span className="text-8xl font-black text-white tabular-nums">{stats?.todaysAttendance?.present}</span>
                      <span className="text-2xl text-indigo-400 font-black opacity-40">ACTIVE</span>
                  </div>
                  <div className="flex items-center justify-between pt-8 border-t border-zinc-800">
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 flex items-center gap-2 group-hover:translate-x-2 transition-transform">Launch Node <ChevronRight size={14} /></span>
                      <div className="px-5 py-2 bg-black border border-zinc-800 rounded-xl text-[10px] font-black text-zinc-500 uppercase tracking-widest">Cluster 2026</div>
                  </div>
              </div>
          </div>

          <div onClick={() => navigate('/faculty/academics')} className="bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 hover:shadow-2xl hover:shadow-rose-400/5 transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-[450px] cursor-pointer ring-1 ring-zinc-800 group-hover:border-rose-500/30">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-40 transition-opacity">
                  <Award size={140} strokeWidth={1} className="text-rose-400 -rotate-12" />
              </div>
              <div className="relative z-10">
                  <div className="w-20 h-20 bg-rose-500 text-white rounded-[1.8rem] flex items-center justify-center mb-8 shadow-2xl shadow-rose-500/20 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700">
                      <Award size={36} />
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter italic uppercase mb-2">Marks</h3>
                  <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Outcome Evaluation</p>
              </div>
              <div className="relative z-10">
                  <div className="flex items-baseline gap-4 mb-10 translate-y-4">
                      <span className="text-8xl font-black text-white tabular-nums">1.2k</span>
                      <span className="text-2xl text-rose-400 font-black opacity-40">LEDGER</span>
                  </div>
                  <div className="flex items-center justify-between pt-8 border-t border-zinc-800">
                      <span className="text-[10px] font-black uppercase tracking-widest text-rose-400 flex items-center gap-2 group-hover:translate-x-2 transition-transform">Manage Portfolio <ChevronRight size={14} /></span>
                      <div className="px-5 py-2 bg-black border border-zinc-800 rounded-xl text-[10px] font-black text-zinc-500 uppercase tracking-widest italic">A-Grade Delta</div>
                  </div>
              </div>
          </div>

          <div className="bg-zinc-900/20 p-12 rounded-[4rem] border border-zinc-800 group relative overflow-hidden flex flex-col justify-between h-[450px] ring-1 ring-zinc-800 opacity-40 grayscale blur-[1px]">
              <div className="relative z-10">
                  <div className="w-20 h-20 bg-zinc-800 text-zinc-600 rounded-[1.8rem] flex items-center justify-center mb-8">
                      <Users size={36} />
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter italic uppercase mb-2 text-zinc-700">Archive</h3>
                  <p className="text-zinc-600 font-bold uppercase tracking-[0.3em] text-[10px]">Locked Repository</p>
              </div>
              <div className="relative z-10">
                  <div className="pt-8 border-t border-zinc-800">
                      <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-700 italic">Registry Locked</span>
                  </div>
              </div>
          </div>
      </div>

       {/* Sub-Header Logowheel style row */}
       <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000 mb-24">
            <div className="flex items-center gap-4">
                <Target size={44} />
                <span className="text-2xl font-black uppercase tracking-tighter italic lg:text-3xl">Module_Control</span>
            </div>
            <div className="flex items-center gap-4">
                <Pulse size={44} />
                <span className="text-2xl font-black uppercase tracking-tighter italic lg:text-3xl">HealthGuard.AI</span>
            </div>
            <div className="flex items-center gap-4">
                <ShieldCheck size={44} />
                <span className="text-2xl font-black uppercase tracking-tighter italic lg:text-3xl">Auth_Protocol</span>
            </div>
       </div>

      <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-500/5 blur-[180px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
    </div>
  );
};

export default FacultyDashboard;
