import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FileText, CalendarCheck, CreditCard, ChevronRight, Loader2, Sparkles, Trophy, Zap, ShieldCheck, TrendingUp, BadgeCheck, Activity, GraduationCap, ArrowUpRight, Target } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data: profile } = await axios.get(`http://localhost:8080/api/students/email/${user.email}`);
        
        if (!profile || !profile.id) {
            throw new Error("Identity record incomplete");
        }

        const [attendanceRes, feesRes, marksRes] = await Promise.allSettled([
            axios.get(`http://localhost:8080/api/attendance/${profile.id}`),
            axios.get(`http://localhost:8080/api/fees/${profile.id}`),
            axios.get(`http://localhost:8080/api/marks/${profile.id}`)
        ]);

        const attendance = attendanceRes.status === 'fulfilled' ? attendanceRes.value.data : [];
        const fees = feesRes.status === 'fulfilled' ? feesRes.value.data : [];
        const marks = marksRes.status === 'fulfilled' ? marksRes.value.data : [];

        const total = attendance.length;
        const present = attendance.filter(a => a.status === 'Present').length;
        const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 100;

        const marksList = marks.map(m => m.marks);
        const latestMark = marksList.length > 0 ? marksList[marksList.length - 1] : null;
        const gpa = marksList.length > 0 ? (marksList.reduce((a, b) => a + b, 0) / (marksList.length * 100) * 4).toFixed(1) : "0.0";
        const feeStatus = fees.some(f => f.status === 'Pending') ? 'Pending' : 'Paid';

        setData({
          profile,
          attendanceRate,
          latestMark,
          feeStatus,
          gpa
        });
      } catch (err) {
        toast.error('Identity sync threshold not met.');
      } finally {
        setLoading(false);
      }
    };
    if (user?.email) fetchDashboardData();
  }, [user]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
      <div className="relative group">
          <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
          <div className="absolute inset-0 bg-lime-400/20 rounded-full blur-3xl animate-pulse"></div>
      </div>
      <div className="flex flex-col items-center gap-2">
          <p className="font-black uppercase tracking-[0.5em] text-[10px] text-lime-400 animate-pulse">Initializing Digital Persona</p>
          <div className="text-[8px] text-zinc-500 uppercase tracking-widest flex items-center gap-2">
              <Zap size={8} className="text-lime-400" /> Neural Link Handshake Stable
          </div>
      </div>
    </div>
  );

  if (!data) return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#0a0a0a] p-10 text-center border-2 border-dashed border-zinc-900 rounded-[3rem] m-6 animate-in zoom-in duration-700">
        <div className="w-32 h-32 bg-zinc-900 rounded-[2.5rem] flex items-center justify-center mb-10 border border-zinc-800 shadow-2xl group relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-lime-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <Sparkles size={56} className="text-zinc-700 group-hover:text-lime-400 group-hover:rotate-12 transition-all duration-700" />
        </div>
        <h2 className="text-4xl font-black text-white tracking-tighter uppercase mb-6 italic">Identity Sync Nullified</h2>
        <p className="text-zinc-500 font-bold uppercase tracking-[0.15em] text-xs max-w-sm mx-auto leading-relaxed mb-12 opacity-80">Execution halted. We could not verify a persistent identity handshake within the institutional cluster.</p>
        <button onClick={() => window.location.reload()} className="px-14 py-6 bg-lime-400 text-black rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-all active:scale-95 shadow-[0_20px_60px_rgba(163,230,53,0.3)] cursor-pointer">Re-verify Protocol</button>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
      {/* Hero Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-16 mb-24 relative">
          <div className="max-w-3xl z-10 transition-all">
              <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center gap-2 bg-lime-400/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl">
                    <ShieldCheck size={14} className="animate-pulse" /> Platform Access Verified
                  </div>
                  <div className="flex items-center gap-2 bg-zinc-900 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 border border-zinc-800">
                    <Activity size={12} className="text-indigo-400" /> Live Logic Stream
                  </div>
              </div>
              <h1 className="text-7xl lg:text-9xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic transition-all transform-gpu">
                Intelligence in <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400 animate-gradient-x">Every Step.</span>
              </h1>
              <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-lime-400/30 pl-8">Your institutional performance telemetry, visualized through a lens of clinical precision and digital excellence.</p>
              
              <div className="flex flex-wrap gap-6 items-center">
                  <button className="bg-lime-400 text-black font-black px-12 py-6 rounded-2xl shadow-2xl shadow-lime-400/20 hover:bg-white hover:-translate-y-2 transition-all cursor-pointer flex items-center gap-4 uppercase text-[11px] tracking-[0.3em] active:scale-95 group/btn">
                      Sync Module Profile <ChevronRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                  <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => <div key={i} className="w-12 h-12 rounded-2xl bg-zinc-900 border-2 border-[#0a0a0a] flex items-center justify-center font-black text-[10px] text-zinc-500 ring-1 ring-zinc-800">M{i}</div>)}
                  </div>
                  <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest ml-2">Active Modules</span>
              </div>
          </div>
          
          <div className="relative group overflow-visible shrink-0 mx-auto lg:mx-0">
             <div className="absolute inset-0 bg-lime-400/10 blur-[120px] rounded-full scale-150 animate-pulse"></div>
             <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] bg-zinc-900 rounded-[4rem] border border-zinc-800 relative shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] transform hover:rotate-2 transition-all duration-1000 p-1 flex flex-col items-center justify-center group/card overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-lime-400 via-emerald-400 to-lime-400 animate-gradient-x"></div>
                <div className="absolute inset-x-0 bottom-0 py-8 bg-zinc-900/80 backdrop-blur-md flex flex-col items-center gap-1 border-t border-zinc-800 transform translate-y-2 group-hover/card:translate-y-0 transition-transform">
                   <p className="text-[10px] font-black text-lime-400 uppercase tracking-[0.5em] mb-1">Scholar Identity</p>
                   <h4 className="text-2xl font-black tracking-tighter uppercase italic">{data.profile.name}</h4>
                   <p className="text-zinc-500 text-[8px] font-black uppercase tracking-[0.4em]">{data.profile.course}</p>
                </div>
                
                <div className="flex flex-col items-center gap-4 group/gpa relative z-10 transition-all group-hover/card:-translate-y-10">
                    <Trophy size={80} className="text-lime-400 mb-4 opacity-20 filter grayscale group-hover/card:grayscale-0 group-hover/card:opacity-100 transition-all duration-700" />
                    <span className="text-[12px] font-black uppercase tracking-[0.5em] text-zinc-500">Cumulative Index</span>
                    <span className="text-9xl lg:text-[11rem] font-black tracking-[0.05em] text-white leading-none drop-shadow-2xl">{data.gpa}</span>
                </div>
             </div>
          </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <div className="bg-zinc-900/50 p-12 rounded-[3.5rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 hover:shadow-2xl hover:shadow-lime-400/5 transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-[450px]">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-40 transition-opacity">
                  <Activity size={140} strokeWidth={1} className="text-lime-400 rotate-12" />
              </div>
              <div className="relative z-10">
                  <div className="w-20 h-20 bg-lime-400 text-black rounded-[1.8rem] flex items-center justify-center mb-8 shadow-2xl shadow-lime-400/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                      <CalendarCheck size={36} />
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter italic uppercase mb-2">Presence</h3>
                  <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Telemetry Stream</p>
              </div>
              <div className="relative z-10">
                  <div className="flex items-baseline gap-4 mb-4">
                      <span className="text-8xl font-black text-white tabular-nums">{data.attendanceRate}</span>
                      <span className="text-2xl text-lime-400 font-black opacity-40">%</span>
                  </div>
                  <div className="flex items-center gap-3 py-4 px-6 bg-black rounded-3xl border border-zinc-800 w-fit group-hover:border-lime-400/30 transition-all">
                      <div className="w-2 h-2 rounded-full bg-lime-400 animate-pulse"></div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-lime-400 italic">Norm Compliance Verified</span>
                  </div>
              </div>
          </div>

          <div className="bg-zinc-900/50 p-12 rounded-[3.5rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 hover:shadow-2xl hover:shadow-lime-400/5 transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-[450px]">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-40 transition-opacity">
                  <Target size={140} strokeWidth={1} className="text-emerald-400 -rotate-12" />
              </div>
              <div className="relative z-10">
                  <div className="w-20 h-20 bg-white text-black rounded-[1.8rem] flex items-center justify-center mb-8 shadow-2xl shadow-white/10 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700">
                      <TrendingUp size={36} />
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter italic uppercase mb-2">Outcome</h3>
                  <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Academic Tally</p>
              </div>
              <div className="relative z-10">
                  <div className="flex items-baseline gap-4 mb-4">
                      <span className="text-8xl font-black text-white tabular-nums">{data.latestMark || 'N/A'}</span>
                      <span className="text-2xl text-emerald-400 font-black opacity-40">VAL</span>
                  </div>
                  <div className="flex items-center gap-3 py-4 px-6 bg-black rounded-3xl border border-zinc-800 w-fit group-hover:border-emerald-400/30 transition-all font-black text-[10px] uppercase tracking-widest text-emerald-400 italic">
                      Upward Progression Stream <ArrowUpRight size={14} className="ml-1" />
                  </div>
              </div>
          </div>

          <div className="bg-zinc-900/50 p-12 rounded-[3.5rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 hover:shadow-2xl hover:shadow-rose-400/5 transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-[450px]">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-40 transition-opacity">
                  <CreditCard size={140} strokeWidth={1} className="text-rose-400 rotate-3" />
              </div>
              <div className="relative z-10">
                  <div className={`w-20 h-20 rounded-[1.8rem] flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-all duration-700 ${data.feeStatus === 'Paid' ? 'bg-zinc-800 text-lime-400' : 'bg-rose-500 text-white'}`}>
                      <BadgeCheck size={36} />
                  </div>
                  <h3 className="text-5xl font-black tracking-tighter italic uppercase mb-2">Vault</h3>
                  <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Fiscal Audit</p>
              </div>
              <div className="relative z-10">
                  <div className="flex items-baseline gap-4 mb-4">
                      <span className={`text-6xl font-black tabular-nums transition-all ${data.feeStatus === 'Paid' ? 'text-lime-400' : 'text-rose-500 animate-pulse'}`}>{data.feeStatus}</span>
                  </div>
                  <div className={`flex items-center gap-3 py-4 px-6 bg-black rounded-3xl border transition-all text-[10px] font-black uppercase tracking-widest italic ${data.feeStatus === 'Paid' ? 'border-lime-500/20 text-lime-400' : 'border-rose-500/20 text-rose-500'}`}>
                      {data.feeStatus === 'Paid' ? 'Institutional Clearance Granted' : 'Immediate Authorization Required'}
                  </div>
              </div>
          </div>
      </div>

      {/* Bottom Identity Footer (ZeeFrames Logo-row style) */}
      <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700 mb-12">
          <div className="flex items-center gap-4 group cursor-default">
              <GraduationCap size={44} className="group-hover:text-lime-400 group-hover:scale-110 transition-all" />
              <span className="text-2xl font-black uppercase tracking-tighter transform group-hover:translate-x-1 transition-all">UniversityCoreAI</span>
          </div>
          <div className="flex items-center gap-4 group cursor-default">
              <ShieldCheck size={44} className="group-hover:text-indigo-400 group-hover:scale-110 transition-all" />
              <span className="text-2xl font-black uppercase tracking-tighter transform group-hover:translate-x-1 transition-all">VaultSecurity</span>
          </div>
          <div className="flex items-center gap-4 group cursor-default">
              <TrendingUp size={44} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all" />
              <span className="text-2xl font-black uppercase tracking-tighter transform group-hover:translate-x-1 transition-all">MetaPerformance</span>
          </div>
          <div className="flex items-center gap-4 group cursor-default">
              <Zap size={44} className="group-hover:text-amber-400 group-hover:scale-110 transition-all" />
              <span className="text-2xl font-black uppercase tracking-tighter transform group-hover:translate-x-1 transition-all">NeuralRegister</span>
          </div>
      </div>
      
      {/* Decorative Glows */}
      <div className="fixed top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-lime-400/5 blur-[180px] rounded-full pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-indigo-500/5 blur-[180px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
};

export default StudentDashboard;
