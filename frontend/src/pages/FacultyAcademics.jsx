import React, { useState, useEffect } from 'react';
import { Save, Loader2, Award, ClipboardCheck, Sparkles, UserCheck, Search, TrendingUp, Zap, ChevronRight, Activity, Target } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const FacultyAcademics = () => {
    const [subject, setSubject] = useState('Computer Science 101');
    const [type, setType] = useState('Mids');
    const [semester, setSemester] = useState('Fall 2026');
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const { data } = await axios.get('http://localhost:8080/api/students');
            setStudents(data.map(s => ({
                ...s,
                marksObtained: 0,
                totalMarks: 100,
                grade: 'F'
            })));
        } catch (err) {
            toast.error('Identity sync threshold failed.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (id, field, value) => {
        setStudents(prev => prev.map(s => {
            if (s.id !== id) return s;
            const updated = { ...s, [field]: value };
            if (field === 'marksObtained') {
                const percent = (value / updated.totalMarks) * 100;
                if (percent >= 90) updated.grade = 'A+';
                else if (percent >= 80) updated.grade = 'A';
                else if (percent >= 70) updated.grade = 'B+';
                else if (percent >= 60) updated.grade = 'B';
                else updated.grade = 'F';
            }
            return updated;
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await Promise.all(students.map(s =>
                axios.post('http://localhost:8080/api/marks', {
                    studentId: s.id,
                    subject: subject,
                    type: type,
                    marks: s.marksObtained
                })
            ));
            toast.success('Academic records persisted. Analytics stream updated.');
        } catch (err) {
            toast.error('Sync protocol error.');
        } finally {
            setSaving(false);
        }
    };

    const filtered = students.filter(s => 
        s.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        s.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] bg-[#0a0a0a] gap-8 text-white">
        <Loader2 className="animate-spin text-rose-500" size={80} strokeWidth={1} />
        <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Assembling Grading Clusters</p>
      </div>
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
            {/* Evaluation Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 relative overflow-visible">
                <div className="z-10 transition-all">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex items-center gap-2 bg-rose-500/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-rose-500 border border-rose-500/20 backdrop-blur-3xl">
                           <Award size={14} className="animate-pulse" /> Evaluation Active
                        </div>
                    </div>
                    <h1 className="text-7xl lg:text-9xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic transition-all transform-gpu">
                      Marks <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-700 animate-gradient-x">Portfolio.</span>
                    </h1>
                    <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-rose-500/30 pl-8">Numerical assessment mapping for active institutional modules. Commit numerical valuation streams to the global student index.</p>
                </div>
                
                <button 
                  onClick={handleSave} 
                  disabled={saving || students.length === 0}
                  className="px-14 py-8 bg-rose-600 text-white font-black uppercase tracking-[0.3em] text-[11px] rounded-[2rem] hover:bg-white hover:text-black hover:-translate-y-2 transition-all shadow-[0_30px_80px_rgba(225,29,72,0.3)] flex items-center gap-4 group/btn z-10 cursor-pointer disabled:opacity-50"
                >
                    {saving ? <Loader2 className="animate-spin" size={24} /> : <Save size={24} className="group-hover/btn:rotate-12 transition-transform" />}
                    Commit Evaluations
                </button>
            </div>

            {/* Config & Tally Row */}
            <div className="bg-zinc-900/40 p-12 rounded-[3.5rem] border border-zinc-800 mb-20 flex flex-wrap gap-10 items-end relative overflow-hidden group hover:border-rose-400/30 transition-all">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:rotate-12 transition-transform">
                    <TrendingUp size={140} className="text-rose-500" />
                </div>
                <div className="flex-1 min-w-[350px] space-y-4">
                    <div className="flex items-center gap-3 ml-2">
                       <Zap className="text-rose-400" size={16} />
                       <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none">Module Classification</label>
                    </div>
                    <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white font-bold outline-none focus:border-rose-500 transition-all appearance-none cursor-pointer uppercase italic tracking-tighter mb-4">
                        <option>Computer Science 101 - Introductory Logic</option>
                        <option>Data Structures & Models - Advanced Algorithmic</option>
                        <option>System Architecture - Core Module</option>
                    </select>
                    <div className="flex items-center gap-3 ml-2 mb-2">
                       <ClipboardCheck className="text-rose-400" size={16} />
                       <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none">Evaluation Type</label>
                    </div>
                    <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white font-bold outline-none focus:border-rose-500 transition-all appearance-none cursor-pointer uppercase italic tracking-tighter">
                        <option>Mids</option>
                        <option>Internals</option>
                        <option>Assignment</option>
                    </select>
                </div>
                <div className="hidden lg:flex gap-6 items-center flex-1 justify-end translate-y-[-20px]">
                     <div className="bg-black border border-zinc-800 p-8 rounded-[2rem] flex items-center gap-6 group/stat transform hover:scale-105 transition-all">
                        <Target className="text-rose-400 group-hover:rotate-12 transition-all" size={40} />
                        <div className="flex flex-col">
                            <span className="text-zinc-600 text-[9px] font-black uppercase tracking-widest mb-1 leading-none">A-Grade Target</span>
                            <span className="text-3xl font-black text-white italic tracking-tighter tabular-nums leading-none">85%</span>
                        </div>
                     </div>
                </div>
            </div>

            {/* Evaluation Registry Table */}
            <div className="bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 overflow-hidden mb-24 relative shadow-2xl">
                 <div className="p-10 lg:p-14 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black/50 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4">
                            <ClipboardCheck className="text-rose-400" size={32} /> Numerical Ledger Matrix
                        </h2>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3 italic">Verified Evaluation Stream</p>
                    </div>
                    <div className="relative group max-w-md w-full">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-rose-400 transition-colors" size={24} />
                        <input 
                            type="text" 
                            placeholder="Filter Identity Hash..." 
                            className="w-full pl-16 pr-10 py-5 bg-black border border-zinc-800 rounded-[1.5rem] outline-none focus:border-rose-400 focus:bg-[#0a0a0a] transition-all text-white font-black text-lg shadow-inner uppercase italic tracking-tighter"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black border-b border-zinc-800 bg-black/30">
                            <tr>
                                <th className="px-14 py-10">Identifier Node</th>
                                <th className="px-14 py-10">Student Persona</th>
                                <th className="px-14 py-10 text-center">Numerical VAL</th>
                                <th className="px-14 py-10 text-right">Computed Tier</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {filtered.map((s) => (
                                 <tr key={s.id} className="hover:bg-rose-500/[0.03] transition-all group/row">
                                    <td className="px-14 py-10">
                                        <div className="px-5 py-2 bg-zinc-900 rounded-xl font-black text-zinc-500 text-[10px] border border-zinc-800 uppercase tracking-widest group-hover/row:bg-white group-hover/row:text-black transition-all italic w-fit tabular-nums">
                                            {s.rollNumber || 'ID-TBD'}
                                        </div>
                                    </td>
                                    <td className="px-14 py-10">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 rounded-[1.25rem] bg-zinc-900 border border-zinc-800 flex items-center justify-center font-black text-white text-2xl transition-all shadow-xl group-hover/row:scale-110 group-hover/row:-rotate-6 group-hover/row:border-rose-400/50 group-hover/row:text-rose-400 overflow-hidden relative">
                                                {s.name?.charAt(0) || '?'}
                                                <div className="absolute inset-x-0 bottom-0 h-1 bg-rose-500 group-hover/row:h-full group-hover/row:opacity-5 transition-all"></div>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-black text-zinc-200 tracking-tighter text-2xl group-hover/row:translate-x-1 transition-transform italic uppercase">{s.name}</span>
                                                <span className="text-zinc-600 text-[9px] font-black uppercase tracking-widest leading-none mt-1">{s.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-14 py-10 text-center">
                                         <div className="relative inline-block group/input">
                                            <input 
                                                type="number" 
                                                className="w-32 text-center border-4 border-zinc-800 rounded-2xl py-5 px-4 outline-none focus:border-rose-500 focus:bg-[#0a0a0a] bg-black text-white font-black text-3xl shadow-inner transition-all italic tabular-nums" 
                                                value={s.marksObtained} 
                                                onChange={(e) => handleChange(s.id, 'marksObtained', Number(e.target.value))} 
                                            />
                                            <div className="absolute top-[-15px] right-[-15px] opacity-0 group-hover/input:opacity-100 transition-all z-20">
                                                <div className="bg-rose-600 text-white text-[9px] px-3 py-1 rounded-full font-black shadow-2xl tracking-widest animate-pulse border border-rose-400/20">SYNC_VAL</div>
                                            </div>
                                         </div>
                                    </td>
                                    <td className="px-14 py-10 text-right">
                                        <div className={`inline-flex items-center px-10 py-3.5 rounded-[1.5rem] text-[12px] font-black uppercase tracking-[0.4em] italic border gap-4 shadow-2xl transform group-hover/row:scale-110 transition-all ${
                                            s.grade === 'F' 
                                            ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' 
                                            : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                        }`}>
                                            <Sparkles size={16} className="opacity-50" />
                                            GRADE {s.grade}
                                        </div>
                                    </td>
                                 </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Sub-Header Logowheel style row */}
            <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000 mb-24">
                 <div className="flex items-center gap-4 group">
                    <Target size={44} className="group-hover:text-rose-400 transition-colors" />
                    <span className="text-2xl font-black uppercase tracking-tighter italic">Evaluation.AI</span>
                 </div>
                 <div className="flex items-center gap-4 group">
                    <Activity size={44} className="group-hover:text-emerald-400 transition-colors" />
                    <span className="text-2xl font-black uppercase tracking-tighter italic">LedgerAlpha</span>
                 </div>
                 <div className="flex items-center gap-4 group">
                    <Award size={44} className="group-hover:text-amber-400 transition-colors" />
                    <span className="text-2xl font-black uppercase tracking-tighter italic">Module_Tier</span>
                 </div>
            </div>

            <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-rose-500/5 blur-[180px] rounded-full pointer-events-none -z-10"></div>
        </div>
    );
};

export default FacultyAcademics;
