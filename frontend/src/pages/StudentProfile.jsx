import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, GraduationCap, MapPin, Phone, ShieldCheck, Zap, Loader2, Fingerprint, ChevronRight, Globe } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const StudentProfile = () => {
    const { user } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [attendance, setAttendance] = useState([]);
    const [marks, setMarks] = useState([]);
    const [fees, setFees] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfileAll = async () => {
            try {
                const { data: profileData } = await axios.get(`http://localhost:8080/api/students/email/${user.email}`);
                setProfile(profileData);

                if (profileData && profileData.id) {
                    const [attRes, marksRes, feesRes] = await Promise.all([
                        axios.get(`http://localhost:8080/api/attendance/${profileData.id}`).catch(() => ({data: []})),
                        axios.get(`http://localhost:8080/api/marks/${profileData.id}`).catch(() => ({data: []})),
                        axios.get(`http://localhost:8080/api/fees/${profileData.id}`).catch(() => ({data: []}))
                    ]);
                    setAttendance(attRes.data || []);
                    setMarks(marksRes.data || []);
                    setFees(feesRes.data);
                }
            } catch (err) {
                toast.error('Identity sync threshold failed.');
            } finally {
                setLoading(false);
            }
        };
        if (user?.email) fetchProfileAll();
    }, [user]);

    if (loading) return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-10 bg-[#0a0a0a] text-white">
        <Loader2 className="animate-spin text-lime-400" size={100} strokeWidth={1} />
        <p className="font-black uppercase tracking-[1em] text-[12px] text-zinc-500 animate-pulse italic">Syncing Scholar Identity Stream</p>
      </div>
    );

    if (!profile) return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#0a0a0a] p-24 text-center text-rose-500 uppercase font-black tracking-[0.5em] italic animate-pulse">
            Identity Node Null. Handshake protocol failed.
        </div>
    );

    // Compute Metrics
    const totalDays = attendance.length;
    const presentDays = attendance.filter(a => a.status === 'Present').length;
    const attendancePercent = totalDays === 0 ? 0 : Math.round((presentDays / totalDays) * 100);

    const totalFeesPaid = fees ? fees.reduce((sum, f) => sum + (f.amount || 0), 0) : 0;

    // Group Marks
    const subjectMarks = {};
    marks.forEach(m => {
        if(!subjectMarks[m.subject]) subjectMarks[m.subject] = { Mids: '-', Internals: '-', Assignment: '-' };
        if(m.type) subjectMarks[m.subject][m.type] = m.marks;
        else subjectMarks[m.subject]['Mids'] = m.marks; // Fallback
    });

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-6 lg:p-14 min-h-screen relative overflow-hidden">
            {/* Header Persona */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-20 mb-32 relative overflow-visible z-10">
                <div className="flex-1 transition-all">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="flex items-center gap-3 bg-lime-400/10 w-fit px-6 py-3 rounded-full text-[11px] font-black uppercase tracking-[0.5em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl shadow-2xl">
                           <Fingerprint size={16} className="animate-pulse" /> Identity Token Active
                        </div>
                    </div>
                    <h1 className="text-8xl lg:text-[11rem] font-black mb-12 leading-[0.8] tracking-tighter uppercase italic transition-all transform-gpu">
                      Institutional <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">Persona.</span>
                    </h1>
                    <p className="text-zinc-500 mb-14 max-w-2xl leading-relaxed text-2xl font-medium opacity-80 italic border-l-8 border-lime-400/20 pl-12">Universal scholar mapping accurately synchronized across our global registry nodes with clinical administrative precision and end-to-end encryption.</p>
                </div>
                
                <div className="relative group shrink-0 mx-auto lg:mx-0">
                    <div className="absolute inset-0 bg-lime-400/[0.08] blur-[150px] rounded-full scale-150 animate-pulse"></div>
                    <div className="w-80 h-80 lg:w-[500px] lg:h-[500px] bg-zinc-950 rounded-[5rem] border-2 border-zinc-900 flex flex-col items-center justify-center transition-all duration-1000 group-hover:rotate-3 shadow-[0_100px_200px_-50px_rgba(0,0,0,1)] relative overflow-hidden group/card p-10">
                        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-lime-400 via-emerald-400 to-lime-400"></div>
                        <div className="w-48 h-48 lg:w-60 lg:h-60 bg-black rounded-[3rem] border-2 border-zinc-900 flex items-center justify-center mb-10 relative group/avatar overflow-hidden">
                             <User size={120} className="text-zinc-800 group-hover/avatar:text-lime-400 transition-all duration-700 group-hover/avatar:scale-110" />
                             <div className="absolute inset-0 bg-lime-400/5 opacity-0 group-hover/avatar:opacity-100 transition-opacity"></div>
                        </div>
                        <h2 className="text-4xl font-black tracking-tighter uppercase italic text-center leading-none">{profile.name}</h2>
                        <span className="text-[13px] font-black uppercase tracking-[0.6em] text-lime-400 mt-5 italic tabular-nums">{profile.rollNumber || 'NODE-PENDING'}</span>
                    </div>
                </div>
            </div>

            {/* Profile Matrix (ZeeFrames-style grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32 z-10 relative">
                <div className="bg-zinc-900/40 p-16 rounded-[4.5rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 transition-all duration-1000 relative overflow-hidden h-96 flex flex-col justify-between shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]">
                     <div className="flex items-center gap-6 text-zinc-600 group-hover:text-lime-400 transition-colors">
                        <Mail size={44} />
                        <span className="text-[14px] font-black uppercase tracking-[0.6em] italic leading-none">Electronic Protocol</span>
                     </div>
                     <p className="text-4xl font-black text-white tracking-tighter truncate group-hover:translate-x-2 transition-transform italic uppercase">{profile.email}</p>
                     <div className="absolute bottom-[-40px] right-[-40px] text-zinc-900 opacity-10 group-hover:opacity-30 transition-opacity transform rotate-12">
                         <Mail size={260} />
                     </div>
                </div>

                <div className="bg-zinc-900/40 p-16 rounded-[4.5rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 transition-all duration-1000 relative overflow-hidden h-96 flex flex-col justify-between shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]">
                     <div className="flex items-center gap-6 text-zinc-600 group-hover:text-indigo-400 transition-colors">
                        <GraduationCap size={44} />
                        <span className="text-[14px] font-black uppercase tracking-[0.6em] italic leading-none">Institutional Module</span>
                     </div>
                     <div className="overflow-hidden">
                        <p className="text-4xl font-black text-white tracking-tighter group-hover:translate-x-2 transition-transform italic uppercase leading-tight line-clamp-3">{profile.course || 'PENDING_REGISTRY'}</p>
                     </div>
                     <div className="absolute bottom-[-40px] right-[-40px] text-zinc-900 opacity-10 group-hover:opacity-30 transition-opacity transform rotate-12">
                         <GraduationCap size={260} />
                     </div>
                </div>

                <div className="bg-zinc-900/40 p-16 rounded-[4.5rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 transition-all duration-1000 relative overflow-hidden h-96 flex flex-col justify-between shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]">
                     <div className="flex items-center gap-6 text-zinc-600 group-hover:text-emerald-400 transition-colors">
                        <Phone size={44} />
                        <span className="text-[14px] font-black uppercase tracking-[0.6em] italic leading-none">Interface Node</span>
                     </div>
                     <p className="text-4xl font-black text-white tracking-tighter truncate group-hover:translate-x-2 transition-transform italic tabular-nums">{profile.phone || 'NODE_NULL'}</p>
                     <div className="absolute bottom-[-40px] right-[-40px] text-zinc-900 opacity-10 group-hover:opacity-30 transition-opacity transform rotate-12">
                         <Phone size={260} />
                     </div>
                </div>

                <div className="bg-zinc-900/40 p-16 rounded-[4.5rem] border border-zinc-800 group hover:bg-zinc-900 hover:-translate-y-4 transition-all duration-1000 relative overflow-hidden h-96 flex flex-col justify-between shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] lg:col-span-2">
                     <div className="flex items-center gap-6 text-zinc-600 group-hover:text-amber-400 transition-colors">
                        <MapPin size={44} />
                        <span className="text-[14px] font-black uppercase tracking-[0.6em] italic leading-none">Deployment Sector</span>
                     </div>
                     <p className="text-5xl font-black text-white tracking-tighter group-hover:translate-x-2 transition-transform italic uppercase leading-tight">{profile.address || 'GLOBAL_NODAL_DEPLOYMENT_ACTIVE'}</p>
                     <div className="absolute bottom-[-50px] right-[-50px] text-zinc-900 opacity-10 group-hover:opacity-30 transition-opacity transform -rotate-6">
                         <MapPin size={340} />
                     </div>
                </div>

                <div className="bg-zinc-900 p-16 rounded-[4.5rem] border border-zinc-800 group hover:bg-black transition-all duration-700 h-96 flex flex-col items-center justify-center cursor-pointer shadow-[0_60px_100px_-20px_rgba(0,0,0,0.8)] relative group/btn">
                     <div className="absolute top-0 left-0 w-full h-4 bg-lime-400/20 group-hover/btn:h-full transition-all"></div>
                     <div className="relative z-10 flex flex-col items-center text-center">
                         <div className="w-24 h-24 bg-white text-black rounded-3xl flex items-center justify-center mb-6 group-hover/btn:rotate-12 transition-all shadow-2xl">
                            <ShieldCheck size={48} />
                         </div>
                         <p className="text-3xl font-black text-lime-400 tracking-[0.2em] uppercase italic flex items-center gap-4">{attendancePercent}% Presence</p>
                         <p className="text-[12px] font-black text-zinc-400 tracking-[0.3em] uppercase italic mt-4">Fees: ₹{totalFeesPaid.toLocaleString()}</p>
                     </div>
                </div>
            </div>

            {/* Subject Detail Matrix */}
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic mb-10 flex items-center gap-4">
                <Activity className="text-lime-400" size={32} /> Academic Detail Matrix
            </h2>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 mb-32 relative z-10">
                {Object.keys(subjectMarks).length === 0 ? (
                     <div className="col-span-full py-10 text-center text-zinc-600 font-black uppercase tracking-widest border border-zinc-800 rounded-3xl">No evaluation data available</div>
                ) : Object.keys(subjectMarks).map(subj => {
                     const subjectAtt = attendance.filter(a => a.subject === subj);
                     const subjPres = subjectAtt.filter(a => a.status === 'Present').length;
                     const subjTot = subjectAtt.length;
                     const subjAttPct = subjTot === 0 ? 'N/A' : Math.round((subjPres/subjTot)*100)+'%';
                     
                     return (
                     <div key={subj} className="bg-zinc-900/40 p-10 rounded-[3rem] border border-zinc-800 group hover:border-lime-400/30 transition-all">
                         <h3 className="text-2xl font-black text-white tracking-tighter uppercase italic mb-6 border-b border-zinc-800 pb-4">{subj}</h3>
                         
                         <div className="grid grid-cols-2 gap-6 mb-8">
                             <div className="bg-black p-6 rounded-2xl border border-zinc-800">
                                 <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest block mb-2">Subject Presence</span>
                                 <span className="text-3xl text-emerald-400 font-black italic">{subjAttPct}</span>
                                 <span className="text-[10px] text-zinc-600 font-bold ml-2">({subjPres}/{subjTot})</span>
                             </div>
                             <div className="bg-black p-6 rounded-2xl border border-zinc-800">
                                 <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest block mb-2">Total Subject Score</span>
                                 <span className="text-3xl text-amber-400 font-black italic">
                                     {Object.values(subjectMarks[subj]).reduce((acc, curr) => curr !== '-' ? acc + Number(curr) : acc, 0)}
                                 </span>
                             </div>
                         </div>

                         <div className="flex gap-4">
                             {['Mids', 'Internals', 'Assignment'].map(t => (
                                 <div key={t} className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-center">
                                     <span className="text-[9px] text-zinc-500 uppercase font-black tracking-widest block mb-1">{t}</span>
                                     <span className="text-xl text-white font-black italic">{subjectMarks[subj][t]}</span>
                                 </div>
                             ))}
                         </div>
                     </div>
                     );
                })}
            </div>

            {/* Footer Logos Placeholder style */}
            <div className="flex flex-wrap items-center justify-center gap-16 lg:gap-32 opacity-15 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000 mb-20">
                <div className="flex items-center gap-5">
                   <ShieldCheck size={40} />
                   <span className="text-2xl font-black tracking-tighter italic uppercase">VaultCore_AI</span>
                </div>
                <div className="flex items-center gap-5">
                   <Zap size={40} />
                   <span className="text-2xl font-black tracking-tighter italic uppercase">NeuroSync.02</span>
                </div>
                <div className="flex items-center gap-5">
                   <Globe size={40} />
                   <span className="text-2xl font-black tracking-tighter italic uppercase">AlphaMatrix</span>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
