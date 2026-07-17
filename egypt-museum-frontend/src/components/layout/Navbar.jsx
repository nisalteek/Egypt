import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, Bookmark, Bot } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useUIStore from '../../store/uiStore';

const NAV_LINKS = [
  { path: '/',           label: 'Home' },
  { path: '/artifacts',  label: 'Artifacts' },
  { path: '/timeline',   label: 'Timeline' },
  { path: '/exhibition', label: 'Exhibition' },
  { path: '/about',      label: 'About Egypt' },
  { path: '/contact',    label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, isAuthenticated, logout, isAdmin } = useAuthStore();
  const { mobileMenuOpen, toggleMobileMenu, closeMobileMenu, toggleAIChat } = useUIStore();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-dark shadow-gold py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" onClick={closeMobileMenu}>
            <motion.span
              className="text-2xl"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >𓂀</motion.span>
            <div className="hidden sm:block">
              <p className="font-display text-xs text-gold-400 tracking-widest">Digital Museum</p>
              <p className="font-display text-sm font-bold gold-text tracking-widest leading-none">of Egypt</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ path, label }) => (
              <NavLink key={path} to={path}
                className={({ isActive }) => `nav-link ${isActive ? 'text-gold-400' : ''}`}
                end={path === '/'}
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* AI Chat */}
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={toggleAIChat}
              className="p-2 rounded-sm glass text-teal-400 hover:text-teal-300 hover:shadow-teal transition-all"
              title="AI Assistant"
            >
              <Bot size={18} />
            </motion.button>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-sm glass hover:border-gold-500/40 transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 text-xs font-bold">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="hidden sm:block text-xs font-heading text-white/70">{user?.name?.split(' ')[0]}</span>
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-48 glass-dark rounded-sm shadow-gold overflow-hidden"
                    >
                      <Link to="/profile" onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-gold-400 hover:bg-gold-500/5 transition-colors">
                        <User size={14} /> Profile
                      </Link>
                      <Link to="/bookmarks" onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-gold-400 hover:bg-gold-500/5 transition-colors">
                        <Bookmark size={14} /> Bookmarks
                      </Link>
                      {isAdmin() && (
                        <Link to="/admin" onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gold-400 hover:bg-gold-500/10 transition-colors border-t border-gold-500/10">
                          <span className="text-xs">⚙️</span> Admin Panel
                        </Link>
                      )}
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/5 transition-colors border-t border-white/5">
                        <LogOut size={14} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="btn-outline-gold py-2 px-4 text-xs">Login</Link>
                <Link to="/register" className="btn-gold py-2 px-4 text-xs">Register</Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button onClick={toggleMobileMenu} className="lg:hidden p-2 text-gold-400 hover:text-gold-300 transition-colors">
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-40 w-72 glass-dark shadow-gold-lg flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-gold-500/10">
              <p className="font-display text-gold-400 text-sm tracking-widest">𓂀 Navigation</p>
              <button onClick={closeMobileMenu}><X size={20} className="text-white/50" /></button>
            </div>
            <nav className="flex-1 px-6 py-8 flex flex-col gap-1">
              {NAV_LINKS.map(({ path, label }) => (
                <NavLink key={path} to={path} onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `block py-3 px-4 font-heading text-xs tracking-widest uppercase transition-all rounded-sm ${
                      isActive ? 'text-gold-400 bg-gold-500/10' : 'text-white/60 hover:text-gold-400 hover:bg-white/5'
                    }`
                  }
                  end={path === '/'}
                >
                  {label}
                </NavLink>
              ))}
            </nav>
            {!isAuthenticated && (
              <div className="p-6 border-t border-gold-500/10 flex flex-col gap-3">
                <Link to="/login" onClick={closeMobileMenu} className="btn-outline-gold text-center">Login</Link>
                <Link to="/register" onClick={closeMobileMenu} className="btn-gold text-center">Register</Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={closeMobileMenu}
          />
        )}
      </AnimatePresence>
    </>
  );
}
