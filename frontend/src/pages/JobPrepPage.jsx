import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Target, Plus, Trash2, Link, Zap, Loader2, PlayCircle, GraduationCap, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const JobPrepPage = () => {
    const { user } = useContext(AuthContext);
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', category: 'DSA', link: '', description: '' });

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const { data } = await axios.get('http://localhost:8080/api/job-prep');
            setResources(data);
        } catch (error) {
            toast.error('Failed to load resources');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/job-prep', formData);
            toast.success('Resource Added');
            setFormData({ title: '', category: 'DSA', link: '', description: '' });
            setShowForm(false);
            fetchResources();
        } catch (err) {
            toast.error('Failed to create resource');
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/job-prep/${id}`);
            toast.success('Resource Deleted');
            fetchResources();
        } catch (err) {
            toast.error('Failed to delete resource');
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
            <Loader2 className="animate-spin text-amber-400" size={80} strokeWidth={1} />
        </div>
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-4 flex items-center gap-4">
                        <Target className="text-amber-400" size={50} /> Career Prep Matrix
                    </h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[11px]">Curated Placement Resources: Striver A2Z & Core Subjects</p>
                </div>
                {user?.role === 'Faculty' && (
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        className="bg-amber-400 text-black px-6 py-4 rounded-xl font-black uppercase text-[12px] tracking-widest flex items-center gap-3 hover:scale-105 transition-transform">
                        {showForm ? 'Cancel' : <><Plus size={18} /> Add Target</>}
                    </button>
                )}
            </div>

            {showForm && user?.role === 'Faculty' && (
                <form onSubmit={handleCreate} className="bg-zinc-900 border border-amber-400/20 p-8 rounded-[2rem] mb-12 shadow-2xl space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-amber-400/50 uppercase text-xs tracking-widest font-bold">
                            <option value="DSA">DSA (Striver A2Z)</option>
                            <option value="Core Subject">Core Subject (YouTube)</option>
                            <option value="Aptitude">Aptitude</option>
                        </select>
                        <input required type="text" placeholder="RESOURCE TITLE" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-amber-400/50 uppercase text-xs tracking-widest font-bold" />
                    </div>
                    <input required type="url" placeholder="EXTERNAL LINK" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-amber-400/50 uppercase text-xs tracking-widest font-bold" />
                    <textarea required placeholder="BRIEF DESCRIPTION" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-amber-400/50 uppercase text-xs tracking-widest font-bold h-24"></textarea>
                    <button type="submit" className="w-full bg-amber-400 text-black font-black uppercase tracking-widest p-4 rounded-xl hover:bg-white transition-colors">Inject Resource Node</button>
                </form>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {resources.length === 0 ? (
                    <div className="col-span-full py-20 text-center flex flex-col items-center">
                        <AlertCircle size={60} className="text-zinc-800 mb-6" />
                        <span className="text-zinc-600 font-black uppercase tracking-[0.4em]">NO TARGETS AQUIRED</span>
                    </div>
                ) : resources.map(res => (
                    <div key={res.id} className="bg-zinc-900 border border-zinc-800 p-8 rounded-[2.5rem] flex gap-8 items-center hover:border-amber-400/30 transition-all group">
                        <div className="w-24 h-24 shrink-0 rounded-[1.5rem] bg-black border border-zinc-800 flex items-center justify-center shadow-inner relative overflow-hidden group-hover:scale-105 transition-transform">
                             {res.category === 'DSA' ? <Zap size={40} className="text-sky-400" /> : <PlayCircle size={40} className="text-red-500" />}
                             <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md ${res.category === 'DSA' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                                    {res.category}
                                </span>
                                {user?.role === 'Faculty' && (
                                    <button onClick={() => handleDelete(res.id)} className="text-zinc-600 hover:text-red-500 transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>
                            <h3 className="text-2xl font-black text-white italic uppercase tracking-tight mb-2">{res.title}</h3>
                            <p className="text-zinc-500 text-sm mb-4 line-clamp-2 italic">{res.description}</p>
                            <a href={res.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-amber-400 hover:text-white transition-colors">
                                Open Resource Link <Link size={14} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JobPrepPage;
