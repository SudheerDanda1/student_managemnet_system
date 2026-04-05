import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Plus, Trash2, Edit2, Loader2, Users, ShieldCheck, Sparkles, ChevronRight, UserPlus, Fingerprint, Activity } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', rollNumber: '', course: '', phone: '', address: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const { data } = await axios.get('http://localhost:8080/api/students');
      setStudents(data);
    } catch (err) {
      toast.error('Identity sync failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8080/api/students/${editingId}`, formData);
        toast.success('Identity record persistent.');
      } else {
        await axios.post('http://localhost:8080/api/students', formData);
        toast.success('New Persona Initialized.');
      }
      setShowModal(false);
      setFormData({ name: '', email: '', rollNumber: '', course: '', phone: '', address: '' });
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      toast.error('Sync protocol error.');
    }
  };

  const handleEdit = (s) => {
    setFormData(s);
    setEditingId(s.id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Authorize identity deletion?')) return;
    try {
      await axios.delete(`http://localhost:8080/api/students/${id}`);
      toast.success('Identity record nullified.');
      fetchStudents();
    } catch (err) {
      toast.error('Deletion protocol failed.');
    }
  };

  const filtered = students.filter(s => 
    s.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
      <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
      <p className="font-black uppercase tracking-[0.5em] text-[10px] text-zinc-500 animate-pulse">Mapping Student Persona Clusters</p>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen relative">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12 relative overflow-visible">
          <div className="z-10 transition-all">
              <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center gap-2 bg-lime-400/10 w-fit px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-lime-400 border border-lime-400/20 backdrop-blur-3xl">
                     <Users size={14} className="animate-pulse" /> Registry Nodes Active
                  </div>
              </div>
              <h1 className="text-7xl lg:text-9xl font-black mb-10 leading-[0.9] tracking-tighter uppercase italic transition-all transform-gpu">
                Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400 animate-gradient-x">Registry.</span>
              </h1>
              <p className="text-zinc-400 mb-12 max-w-xl leading-relaxed text-xl font-medium opacity-80 italic border-l-4 border-lime-400/30 pl-8">Mass institutional identity mapping. Oversee the entire digital persona landscape with clinical administrative oversight.</p>
          </div>
          
          <button 
            onClick={() => {setEditingId(null); setFormData({ name: '', email: '', rollNumber: '', course: '', phone: '', address: '' }); setShowModal(true);}} 
            className="px-14 py-8 bg-lime-400 text-black font-black uppercase tracking-[0.3em] text-[11px] rounded-[2rem] hover:bg-white hover:-translate-y-2 transition-all shadow-[0_30px_80px_rgba(163,230,53,0.3)] flex items-center gap-4 group/btn z-10 cursor-pointer"
          >
              Initialize New Persona <UserPlus size={24} className="group-hover/btn:rotate-12 transition-transform" />
          </button>
      </div>

      <div className="bg-zinc-900/40 rounded-[3.5rem] border border-zinc-800 overflow-hidden mb-24 relative shadow-2xl">
           <div className="p-10 lg:p-14 border-b border-zinc-800 bg-gradient-to-br from-zinc-900 to-black/50 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                  <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-4">
                      <Fingerprint className="text-lime-400" size={32} /> Central Registry Index
                  </h2>
                  <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3 italic">Verified Persona Stream</p>
              </div>
              <div className="relative group max-w-md w-full">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-lime-400 transition-colors" size={24} />
                  <input 
                      type="text" 
                      placeholder="Filter by Identity VAL..." 
                      className="w-full pl-16 pr-10 py-5 bg-black border border-zinc-800 rounded-[1.5rem] outline-none focus:border-lime-400 focus:bg-[#0a0a0a] transition-all text-white font-black text-lg shadow-inner uppercase italic tracking-tighter"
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
                          <th className="px-14 py-10">Institutional Persona</th>
                          <th className="px-14 py-10">Academic Module</th>
                          <th className="px-14 py-10 text-right">Registry Actions</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900">
                      {filtered.map((s) => (
                           <tr key={s.id} className="hover:bg-lime-400/[0.03] transition-all group/row">
                              <td className="px-14 py-10">
                                  <div className="px-5 py-2 bg-zinc-900 rounded-xl font-black text-zinc-500 text-[10px] border border-zinc-800 uppercase tracking-widest group-hover/row:bg-white group-hover/row:text-black transition-all italic w-fit tabular-nums">
                                      {s.rollNumber || 'ID-TBD'}
                                  </div>
                              </td>
                              <td className="px-14 py-10">
                                  <div className="flex items-center gap-6">
                                      <div className="w-16 h-16 rounded-[1.25rem] bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 font-black text-2xl group-hover/row:scale-110 group-hover/row:rotate-6 transition-all shadow-xl group-hover/row:border-lime-400/50 group-hover/row:text-lime-400 overflow-hidden relative">
                                          {s.name?.charAt(0) || '?'}
                                          <div className="absolute inset-x-0 bottom-0 h-1 bg-lime-400 group-hover/row:h-full group-hover/row:opacity-5 transition-all"></div>
                                      </div>
                                      <div className="flex flex-col">
                                          <span className="font-black text-zinc-200 tracking-tighter text-2xl group-hover/row:translate-x-1 transition-transform italic uppercase">{s.name}</span>
                                          <span className="text-zinc-600 text-[9px] font-black uppercase tracking-widest leading-none mt-1">{s.email}</span>
                                      </div>
                                  </div>
                              </td>
                              <td className="px-14 py-10">
                                  <span className="text-lg font-black text-zinc-500 uppercase tracking-tighter group-hover/row:text-white transition-colors">{s.course}</span>
                              </td>
                              <td className="px-14 py-10 text-right">
                                  <div className="flex items-center justify-end gap-3">
                                      <button onClick={() => handleEdit(s)} className="p-4 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-2xl transition-all shadow-xl hover:scale-110 cursor-pointer">
                                          <Edit2 size={20} />
                                      </button>
                                      <button onClick={() => handleDelete(s.id)} className="p-4 bg-zinc-900 border border-zinc-800 text-rose-500 hover:text-white hover:bg-rose-500 rounded-2xl transition-all shadow-xl hover:scale-110 cursor-pointer">
                                          <Trash2 size={20} />
                                      </button>
                                  </div>
                              </td>
                           </tr>
                      ))}
                  </tbody>
              </table>
              {filtered.length === 0 && (
                   <div className="p-32 text-center">
                       <Fingerprint size={80} strokeWidth={1} className="text-zinc-800 mx-auto mb-8 opacity-40" />
                       <p className="text-zinc-600 font-black uppercase tracking-[0.5em] text-sm italic leading-loose">Identity stream silent. Zero persona matches within the registry.</p>
                   </div>
              )}
          </div>
      </div>

      {/* Modal - Dark Remastered */}
      {showModal && (
          <div className="fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-3xl flex items-center justify-center p-8 z-[100] animate-in fade-in duration-500">
             <div className="bg-zinc-900 border border-zinc-800 w-full max-w-5xl rounded-[4rem] shadow-[0_80px_160px_-40px_rgba(0,0,0,1)] overflow-hidden relative group/modal">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-lime-400 to-emerald-400"></div>
                
                <div className="p-16">
                    <div className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <ShieldCheck size={20} className="text-lime-400" />
                            <span className="text-[11px] font-black uppercase tracking-[0.5em] text-lime-400">Security Sector 7</span>
                        </div>
                        <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase">{editingId ? 'Modify Persona' : 'Initialize New Identity'}</h2>
                        <p className="text-zinc-500 mt-4 font-bold text-lg uppercase tracking-tight">Updating global institutional registry stream...</p>
                    </div>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Full Legal Name</label>
                            <input required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 focus:bg-[#050505] transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Electronic Mail Hash</label>
                            <input type="email" required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 focus:bg-[#050505] transition-all" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Registry Identifier</label>
                            <input required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 focus:bg-[#050505] transition-all" value={formData.rollNumber} onChange={e => setFormData({...formData, rollNumber: e.target.value})} />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-3">Academic Tier/Module</label>
                            <input required className="w-full bg-black border border-zinc-800 rounded-[1.5rem] px-8 py-5 text-white font-bold outline-none focus:border-lime-400 focus:bg-[#050505] transition-all" value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} />
                        </div>
                        <div className="col-span-full mt-10 flex gap-6">
                            <button type="submit" className="flex-1 py-7 bg-lime-400 text-black rounded-[1.8rem] font-black uppercase tracking-[0.4em] text-[11px] hover:bg-white transition-all shadow-2xl active:scale-[0.98] cursor-pointer">Commit Transaction</button>
                            <button type="button" onClick={() => setShowModal(false)} className="px-14 py-7 bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-[1.8rem] font-black uppercase tracking-[0.4em] text-[11px] hover:text-white hover:bg-zinc-700 transition-all cursor-pointer">Abort</button>
                        </div>
                    </form>
                </div>
             </div>
          </div>
      )}

      {/* Background Decor */}
      <div className="fixed top-20 right-20 w-[600px] h-[600px] bg-lime-400/5 blur-[150px] rounded-full pointer-events-none -z-10 animate-pulse"></div>
      <div className="fixed bottom-0 left-[-10%] w-[40vw] h-[40vw] bg-emerald-500/5 blur-[180px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
};

export default AdminStudents;
