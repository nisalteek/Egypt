import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #1A237E15, #0A0A0F 70%)' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <motion.p className="text-8xl mb-6" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}>𓂀</motion.p>
        <h1 className="font-display text-6xl font-bold gold-text mb-4">404</h1>
        <h2 className="font-display text-2xl text-white/70 mb-4">Lost in the Sands</h2>
        <p className="text-white/40 text-sm max-w-md mb-8 leading-relaxed">
          This page has been buried beneath the sands of time. Even Anubis could not find it in the Hall of Records.
        </p>
        <Link to="/" className="btn-gold">Return to the Museum</Link>
      </motion.div>
    </div>
  );
}
