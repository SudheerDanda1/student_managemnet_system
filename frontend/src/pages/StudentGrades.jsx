import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Award, TrendingUp, Sparkles, Loader2, Zap, Target, ShieldCheck, Trophy, Activity, ArrowUpRight, ChevronRight } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const StudentGrades = () => {
    const { user } = useContext(AuthContext);
    const [marks, setMarks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMarks = async () => {
            try {
                const { data: profile } = await axios.get(`http://localhost:8080/api/students/email/${user.email}`);
                const { data } = await axios.get(`http://localhost:8080/api/marks/${profile.id}`);
                setMarks(data);
            } catch (err) {
                toast.error('Performance synchronization failed.');
            } finally {
                setLoading(false);
            }
        };
        if (user?.email) fetchMarks();
    }, [user]);

    const marksList = marks.map(m => m.marks);
    const gpa = marksList.length > 0 ? (marksList.reduce((a, b) => a + b, 0) / (marksList.length * 100) * 4).toFixed(1) : "0.0";
    const average = marksList.length > 0 ? (marksList.reduce((a, b) => a + b, 0) / marksList.length).toFixed(1) : "0";

    const getGrade = (mark) => {
        if (mark >= 90) return 'A+';
        if (mark >= 80) return 'A';
        if (mark >= 70) return 'B+';
        if (mark >= 60) return 'B';
        return 'F';
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
          <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
          <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Aggregating Evaluation Clusters</p>
        </div>
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
            {/* Grades Hero */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-24 relative overflow-visible">
                <div className="flex-1 z-10 transition-all">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex items-center gap-2 bg-lime-400/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl">
                           <Award size={14} className="animate-pulse" /> Performance Verified
                        </div>
                    </div>
                    <h1 className="text-7xl lg:text-9xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic transition-all transform-gpu">
                      Evaluation <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">Ledger.</span>
                    </h1>
                    <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-lime-400/30 pl-8">Numerical assessment mapping across critical institutional benchmarks. Each record represents a verified node in your academic trajectory.</p>
                    
                    <div className="flex flex-wrap gap-8 items-center mt-12 bg-zinc-900/40 p-10 rounded-[2.5rem] border border-zinc-800 w-fit">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-1">Mean Score</span>
                           <span className="text-5xl font-black text-white italic tabular-nums">{average}<small className="text-zinc-600 text-lg ml-1 font-black">/100</small></span>
                        </div>
                        <div className="w-px h-16 bg-zinc-800 hidden sm:block"></div>
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-1">Cumulative Tier</span>
                           <span className="text-5xl font-black text-lime-400 italic tabular-nums">{gpa}<small className="text-zinc-600 text-lg ml-1 font-black">GPA</small></span>
                        </div>
                    </div>
                </div>
                
                <div className="relative group shrink-0 mx-auto lg:mx-0">
                    <div className="absolute inset-0 bg-lime-400/15 blur-[120px] rounded-full scale-150 animate-pulse"></div>
                    <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] bg-zinc-900 rounded-[3rem] border border-zinc-800 relative z-10 flex flex-col items-center justify-center transition-all duration-1000 group-hover:rotate-2 shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] p-10 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-lime-400 via-emerald-400 to-lime-400 animate-gradient-x"></div>
                        <div className="bg-black/50 p-12 rounded-[2rem] border border-zinc-800 flex flex-col items-center gap-6 group/target transform group-hover:scale-105 transition-all">
                             <Target size={60} className="text-lime-400 group-hover:rotate-45 transition-transform duration-700" />
                             <p className="text-[12px] font-black uppercase tracking-[0.4em] text-zinc-400">Status Objective</p>
                             <div className="flex items-center gap-2">
                                <Activity size={20} className="text-lime-400" />
                                <span className="text-4xl font-black italic tracking-tighter">PEAK PERFORMER</span>
                             </div>
                        </div>
                        <div className="absolute bottom-[-10px] right-[-10px] opacity-10">
                            <Trophy size={180} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Performance Grid (ZeeFrames-style grid) */}
            <div className="bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 overflow-hidden mb-24 relative shadow-2xl">
                 <div className="p-10 lg:p-14 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black/50 flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4">
                            <Zap className="text-lime-400" size={32} /> Academic Nodes
                        </h2>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3 italic">Verified Numerical Records</p>
                    </div>
                    <div className="px-8 py-4 bg-lime-400/10 border border-lime-400/20 text-lime-400 rounded-2xl text-[10px] font-black uppercase tracking-widest italic flex items-center gap-3">
                        Performance Index Active <TrendingUp size={16} />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black border-b border-zinc-800 bg-black/30">
                            <tr>
                                <th className="px-14 py-8">Module Context</th>
                                <th className="px-14 py-8 text-center">Numerical VAL</th>
                                <th className="px-14 py-8 text-right">Computed Tier</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {marks.map((entry, idx) => (
                                <tr key={idx} className="hover:bg-lime-400/[0.03] transition-all group/row">
                                    <td className="px-14 py-10">
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover/row:border-lime-400/30 transition-all font-black text-zinc-500 group-hover/row:text-white group-hover/row:rotate-3">
                                                <Award size={24} className={entry.marks >= 70 ? 'text-lime-400' : 'text-zinc-600'} />
                                            </div>
                                            <span className="text-xl font-black tracking-tight text-zinc-200 group-hover/row:translate-x-1 transition-transform italic uppercase tabular-nums">
                                               {entry.subject || 'UNMAPPED MODULE'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-14 py-10 text-center">
                                         <div className="inline-flex items-baseline gap-2">
                                            <span className="text-4xl font-black text-white tabular-nums italic">{entry.marks}</span>
                                            <span className="text-lg font-black text-zinc-700">/100</span>
                                         </div>
                                    </td>
                                    <td className="px-14 py-10 text-right">
                                        <div className={`inline-flex items-center px-10 py-3 rounded-2xl text-[12px] font-black uppercase tracking-[0.4em] italic border gap-3 shadow-lg transform group-hover/row:scale-105 transition-all ${
                                            entry.marks >= 60 
                                            ? 'bg-lime-400/10 text-lime-400 border-lime-400/20 shadow-lime-400/5' 
                                            : 'bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-rose-500/5'
                                        }`}>
                                            <Sparkles size={14} className="opacity-50" />
                                            GRADE {getGrade(entry.marks)}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {marks.length === 0 && (
                         <div className="p-32 text-center">
                             <Target size={80} strokeWidth={1} className="text-zinc-800 mx-auto mb-8 opacity-40" />
                             <p className="text-zinc-600 font-black uppercase tracking-[0.5em] text-sm italic">Assessment registry clear. Zero evaluation nodes discovered.</p>
                         </div>
                    )}
                </div>
            </div>

            {/* Bottom Tech Logos Placeholder etc */}
            <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                <div className="flex items-center gap-3">
                   <Target size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">GoalMetrix</span>
                </div>
                <div className="flex items-center gap-3">
                   <TrendingUp size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">AlphaTrack</span>
                </div>
                <div className="flex items-center gap-3">
                   <ShieldCheck size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">VerifiedCore</span>
                </div>
            </div>
            
            <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-lime-400/5 blur-[180px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
        </div>
    );
};

export default StudentGrades;
