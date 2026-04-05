import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Activity, Plus, Trash2, Calendar, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const EventsPage = () => {
    const { user } = useContext(AuthContext);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', date: '', description: '', organizer: user?.name || 'Faculty' });

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const { data } = await axios.get('http://localhost:8080/api/events');
            setEvents(data);
        } catch (error) {
            toast.error('Failed to load events');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/events', formData);
            toast.success('Event Added');
            setFormData({ title: '', date: '', description: '', organizer: user?.name || 'Faculty' });
            setShowForm(false);
            fetchEvents();
        } catch (err) {
            toast.error('Failed to create event');
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/events/${id}`);
            toast.success('Event Deleted');
            fetchEvents();
        } catch (err) {
            toast.error('Failed to delete event');
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
            <Loader2 className="animate-spin text-lime-400" size={80} strokeWidth={1} />
        </div>
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-4 flex items-center gap-4">
                        <Activity className="text-lime-400" size={50} /> Global Events
                    </h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[11px]">Institute Active Chronicles</p>
                </div>
                {user?.role === 'Faculty' && (
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        className="bg-lime-400 text-black px-6 py-4 rounded-xl font-black uppercase text-[12px] tracking-widest flex items-center gap-3 hover:scale-105 transition-transform">
                        {showForm ? 'Cancel' : <><Plus size={18} /> New Event</>}
                    </button>
                )}
            </div>

            {showForm && user?.role === 'Faculty' && (
                <form onSubmit={handleCreateEvent} className="bg-zinc-900 border border-lime-400/20 p-8 rounded-[2rem] mb-12 shadow-2xl space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <input required type="text" placeholder="EVENT TITLE" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-lime-400/50 uppercase text-xs tracking-widest font-bold" />
                        <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="bg-black border border-zinc-800 p-4 rounded-xl text-zinc-400 outline-none focus:border-lime-400/50 uppercase text-xs tracking-widest font-bold" />
                    </div>
                    <textarea required placeholder="EVENT DESCRIPTION" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-lime-400/50 uppercase text-xs tracking-widest font-bold h-32"></textarea>
                    <button type="submit" className="w-full bg-lime-400 text-black font-black uppercase tracking-widest p-4 rounded-xl hover:bg-white transition-colors">Broadcast Event Node</button>
                </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {events.length === 0 ? (
                    <div className="col-span-full py-20 text-center flex flex-col items-center">
                        <AlertCircle size={60} className="text-zinc-800 mb-6" />
                        <span className="text-zinc-600 font-black uppercase tracking-[0.4em]">NO ACTIVE EVENTS</span>
                    </div>
                ) : events.map(ev => (
                    <div key={ev.id} className="bg-zinc-900/40 border border-zinc-800 p-8 rounded-[2.5rem] hover:bg-zinc-900 hover:-translate-y-2 transition-all relative overflow-hidden group">
                        <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-20 transition-opacity">
                            <Sparkles size={180} className="text-lime-400" />
                        </div>
                        <div className="relative z-10 flex justify-between items-start mb-6">
                            <div className="bg-lime-400/10 text-lime-400 px-4 py-2 rounded-lg text-[10px] uppercase font-black tracking-widest border border-lime-400/20">{ev.date}</div>
                            {user?.role === 'Faculty' && (
                                <button onClick={() => handleDelete(ev.id)} className="text-zinc-600 hover:text-red-500 transition-colors">
                                    <Trash2 size={20} />
                                </button>
                            )}
                        </div>
                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tight mb-4">{ev.title}</h3>
                        <p className="text-zinc-400 text-sm mb-6 leading-relaxed bg-black/50 p-4 rounded-xl">{ev.description}</p>
                        <div className="flex items-center gap-3 text-zinc-500 text-xs font-bold uppercase tracking-widest border-t border-zinc-800 pt-6">
                            <Calendar size={14} className="text-lime-400" /> ORGANIZER: {ev.organizer}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EventsPage;
