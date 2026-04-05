import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CreditCard, ShieldCheck, Zap, Sparkles, Loader2, Info, ChevronRight, Activity, DollarSign, Wallet, ArrowUpRight } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const StudentFees = () => {
    const { user } = useContext(AuthContext);
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFees = async () => {
            try {
                const { data: profile } = await axios.get(`http://localhost:8080/api/students/email/${user.email}`);
                const { data } = await axios.get(`http://localhost:8080/api/fees/${profile.id}`);
                setFees(data);
            } catch (err) {
                toast.error('Fiscal verification failed.');
            } finally {
                setLoading(false);
            }
        };
        if (user?.email) fetchFees();
    }, [user]);

    const handlePay = async (feeId) => {
        try {
            await axios.post(`http://localhost:8080/api/fees/pay/${feeId}`);
            toast.success('Transaction Authorized and Persistent.');
            setFees(prev => prev.map(f => f.id === feeId ? { ...f, status: 'Paid' } : f));
        } catch (err) {
            toast.error('Authorization Denied. Check Balance.');
        }
    };

    const totalDue = fees.reduce((acc, f) => acc + (f.status === 'Pending' ? f.amount : 0), 0);
    const statusColor = totalDue === 0 ? 'text-lime-400' : 'text-rose-500';

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
          <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
          <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Syncing Fiscal Ledger Nodes</p>
        </div>
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
            {/* Fees Hero */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-24 relative overflow-visible">
                <div className="flex-1 z-10 transition-all">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex items-center gap-2 bg-lime-400/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl">
                           <ShieldCheck size={14} className="animate-pulse" /> Vault Access Verified
                        </div>
                    </div>
                    <h1 className="text-7xl lg:text-9xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic transition-all transform-gpu">
                      Financial <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">Vault.</span>
                    </h1>
                    <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-violet-400/30 pl-8">Direct fiscal interconnect for institutional settlements. Encrypted transaction nodes with instant ledger verification and clearance mapping.</p>
                     
                    <div className="flex flex-wrap gap-8 items-center mt-12 bg-zinc-900/40 p-10 rounded-[2.5rem] border border-zinc-800 w-fit group">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-1">Fiscal Liability</span>
                           <span className={`text-6xl font-black italic tabular-nums leading-none ${statusColor}`}>₹{totalDue.toLocaleString()}</span>
                        </div>
                        <div className="w-px h-16 bg-zinc-800 hidden sm:block"></div>
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-1">Authorization Status</span>
                           <span className={`text-3xl font-black italic tracking-tighter uppercase ${totalDue === 0 ? 'text-lime-400' : 'text-zinc-400 animate-pulse'}`}>
                                {totalDue === 0 ? 'Clearance Granted' : 'Pending Authorization'}
                           </span>
                        </div>
                    </div>
                </div>
                
                <div className="relative group shrink-0 mx-auto lg:mx-0">
                    <div className="absolute inset-0 bg-violet-400/15 blur-[120px] rounded-full scale-150 animate-pulse"></div>
                    <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] bg-zinc-900 rounded-[3rem] border border-zinc-800 relative z-10 flex flex-col items-center justify-center transition-all duration-1000 group-hover:rotate-2 shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] p-12 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-violet-400 via-indigo-500 to-fuchsia-500 animate-gradient-x"></div>
                        <div className="bg-black/50 p-14 rounded-[2rem] border border-zinc-800 flex flex-col items-center gap-6 group/card transform group-hover:scale-110 transition-all">
                             <Wallet size={70} className="text-violet-400 group-hover:-translate-y-2 transition-transform duration-700" />
                             <p className="text-[10px] font-black uppercase tracking-[0.6em] text-zinc-500">Global Ledger ID</p>
                             <div className="flex items-center gap-2">
                                <Activity size={20} className="text-violet-400" />
                                <span className="text-3xl font-black italic tracking-tighter tabular-nums opacity-60">LE-552-890</span>
                             </div>
                        </div>
                        <div className="absolute bottom-[-10px] right-[-10px] opacity-10">
                            <Zap size={200} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Fees Ledger Grid */}
            <div className="bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 overflow-hidden mb-24 relative shadow-2xl">
                 <div className="p-10 lg:p-14 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black/50 flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4">
                            <CreditCard className="text-violet-400" size={32} /> Settlement Stream
                        </h2>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3 italic">Verified Transaction Ledger</p>
                    </div>
                    <div className="px-8 py-4 bg-violet-500/10 border border-violet-500/20 text-violet-400 rounded-2xl text-[10px] font-black uppercase tracking-widest italic flex items-center gap-3">
                        Fiscal Node Active <ArrowUpRight size={16} />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black border-b border-zinc-800 bg-black/30">
                            <tr>
                                <th className="px-14 py-8">Ledger Entity</th>
                                <th className="px-14 py-8 text-center">Amount VAL</th>
                                <th className="px-14 py-8 text-right">Verification Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {fees.map((f, idx) => (
                                <tr key={idx} className="hover:bg-violet-400/[0.03] transition-all group/row">
                                    <td className="px-14 py-10">
                                        <div className="flex items-center gap-6">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all font-black group-hover/row:rotate-3 shadow-xl ${
                                                f.status === 'Paid' 
                                                ? 'bg-zinc-900 text-lime-400 border-zinc-800 group-hover/row:border-lime-400/30' 
                                                : 'bg-zinc-900 text-rose-500 border-zinc-800 group-hover/row:border-rose-500/30'
                                            }`}>
                                                <DollarSign size={24} />
                                            </div>
                                            <span className="text-xl font-black tracking-tight text-zinc-200 group-hover/row:translate-x-1 transition-transform italic uppercase">
                                               {f.feeType || 'INSTITUTIONAL LEVY'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-14 py-10 text-center">
                                         <div className="inline-flex items-baseline gap-2">
                                            <span className="text-4xl font-black text-white tabular-nums italic">₹{f.amount.toLocaleString()}</span>
                                         </div>
                                    </td>
                                    <td className="px-14 py-10 text-right">
                                        {f.status === 'Pending' ? (
                                             <button 
                                                onClick={() => handlePay(f.id)}
                                                className="inline-flex items-center px-12 py-4 rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.3em] bg-white text-black hover:bg-lime-400 transition-all shadow-2xl active:scale-95 group/btn cursor-pointer"
                                             >
                                                Authorize Pay <ChevronRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                             </button>
                                        ) : (
                                            <div className="inline-flex items-center px-10 py-3 rounded-2xl text-[12px] font-black uppercase tracking-[0.4em] italic border gap-3 shadow-lg bg-lime-400/10 text-lime-400 border-lime-400/20 shadow-lime-400/5">
                                                <ShieldCheck size={14} className="opacity-50" />
                                                CLEARANCE GRANTED
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {fees.length === 0 && (
                         <div className="p-32 text-center">
                             <Wallet size={80} strokeWidth={1} className="text-zinc-800 mx-auto mb-8 opacity-40" />
                             <p className="text-zinc-600 font-black uppercase tracking-[0.5em] text-sm italic">Fiscal registry clear. Zero pending settlements.</p>
                         </div>
                    )}
                </div>
            </div>

            {/* Sub-Header Tech row style */}
            <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                <div className="flex items-center gap-3">
                   <ShieldCheck size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">VaultSecurity</span>
                </div>
                <div className="flex items-center gap-3">
                   <Zap size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">QuickAuthorize</span>
                </div>
                <div className="flex items-center gap-3">
                   <Activity size={28} />
                   <span className="text-lg font-black tracking-tighter italic uppercase">FiscalFlow_A2</span>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 w-[50vw] h-[50vw] bg-violet-400/5 blur-[180px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
        </div>
    );
};

export default StudentFees;
