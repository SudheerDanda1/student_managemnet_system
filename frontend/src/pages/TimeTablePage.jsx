import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { CalendarDays, Plus, Trash2, Clock, BookOpen, User, Loader2, Layers } from 'lucide-react';
import { toast } from 'react-toastify';

const TimeTablePage = () => {
    const { user } = useContext(AuthContext);
    const [timetable, setTimetable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ dayOfWeek: 'Monday', subject: '', startTime: '', endTime: '', facultyName: '' });

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    useEffect(() => {
        fetchTimetable();
    }, []);

    const fetchTimetable = async () => {
        try {
            const { data } = await axios.get('http://localhost:8080/api/timetable');
            setTimetable(data);
        } catch (error) {
            toast.error('Failed to load timetable');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            // Append seconds for LocalTime format if needed by JPA
            const payload = {
                 ...formData,
                 startTime: formData.startTime.length === 5 ? `${formData.startTime}:00` : formData.startTime,
                 endTime: formData.endTime.length === 5 ? `${formData.endTime}:00` : formData.endTime
            };
            await axios.post('http://localhost:8080/api/timetable', payload);
            toast.success('Timetable Entry Added');
            setShowForm(false);
            fetchTimetable();
        } catch (err) {
            toast.error('Failed to create entry');
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/timetable/${id}`);
            toast.success('Entry Deleted');
            fetchTimetable();
        } catch (err) {
            toast.error('Failed to delete entry');
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 bg-[#0a0a0a] text-white">
            <Loader2 className="animate-spin text-purple-400" size={80} strokeWidth={1} />
        </div>
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 font-sans bg-[#0a0a0a] text-white p-8 lg:p-14 min-h-screen">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-4 flex items-center gap-4">
                        <Layers className="text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)]" size={50} /> Global Schedule
                    </h1>
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-[11px]">Academic Timetable Mapping Node</p>
                </div>
                {user?.role === 'Admin' && (
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        className="bg-purple-500 text-white px-6 py-4 rounded-xl font-black uppercase text-[12px] tracking-widest flex items-center gap-3 shadow-lg shadow-purple-500/20 hover:bg-white hover:text-black transition-colors">
                        {showForm ? 'Cancel' : <><Plus size={18} /> Schedule Block</>}
                    </button>
                )}
            </div>

            {showForm && user?.role === 'Admin' && (
                <form onSubmit={handleCreate} className="bg-zinc-900 border border-purple-500/20 p-8 rounded-[2rem] mb-12 shadow-2xl flex flex-wrap gap-6 items-end">
                    <div className="flex-1 min-w-[200px]">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Day Cycle</label>
                        <select value={formData.dayOfWeek} onChange={e => setFormData({...formData, dayOfWeek: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-purple-500/50 uppercase text-xs font-bold">
                            {days.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                    <div className="flex-1 min-w-[200px]">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Subject Node</label>
                        <input required type="text" placeholder="e.g. Advanced OS" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-purple-500/50 uppercase text-xs font-bold" />
                    </div>
                    <div className="flex-1 min-w-[150px]">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Init Time</label>
                        <input required type="time" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-purple-500/50 uppercase text-xs font-bold" />
                    </div>
                    <div className="flex-1 min-w-[150px]">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Term Time</label>
                        <input required type="time" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-purple-500/50 uppercase text-xs font-bold" />
                    </div>
                    <div className="flex-1 min-w-[200px]">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Faculty Authority</label>
                        <input required type="text" placeholder="e.g. Dr. Roberts" value={formData.facultyName} onChange={e => setFormData({...formData, facultyName: e.target.value})} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white outline-none focus:border-purple-500/50 uppercase text-xs font-bold" />
                    </div>
                    <div className="w-full">
                         <button type="submit" className="w-full bg-purple-500 text-white font-black uppercase tracking-widest p-4 rounded-xl hover:bg-white hover:text-black transition-colors shadow-lg shadow-purple-500/20">Commit Block</button>
                    </div>
                </form>
            )}

            <div className="flex flex-col gap-8">
                {days.map(day => {
                    const dayEvents = timetable.filter(t => t.dayOfWeek === day).sort((a,b) => a.startTime.localeCompare(b.startTime));
                    if(dayEvents.length === 0) return null;

                    return (
                        <div key={day} className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-[2rem]">
                            <h2 className="text-3xl font-black italic tracking-widest text-zinc-300 uppercase mb-8 border-b border-zinc-800 pb-4">{day} Matrix</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                                {dayEvents.map(entry => (
                                    <div key={entry.id} className="bg-black border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-500/40 transition-colors shadow-2xl">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="bg-zinc-900 border border-zinc-800 text-purple-400 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                                <Clock size={12}/> {entry.startTime.substring(0,5)} - {entry.endTime.substring(0,5)}
                                            </div>
                                            {user?.role === 'Admin' && (
                                                <button onClick={() => handleDelete(entry.id)} className="text-zinc-600 hover:text-red-500 transition-colors p-1">
                                                    <Trash2 size={16}/>
                                                </button>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4">{entry.subject}</h3>
                                        <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-widest">
                                            <User size={14} className="text-purple-400"/> {entry.facultyName}
                                        </div>
                                        <div className="absolute -bottom-6 -right-6 opacity-[0.03] group-hover:opacity-10 group-hover:-rotate-12 transition-all">
                                            <BookOpen size={100} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TimeTablePage;
