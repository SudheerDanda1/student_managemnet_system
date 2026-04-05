import React, { useContext } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Layout = ({ allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] text-white">
        <div className="w-20 h-20 border-4 border-lime-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-10 font-black tracking-[0.5em] uppercase text-[10px] text-zinc-500 italic">Initializing Environmental Core</p>
    </div>
  );

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] font-sans text-white/90 selection:bg-lime-400 selection:text-black">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#0a0a0a] p-10 lg:p-20 xl:p-24 relative">
          <div className="max-w-[1800px] mx-auto relative z-10">
             <Outlet />
          </div>
          {/* Global Ambient Glows */}
          <div className="fixed top-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-lime-400/[0.03] blur-[200px] rounded-full pointer-events-none -z-10"></div>
          <div className="fixed bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-500/[0.03] blur-[200px] rounded-full pointer-events-none -z-10"></div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
