import React, { useState, useEffect } from 'react';
import { Save, Loader2, BookOpen, ClipboardCheck, Sparkles, UserCheck, Search, Zap, Activity, ShieldCheck, ChevronRight } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const FacultyAttendance = () => {
  const [subject, setSubject] = useState('Computer Science 101');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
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
      setStudents(data.map(s => ({ ...s, status: 'Present' })));
    } catch (err) {
      toast.error('Identity sync threshold failed.');
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = (id) => {
    setStudents(prev => prev.map(s => 
      s.id === id ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' } : s
    ));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await Promise.all(students.map(s => 
        axios.post('http://localhost:8080/api/attendance', {
          studentId: s.id,
          date: date,
          status: s.status,
          subject: subject
        })
      ));
      toast.success('Log stream persistent. All nodes updated.');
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
      <Loader2 className="animate-spin text-indigo-400" size={80} strokeWidth={1} />
      <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Initializing Presence Register</p>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
      {/* Attendance Hero */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 relative overflow-visible">
          <div className="z-10 transition-all">
              <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center gap-2 bg-indigo-500/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400 border border-indigo-400/20 backdrop-blur-3xl">
                     <BookOpen size={14} className="animate-pulse" /> Register Active
                  </div>
              </div>
              <h1 className="text-7xl lg:text-9xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic transition-all transform-gpu">
                Presence <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400 animate-gradient-x">Register.</span>
              </h1>
              <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-indigo-400/30 pl-8">Mass presence verification for active institutional clusters. Chronological log mapping with subject-specific metadata.</p>
          </div>
          
          <button 
            onClick={handleSave} 
            disabled={saving || students.length === 0}
            className="px-14 py-8 bg-indigo-500 text-white font-black uppercase tracking-[0.3em] text-[11px] rounded-[2rem] hover:bg-white hover:text-black hover:-translate-y-2 transition-all shadow-[0_30px_80px_rgba(99,102,241,0.3)] flex items-center gap-4 group/btn z-10 cursor-pointer disabled:opacity-50"
          >
              {saving ? <Loader2 className="animate-spin" size={24} /> : <Save size={24} className="group-hover/btn:rotate-12 transition-transform" />}
              Commit Presence Stream
          </button>
      </div>

      {/* Configuration Node */}
      <div className="bg-zinc-900/40 p-12 rounded-[3.5rem] border border-zinc-800 mb-20 flex flex-wrap gap-10 items-end relative overflow-hidden group hover:border-indigo-400/30 transition-all">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:rotate-12 transition-transform">
              <Zap size={140} className="text-indigo-400" />
          </div>
          <div className="flex-1 min-w-[300px] space-y-4">
              <div className="flex items-center gap-3 ml-2">
                 <ShieldCheck className="text-indigo-400" size={16} />
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none">Cluster Module</label>
              </div>
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white font-bold outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer uppercase italic tracking-tighter">
                  <option>Computer Science 101 - Primary</option>
                  <option>Data Structures & Models - Advanced</option>
                  <option>System Architecture - Core</option>
              </select>
          </div>
          <div className="flex-1 min-w-[200px] space-y-4">
              <div className="flex items-center gap-3 ml-2">
                 <Activity className="text-emerald-400" size={16} />
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none">Epoch Data</label>
              </div>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white font-bold outline-none focus:border-indigo-500 transition-all cursor-text uppercase tabular-nums" />
          </div>
      </div>

      {/* Registry Table */}
      <div className="bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 overflow-hidden mb-24 relative shadow-2xl">
           <div className="p-10 lg:p-14 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black/50 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                  <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4">
                      <ClipboardCheck className="text-indigo-400" size={32} /> Registry Nodes
                  </h2>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3 italic">Verified Persona Matrix</p>
              </div>
              <div className="relative group max-w-md w-full">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-indigo-400 transition-colors" size={24} />
                  <input 
                      type="text" 
                      placeholder="Filter by Identity VAL..." 
                      className="w-full pl-16 pr-10 py-5 bg-black border border-zinc-800 rounded-[1.5rem] outline-none focus:border-indigo-400 focus:bg-[#0a0a0a] transition-all text-white font-black text-lg shadow-inner uppercase italic tracking-tighter"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                  />
              </div>
          </div>

          <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                  <thead className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black border-b border-zinc-800 bg-black/30">
                      <tr>
                          <th className="px-14 py-10">Identifier</th>
                          <th className="px-14 py-10">Student Persona</th>
                          <th className="px-14 py-10 text-right">Presence Logic</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900">
                      {filtered.map((s) => (
                           <tr key={s.id} className="hover:bg-indigo-500/[0.03] transition-all group/row">
                              <td className="px-14 py-10">
                                  <div className="px-5 py-2 bg-zinc-900 rounded-xl font-black text-zinc-500 text-[10px] border border-zinc-800 uppercase tracking-widest group-hover/row:bg-white group-hover/row:text-black transition-all italic w-fit tabular-nums">
                                      {s.rollNumber || 'ID-TBD'}
                                  </div>
                              </td>
                              <td className="px-14 py-10">
                                  <div className="flex items-center gap-6">
                                      <div className={`w-16 h-16 rounded-[1.25rem] bg-zinc-900 border border-zinc-800 flex items-center justify-center font-black text-2xl transition-all shadow-xl overflow-hidden relative ${s.status === 'Present' ? 'text-emerald-400 border-emerald-500/20 shadow-emerald-500/10' : 'text-rose-500 border-rose-500/20'}`}>
                                          {s.name?.charAt(0) || '?'}
                                          <div className={`absolute inset-x-0 bottom-0 h-1 transition-all ${s.status === 'Present' ? 'bg-emerald-400' : 'bg-rose-500'}`}></div>
                                      </div>
                                      <div className="flex flex-col">
                                          <span className="font-black text-zinc-200 tracking-tighter text-2xl group-hover/row:translate-x-1 transition-transform italic uppercase">{s.name}</span>
                                          <span className="text-zinc-600 text-[9px] font-black uppercase tracking-widest leading-none mt-1">{s.email}</span>
                                      </div>
                                  </div>
                              </td>
                              <td className="px-14 py-10 text-right">
                                  <button onClick={() => toggleStatus(s.id)} className={`px-12 py-4 rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-2xl active:scale-95 group/btn cursor-pointer italic ${
                                       s.status === 'Present' 
                                       ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500 hover:text-black' 
                                       : 'bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500 hover:text-white'
                                  }`}>
                                     {s.status} <Sparkles size={16} className="ml-2 inline opacity-40 group-hover:rotate-12 transition-transform" />
                                  </button>
                              </td>
                           </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </div>
       
      {/* Decorative */}
      <div className="fixed top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-500/5 blur-[180px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
};

export default FacultyAttendance;
