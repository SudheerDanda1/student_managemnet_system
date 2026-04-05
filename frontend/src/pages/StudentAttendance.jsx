import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CalendarCheck, Activity, Award, ShieldCheck, Zap, Sparkles, Loader2, Info, ChevronRight, TrendingUp } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const StudentAttendance = () => {
    const { user } = useContext(AuthContext);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const { data: profile } = await axios.get(`http://localhost:8080/api/students/email/${user.email}`);
                const { data } = await axios.get(`http://localhost:8080/api/attendance/${profile.id}`);
                setAttendance(data);
            } catch (err) {
                toast.error('Presence synchronization failed.');
            } finally {
                setLoading(false);
            }
        };
        if (user?.email) fetchAttendance();
    }, [user]);

    const total = attendance.length;
    const presentCount = attendance.filter(a => a.status === 'Present').length;
    const rate = total > 0 ? Math.round((presentCount / total) * 100) : 100;

    if (loading) return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
        <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
        <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Assembling Presence Logs</p>
      </div>
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
            {/* Presence Hero */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-24 relative overflow-visible">
                <div className="flex-1 z-10 transition-all">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex items-center gap-2 bg-lime-400/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl">
                           <Activity size={14} className="animate-pulse" /> Active Telemetry
                        </div>
                    </div>
                    <h1 className="text-7xl lg:text-9xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic transition-all transform-gpu">
                      Presence <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">Index.</span>
                    </h1>
                    <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-lime-400/30 pl-8">Real-time participation mapping across institutional logic modules. Verified and cryptographically logged at the point of entry.</p>
                </div>
                
                <div className="relative group shrink-0 mx-auto lg:mx-0">
                    <div className="absolute inset-0 bg-lime-400/15 blur-[120px] rounded-full scale-150 animate-pulse"></div>
                    <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] bg-zinc-900 rounded-[3rem] border border-zinc-800 relative z-10 flex flex-col items-center justify-center transition-all duration-1000 group-hover:rotate-2 shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)]">
                         <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-lime-400 via-emerald-400 to-lime-400"></div>
                         <p className="text-[12px] font-black uppercase tracking-[0.6em] text-zinc-500 mb-4 italic">Verification Rate</p>
                         <span className="text-9xl lg:text-[11rem] font-black tracking-tighter text-white leading-none drop-shadow-2xl">{rate}%</span>
                         <div className="mt-8 px-6 py-3 bg-black rounded-2xl border border-zinc-800 group-hover:border-lime-400/30 transition-all flex items-center gap-3">
                             <TrendingUp size={16} className="text-lime-400" />
                             <span className="text-[10px] font-black uppercase tracking-widest text-lime-400">Norm Optimal</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* Attendance Matrix (Registry) */}
            <div className="bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 overflow-hidden mb-24 relative shadow-2xl">
                <div className="p-10 lg:p-14 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black/50 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4">
                            <CalendarCheck className="text-lime-400" size={32} /> Centralized Registry
                        </h2>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3 italic">Historical Presence Logs</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="px-6 py-4 bg-black rounded-2xl border border-zinc-800 flex flex-col items-center justify-center min-w-[120px]">
                            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Present</span>
                            <span className="text-xl font-black text-lime-400 italic">{presentCount}</span>
                        </div>
                        <div className="px-6 py-4 bg-black rounded-2xl border border-zinc-800 flex flex-col items-center justify-center min-w-[120px]">
                            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Total Logs</span>
                            <span className="text-xl font-black text-white italic">{total}</span>
                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black border-b border-zinc-800 bg-black/30">
                            <tr>
                                <th className="px-14 py-8">Log Epoch</th>
                                <th className="px-14 py-8">Institutional Module</th>
                                <th className="px-14 py-8 text-right">Verification Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {attendance.map((entry, idx) => (
                                <tr key={idx} className="hover:bg-lime-400/[0.03] transition-all group/row">
                                    <td className="px-14 py-10">
                                        <div className="flex items-center gap-5">
                                            <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover/row:border-lime-400/30 transition-all font-black text-zinc-500 group-hover/row:text-white group-hover/row:rotate-6">
                                                <Zap size={20} className={entry.status === 'Present' ? 'text-lime-400' : 'text-zinc-700'} />
                                            </div>
                                            <span className="text-xl font-black tracking-tight text-zinc-200 group-hover/row:translate-x-1 transition-transform tabular-nums italic">
                                                {new Date(entry.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-14 py-10">
                                        <span className="text-lg font-black text-zinc-400 uppercase tracking-tighter italic group-hover/row:text-white transition-colors">
                                            {entry.subject || 'UNSPECIFIED MODULE'}
                                        </span>
                                    </td>
                                    <td className="px-14 py-10 text-right">
                                        <div className={`inline-flex items-center px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] italic border gap-3 shadow-lg ${
                                            entry.status === 'Present' 
                                            ? 'bg-lime-400/10 text-lime-400 border-lime-400/20 shadow-lime-400/5' 
                                            : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                                        }`}>
                                            <ShieldCheck size={14} className="opacity-50" />
                                            {entry.status}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {attendance.length === 0 && (
                         <div className="p-32 text-center">
                             <Activity size={80} strokeWidth={1} className="text-zinc-800 mx-auto mb-8 opacity-40" />
                             <p className="text-zinc-600 font-black uppercase tracking-[0.5em] text-sm italic">System environment clear. Zero presence logs detected.</p>
                         </div>
                    )}
                </div>
            </div>

            {/* Sub-Header Branding row style */}
            <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                <div className="flex items-center gap-3">
                   <ShieldCheck size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">IdentityRegistry</span>
                </div>
                <div className="flex items-center gap-3">
                   <Zap size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">NeuralSync_01</span>
                </div>
                <div className="flex items-center gap-3">
                   <TrendingUp size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">PerformanceCore</span>
                </div>
            </div>

            <div className="fixed top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-lime-400/5 blur-[180px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
        </div>
    );
};

export default StudentAttendance;
