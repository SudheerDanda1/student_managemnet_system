import React, { useContext } from 'react';
import { Bell, Search, Settings, ShieldCheck, Mail, User } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Topbar = () => {
  const { user } = useContext(AuthContext);

  const accentColor = user?.role === 'Faculty' ? 'indigo-400' : 'lime-400';

  return (
    <header className="h-[120px] bg-[#0a0a0a]/90 border-b border-zinc-900/50 flex items-center justify-between px-14 lg:px-20 sticky top-0 z-40 backdrop-blur-3xl shadow-2xl">
      <div className="flex items-center bg-zinc-900/40 border border-zinc-800/80 px-10 py-5 rounded-[2rem] w-[550px] focus-within:ring-2 focus-within:ring-lime-400/10 focus-within:border-lime-400/50 focus-within:bg-zinc-900 transition-all group lg:w-[650px]">
        <Search size={24} className="text-zinc-700 mr-5 group-focus-within:text-lime-400 transition-colors" />
        <input 
          type="text" 
          placeholder="System Command Search..." 
          className="bg-transparent border-none outline-none w-full text-lg font-black placeholder-zinc-800 text-white tracking-tighter uppercase italic"
        />
      </div>

      <div className="flex items-center gap-10">
        <div className="flex items-center gap-4 pr-10 border-r border-zinc-900/50">
            <button className={`relative p-5 bg-zinc-900/50 border border-zinc-800 text-zinc-500 hover:text-${accentColor} hover:bg-zinc-900 hover:border-${accentColor} rounded-[1.5rem] transition-all shadow-xl group transform active:scale-95 cursor-pointer`}>
                <Mail size={24} />
                <span className={`absolute top-[-5px] right-[-5px] w-6 h-6 bg-${accentColor} text-black text-[11px] flex items-center justify-center rounded-full border-2 border-[#0a0a0a] font-black`}>2</span>
            </button>
            <button className="relative p-5 bg-zinc-900/50 border border-zinc-800 text-zinc-500 hover:text-emerald-400 hover:bg-zinc-900 hover:border-emerald-400 rounded-[1.5rem] transition-all shadow-xl group transform active:scale-95 cursor-pointer">
                <Bell size={24} />
                <div className="absolute top-4 right-4 w-3 h-3 bg-emerald-500 rounded-full border-2 border-zinc-900 animate-pulse shadow-lg shadow-emerald-500/50"></div>
            </button>
            <button className="p-5 bg-zinc-900/50 border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-900 hover:border-white rounded-[1.5rem] transition-all shadow-xl transform active:scale-95 cursor-pointer">
                <Settings size={24} />
            </button>
        </div>
        
        <div className="flex items-center gap-8 pl-4 group/profile cursor-pointer py-2">
          <div className="text-right hidden xl:block">
            <p className={`text-xl font-black text-white leading-none mb-2 group-hover/profile:text-${accentColor} transition-colors tracking-tighter italic uppercase`}>{user?.email}</p>
            <div className="flex items-center justify-end gap-2.5 opacity-40">
                <ShieldCheck size={14} className={`text-${accentColor}`} />
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] italic">{user?.role} Access</p>
            </div>
          </div>
          <div className={`w-20 h-20 rounded-[1.8rem] p-1 bg-gradient-to-tr from-zinc-800 to-zinc-900 shadow-2xl group-hover/profile:scale-105 transition-all active:scale-95 relative border border-zinc-800 group-hover/profile:border-${accentColor}/50`}>
              <div className="w-full h-full bg-zinc-950 rounded-[1.4rem] flex items-center justify-center text-white ring-1 ring-white/10 overflow-hidden relative group-hover/profile:bg-black transition-colors">
                  <User size={36} className={`text-zinc-700 group-hover/profile:text-${accentColor} opacity-80`} />
                  <div className={`absolute inset-0 bg-${accentColor}/5 opacity-0 group-hover/profile:opacity-100 transition-opacity`}></div>
              </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
