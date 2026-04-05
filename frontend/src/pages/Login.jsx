import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, Sparkles, ShieldCheck, GraduationCap, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.email}!`);
      navigate(user.role === 'Admin' ? '/admin' : user.role === 'Faculty' ? '/faculty' : '/student');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] relative overflow-hidden font-sans">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[32px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden relative z-10 mx-4 border border-white">
        
        {/* Left Side: Illustration & Value Prop */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-indigo-700 via-indigo-600 to-indigo-800 text-white relative">
            <div className="flex items-center gap-2 mb-12">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center ring-1 ring-white/30">
                    <GraduationCap size={24} className="text-white" />
                </div>
                <span className="text-2xl font-black tracking-tighter">SmartEdu<span className="text-indigo-300">.</span></span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-5xl font-black leading-[1.1] mb-6">Empowering the next <span className="text-indigo-300">generation</span> of learners.</h2>
                <p className="text-indigo-100/80 text-lg font-medium max-w-md leading-relaxed">A centralized ecosystem designed for academic excellence, administrative efficiency, and student growth.</p>
                
                <div className="mt-12 space-y-6">
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all">
                        <div className="p-2 bg-indigo-500/30 rounded-lg text-indigo-300 group-hover:scale-110 transition-transform"><ShieldCheck size={20} /></div>
                        <div>
                            <p className="font-bold text-sm">Enterprise Security</p>
                            <p className="text-xs text-indigo-200/60 mt-0.5">JWT-based role protection for all tiers.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all">
                        <div className="p-2 bg-indigo-500/30 rounded-lg text-indigo-300 group-hover:scale-110 transition-transform"><Sparkles size={20} /></div>
                        <div>
                            <p className="font-bold text-sm">Real-time Analytics</p>
                            <p className="text-xs text-indigo-200/60 mt-0.5">Instant insights into attendance & marks.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-auto pt-12 flex justify-between items-center text-xs text-indigo-200/50 font-bold uppercase tracking-widest">
                <span>© 2026 SmartEdu Systems</span>
                <div className="flex gap-4">
                    <span className="hover:text-white cursor-pointer transition-colors">Documentation</span>
                    <span className="hover:text-white cursor-pointer transition-colors">Support</span>
                </div>
            </div>
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center bg-white">
            <div className="max-w-md w-full mx-auto">
                <div className="mb-10">
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Welcome Back</h1>
                    <p className="text-slate-500 font-medium">Log in to access your customized dashboard.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2 group">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                            <input 
                                type="email" 
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-indigo-600 focus:bg-white transition-all font-semibold text-slate-700 placeholder-slate-400 shadow-sm"
                                placeholder="name@school.edu"
                                value={email} onChange={(e) => setEmail(e.target.value)} required 
                            />
                        </div>
                    </div>

                    <div className="space-y-2 group">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Password</label>
                            <span className="text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer transition-colors">Forgot Pwd?</span>
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                            <input 
                                type="password" 
                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-indigo-600 focus:bg-white transition-all font-semibold text-slate-700 placeholder-slate-400 shadow-sm"
                                placeholder="••••••••"
                                value={password} onChange={(e) => setPassword(e.target.value)} required 
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 cursor-pointer group"
                    >
                        {loading ? <Loader2 className="animate-spin" size={24} /> : (
                            <>
                                Sign In To Account 
                                <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200 relative overflow-hidden group">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 relative z-10">Access Preview</p>
                    <div className="grid grid-cols-3 gap-2 relative z-10">
                        <button onClick={() => {setEmail('admin@school.edu'); setPassword('admin123')}} className="text-[10px] font-black py-1.5 px-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all cursor-pointer">ADMIN</button>
                        <button onClick={() => {setEmail('faculty@school.edu'); setPassword('faculty123')}} className="text-[10px] font-black py-1.5 px-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all cursor-pointer">FACULTY</button>
                        <button onClick={() => {setEmail('student@school.edu'); setPassword('student123')}} className="text-[10px] font-black py-1.5 px-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all cursor-pointer">STUDENT</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
