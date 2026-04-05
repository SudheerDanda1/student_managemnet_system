import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, FileText, CreditCard, LogOut, GraduationCap, ChevronRight, Sparkles, Award, ShieldCheck, Zap, Activity } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);

  const adminLinks = [
    { name: 'Control Center', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Student Registry', path: '/admin/students', icon: <Users size={20} /> },
    { name: 'Fiscal Audit', path: '/admin/fees', icon: <CreditCard size={20} /> },
    { name: 'Time Table', path: '/admin/timetable', icon: <BookOpen size={20} /> },
  ];

  const facultyLinks = [
    { name: 'Faculty Hub', path: '/faculty', icon: <LayoutDashboard size={20} /> },
    { name: 'Attendance Matrix', path: '/faculty/attendance', icon: <BookOpen size={20} /> },
    { name: 'Marks Portfolio', path: '/faculty/academics', icon: <Award size={20} /> },
    { name: 'Events Node', path: '/faculty/events', icon: <Activity size={20} /> },
    { name: 'Job Prep Base', path: '/faculty/jobprep', icon: <Zap size={20} /> },
  ];

  const studentLinks = [
    { name: 'Learning Dashboard', path: '/student', icon: <LayoutDashboard size={20} /> },
    { name: 'Personal Identity', path: '/student/profile', icon: <Users size={20} /> },
    { name: 'Presence Logs', path: '/student/attendance', icon: <BookOpen size={20} /> },
    { name: 'Academic Marks', path: '/student/grades', icon: <FileText size={20} /> },
    { name: 'Financial Vault', path: '/student/fees', icon: <CreditCard size={20} /> },
    { name: 'Job Resources', path: '/student/jobprep', icon: <Zap size={20} /> },
    { name: 'Global Events', path: '/student/events', icon: <Activity size={20} /> },
    { name: 'Schedule View', path: '/student/timetable', icon: <FileText size={20} /> },
  ];

  const links = user?.role === 'Admin' ? adminLinks : user?.role === 'Faculty' ? facultyLinks : studentLinks;

  const accentColor = user?.role === 'Admin' ? 'lime-400' : user?.role === 'Faculty' ? 'indigo-400' : 'lime-400';
  const shadowColor = user?.role === 'Admin' ? 'lime-400/20' : user?.role === 'Faculty' ? 'indigo-400/20' : 'lime-400/20';

  return (
    <aside className="w-80 bg-black flex flex-col min-h-screen z-50 transition-all border-r border-[#1a1a1a] shadow-2xl relative">
      {/* Glow Backdrop */}
      <div className={`absolute top-0 left-0 w-full h-[30%] bg-${accentColor}/5 blur-[100px] pointer-events-none`}></div>

      <div className="p-10 flex items-center mb-12 relative z-10">
        <div className={`w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mr-5 shadow-2xl transition-all duration-700 hover:rotate-12 group cursor-pointer hover:border-${accentColor}/50`}>
          <GraduationCap size={32} className={`text-${accentColor} drop-shadow-lg transition-colors group-hover:text-white`} />
        </div>
        <div className="overflow-hidden">
            <h1 className="text-3xl font-black text-white tracking-tighter leading-none uppercase italic">SmartEdu</h1>
            <p className={`text-[10px] font-black text-${accentColor} uppercase tracking-[0.5em] mt-1 italic animate-pulse`}>v.2.0</p>
        </div>
      </div>
      
      <div className="flex-1 py-4 px-8 flex flex-col gap-4 overflow-y-auto relative z-10 custom-scrollbar">
        <div className="px-5 mb-6 flex items-center gap-3 opacity-20">
            <div className={`w-1 h-1 rounded-full bg-white`}></div>
            <p className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Node Navigation</p>
        </div>
        
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end
            className={({ isActive }) =>
              `flex items-center justify-between px-6 py-5 rounded-2xl transition-all duration-500 group font-black text-xs relative overflow-hidden border-2 border-transparent ${
                isActive 
                  ? `text-white bg-zinc-900 border-${accentColor}/30` 
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-900/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-5 relative z-10">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-700 shadow-2xl ${
                        isActive ? `bg-${accentColor} text-black scale-110 rotate-3` : 'bg-zinc-900 text-zinc-600 group-hover:bg-zinc-800 group-hover:text-white border border-zinc-800'
                    }`}>
                        {link.icon}
                    </div>
                    <span className={`tracking-widest uppercase transition-all duration-500 ${isActive ? 'translate-x-1' : ''}`}>{link.name}</span>
                </div>
                {isActive && (
                    <div className={`w-1.5 h-1.5 rounded-full bg-${accentColor} relative z-10 shadow-[0_0_15px_rgba(163,230,53,0.8)] animate-pulse`}></div>
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="p-8 mt-auto relative z-10">
        <div className="bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-800 relative overflow-hidden group/card shadow-2xl transition-all hover:border-zinc-700">
            <div className="relative z-10">
                <div className="flex items-center gap-5 mb-8">
                    <div className="relative">
                        <div className={`w-16 h-16 rounded-[1.5rem] bg-black border border-zinc-800 flex items-center justify-center font-black text-white text-2xl shadow-2xl transition-transform group-hover/card:scale-110 group-hover/card:-rotate-6`}>
                            {user?.role?.charAt(0)}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 bg-${accentColor} border-4 border-zinc-900 rounded-full animate-pulse shadow-lg`}></div>
                    </div>
                    <div className="overflow-hidden">
                        <p className={`text-[10px] font-black text-${accentColor} uppercase mb-1 tracking-[0.3em] italic truncate`}>Session Protocol</p>
                        <p className="text-xl font-black text-white leading-none truncate tracking-tighter uppercase italic">{user?.role}</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-8">
                    <div className="bg-black p-3 rounded-2xl border border-zinc-800 flex flex-col items-center group-hover/card:border-zinc-700 transition-colors">
                        <Zap size={16} className={`text-${accentColor} mb-1`} />
                        <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Active</span>
                    </div>
                    <div className="bg-black p-3 rounded-2xl border border-zinc-800 flex flex-col items-center group-hover/card:border-zinc-700 transition-colors">
                        <ShieldCheck size={16} className="text-white mb-1" />
                        <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Secure</span>
                    </div>
                </div>

                <button
                    onClick={logout}
                    className={`flex justify-center items-center gap-4 w-full py-5 bg-black hover:bg-white hover:text-black border border-zinc-800 text-zinc-400 rounded-[1.5rem] transition-all shadow-2xl text-[10px] font-black uppercase tracking-[0.4em] active:scale-95 cursor-pointer group/btn`}
                >
                    <LogOut size={16} className="group-hover/btn:translate-x-[-2px] transition-transform" /> Sign Out Global
                </button>
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
