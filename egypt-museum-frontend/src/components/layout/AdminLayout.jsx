import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Archive, Megaphone, MessageSquare,
  Settings, Menu, X, LogOut, ChevronRight, Bot
} from 'lucide-react';
import useAuthStore from '../../store/authStore';

const ADMIN_LINKS = [
  { path: '/admin',            icon: LayoutDashboard, label: 'Dashboard',    exact: true },
  { path: '/admin/users',      icon: Users,           label: 'Users' },
  { path: '/admin/artifacts',  icon: Archive,         label: 'Artifacts' },
  { path: '/admin/announcements', icon: Megaphone,    label: 'Announcements' },
  { path: '/admin/feedback',   icon: MessageSquare,   label: 'Feedback' },
  { path: '/admin/settings',   icon: Settings,        label: 'Settings' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-[#060608]">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#0A0A0F] border-r border-gold-500/10 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'}`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gold-500/10 flex items-center gap-3">
          <span className="text-2xl flex-shrink-0">𓂀</span>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="font-display text-xs text-gold-400 tracking-widest leading-none">Admin Panel</p>
                <p className="font-body text-[10px] text-white/30 mt-0.5">Egypt Museum</p>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto p-1 text-white/40 hover:text-gold-400 transition-colors"
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {ADMIN_LINKS.map(({ path, icon: Icon, label, exact }) => (
            <NavLink
              key={path}
              to={path}
              end={exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mx-2 rounded-sm text-sm transition-all ${
                  isActive
                    ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                    : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                }`
              }
            >
              <Icon size={18} className="flex-shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-body text-xs tracking-wide whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          ))}
        </nav>

        {/* User info */}
        <div className="p-4 border-t border-gold-500/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-gold-500/20 border border-gold-500/30 flex items-center justify-center text-gold-400 text-xs font-bold flex-shrink-0">
              {user?.name?.[0]?.toUpperCase() || 'A'}
            </div>
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 min-w-0">
                  <p className="text-xs text-white/70 font-body truncate">{user?.name}</p>
                  <p className="text-[10px] text-gold-400/60">Administrator</p>
                </motion.div>
              )}
            </AnimatePresence>
            <button onClick={handleLogout} className="text-red-400/60 hover:text-red-400 transition-colors">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
        <header className="sticky top-0 z-40 h-14 glass-dark border-b border-gold-500/10 flex items-center px-6 gap-4">
          <div className="flex items-center gap-2 text-white/30 text-xs font-body">
            <span>Admin</span>
            <ChevronRight size={12} />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-xs text-white/30">System Online</span>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
