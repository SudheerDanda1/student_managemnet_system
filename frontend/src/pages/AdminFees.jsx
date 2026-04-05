import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CreditCard, Plus, Trash2, Edit2, Loader2, DollarSign, Wallet, ShieldCheck, Zap, Sparkles, ChevronRight, Activity, TrendingUp } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminFees = () => {
    const [fees, setFees] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ studentId: '', feeType: '', amount: '', dueDate: '' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [feeRes, studentRes] = await Promise.all([
                axios.get('http://localhost:8080/api/fees'),
                axios.get('http://localhost:8080/api/students')
            ]);
            setFees(feeRes.data);
            setStudents(studentRes.data);
        } catch (err) {
            toast.error('Fiscal sync threshold failed.');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/fees', formData);
            toast.success('Fiscal Node Initialized.');
            setShowModal(false);
            setFormData({ studentId: '', feeType: '', amount: '', dueDate: '' });
            fetchData();
        } catch (err) {
            toast.error('Authorization Denied.');
        }
    };

    if (loading) return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
        <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
        <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Syncing Fiscal Ledger Clusters</p>
      </div>
    );

    const totalRevenue = fees.reduce((acc, f) => acc + (f.status === 'Paid' ? f.amount : 0), 0);
    const pendingRevenue = fees.reduce((acc, f) => acc + (f.status === 'Pending' ? f.amount : 0), 0);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen relative overflow-x-hidden">
            {/* Fiscal Hero */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 relative">
                <div className="z-10 transition-all">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex items-center gap-2 bg-lime-400/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl">
                           <CreditCard size={14} className="animate-pulse" /> Fiscal Vault Active
                        </div>
                        <div className="flex items-center gap-2 bg-zinc-900 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 border border-zinc-800">
                           <Activity size={12} className="text-emerald-400" /> Liquid Core Ready
                        </div>
                    </div>
                    <h1 className="text-7xl lg:text-[10rem] font-black mb-10 leading-[0.85] tracking-tighter uppercase italic transition-all transform-gpu">
                      Institutional <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">Ledger.</span>
                    </h1>
                    <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-lime-400/30 pl-8">Oversee the institutional financial interconnect. Encrypted transaction nodes with instant ledger verification and mass settlement mapping.</p>
                </div>
                
                <button 
                  onClick={() => setShowModal(true)} 
                  className="px-14 py-8 bg-lime-400 text-black font-black uppercase tracking-[0.3em] text-[11px] rounded-[2rem] hover:bg-white hover:-translate-y-2 transition-all shadow-[0_30px_80px_rgba(163,230,53,0.3)] flex items-center gap-4 group/btn z-10 cursor-pointer"
                >
                    Authorize New Levy <Plus size={24} className="group-hover/btn:rotate-90 transition-transform" />
                </button>
            </div>

            {/* Fiscal Matrix Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
                <div className="bg-zinc-900 p-14 rounded-[4rem] border border-lime-400/20 shadow-2xl shadow-lime-400/5 group hover:bg-black transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-80">
                    <div className="relative z-10">
                        <p className="text-[10px] font-black text-lime-400 uppercase tracking-[0.4em] italic mb-2">Total Verified Revenue</p>
                        <h3 className="text-7xl font-black text-white italic tracking-tighter tabular-nums">₹{totalRevenue.toLocaleString()}</h3>
                    </div>
                    <div className="flex items-center gap-3 py-4 px-6 bg-lime-400/10 border border-lime-400/20 text-lime-400 rounded-2xl w-fit font-black text-[10px] uppercase tracking-widest italic group-hover:scale-105 transition-all">
                        Vault Inflow Optimal <TrendingUp size={16} />
                    </div>
                </div>

                <div className="bg-zinc-900/40 p-14 rounded-[4rem] border border-zinc-800 group hover:bg-zinc-900 transition-all duration-700 relative overflow-hidden flex flex-col justify-between h-80">
                    <div className="relative z-10">
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] italic mb-2">Pending Authorization</p>
                        <h3 className="text-7xl font-black text-rose-500 italic tracking-tighter tabular-nums opacity-60 group-hover:opacity-100 transition-opacity">₹{pendingRevenue.toLocaleString()}</h3>
                    </div>
                    <div className="flex items-center gap-3 py-4 px-6 bg-zinc-800 border border-zinc-700 text-zinc-400 rounded-2xl w-fit font-black text-[10px] uppercase tracking-widest italic group-hover:scale-105 transition-all">
                        System Awaiting Settlement <Zap size={16} />
                    </div>
                </div>
            </div>

            {/* Fiscal Ledger (Table) */}
            <div className="bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 overflow-hidden mb-24 relative shadow-2xl">
                 <div className="p-10 lg:p-14 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black/50 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4">
                            <Wallet className="text-lime-400" size={32} /> Centralised Settlement Index
                        </h2>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3 italic">Verified Transaction Stream</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="px-8 py-4 bg-black rounded-2xl border border-zinc-800 flex flex-col items-center justify-center min-w-[150px]">
                            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1 shadow-inner">Ledger Nodes</span>
                            <span className="text-2xl font-black text-white italic">{fees.length}</span>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black border-b border-zinc-800 bg-black/30">
                            <tr>
                                <th className="px-14 py-10">Levy Identifier</th>
                                <th className="px-14 py-10">Student Persona</th>
                                <th className="px-14 py-10 text-center">Amount VAL</th>
                                <th className="px-14 py-10 text-right">Settlement Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {fees.map((f, idx) => (
                                <tr key={idx} className="hover:bg-lime-400/[0.03] transition-all group/row">
                                    <td className="px-14 py-10">
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover/row:border-white transition-all font-black text-zinc-500 group-hover/row:text-white group-hover/row:rotate-6">
                                                <DollarSign size={24} />
                                            </div>
                                            <span className="text-lg font-black tracking-tight text-white group-hover/row:translate-x-1 transition-transform italic uppercase">
                                               {f.feeType || 'INSTITUTIONAL LEVY'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-14 py-10">
                                        <div className="flex flex-col">
                                            <span className="text-xl font-black text-zinc-200 group-hover/row:text-lime-400 transition-colors uppercase italic">{f.student?.name}</span>
                                            <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mt-1 leading-none">{f.student?.rollNumber}</span>
                                        </div>
                                    </td>
                                    <td className="px-14 py-10 text-center">
                                         <div className="inline-flex items-baseline gap-2">
                                            <span className="text-4xl font-black text-white tabular-nums italic">₹{f.amount.toLocaleString()}</span>
                                         </div>
                                    </td>
                                    <td className="px-14 py-10 text-right">
                                        <div className={`inline-flex items-center px-10 py-3 rounded-2xl text-[12px] font-black uppercase tracking-[0.4em] italic border gap-3 shadow-lg transform group-hover/row:scale-105 transition-all ${
                                            f.status === 'Paid' 
                                            ? 'bg-lime-400/10 text-lime-400 border-lime-400/20' 
                                            : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                                        }`}>
                                            <ShieldCheck size={14} className="opacity-50" />
                                            {f.status === 'Paid' ? 'CLEARANCE GRANTED' : 'PENDING AUTH'}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal - Dark Remastered */}
            {showModal && (
                <div className="fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-3xl flex items-center justify-center p-8 z-[100] animate-in fade-in duration-500">
                    <div className="bg-zinc-900 border border-zinc-800 w-full max-w-5xl rounded-[4rem] shadow-[0_80px_160px_-40px_rgba(0,0,0,1)] overflow-hidden relative group/modal">
                        <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-lime-400 via-emerald-400 to-lime-400"></div>
                        <div className="p-16">
                            <div className="mb-14">
                                <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase">Initialize Fiscal Node</h2>
                                <p className="text-zinc-500 mt-4 font-bold text-lg uppercase tracking-tight">Deploying new levy record to the institutional ledger cluster...</p>
                            </div>
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Target Participant Identity</label>
                                    <select required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 transition-all appearance-none cursor-pointer" value={formData.studentId} onChange={e => setFormData({...formData, studentId: e.target.value})}>
                                        <option value="">Select Persona Access Point</option>
                                        {students.map(s => <option key={s.id} value={s.id}>{s.name} - {s.rollNumber}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Levy Classification</label>
                                    <input required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 transition-all" value={formData.feeType} onChange={e => setFormData({...formData, feeType: e.target.value})} placeholder="e.g. Tuition Cluster A1" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Numerical VAL (INR)</label>
                                    <input type="number" required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 transition-all" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Epoch Deadline</label>
                                    <input type="date" required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 transition-all" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} />
                                </div>
                                <div className="col-span-full mt-10 flex gap-6">
                                    <button type="submit" className="flex-1 py-7 bg-lime-400 text-black rounded-[1.8rem] font-black uppercase tracking-[0.4em] text-[11px] hover:bg-white transition-all shadow-2xl active:scale-[0.98] cursor-pointer">Commit Fiscal Node</button>
                                    <button type="button" onClick={() => setShowModal(false)} className="px-14 py-7 bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-[1.8rem] font-black uppercase tracking-[0.4em] text-[11px] hover:text-white hover:bg-zinc-700 transition-all cursor-pointer">Abort</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Background Decor */}
            <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-lime-400/5 blur-[180px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
        </div>
    );
};

export default AdminFees;
