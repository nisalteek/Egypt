import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Eye, Sparkles } from 'lucide-react';

// Star field component
function StarField() {
  const stars = Array.from({ length: 120 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: s.duration, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// Animated Pyramid
function AnimatedPyramid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
      className="relative w-full flex justify-center"
    >
      <svg viewBox="0 0 400 300" className="w-full max-w-xl" style={{ filter: 'drop-shadow(0 0 40px rgba(212,175,55,0.3))' }}>
        {/* Pyramid main */}
        <motion.polygon
          points="200,20 380,280 20,280"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: 'easeInOut', delay: 0.8 }}
        />
        {/* Inner pyramid lines */}
        {[0.3, 0.5, 0.7].map((t, i) => {
          const y = 20 + t * 260;
          const halfW = t * 180;
          return (
            <motion.line key={i}
              x1={200 - halfW} y1={y} x2={200 + halfW} y2={y}
              stroke="rgba(212,175,55,0.2)" strokeWidth="0.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 + i * 0.2 }}
            />
          );
        })}
        {/* Center lines */}
        <motion.line x1="200" y1="20" x2="200" y2="280"
          stroke="rgba(212,175,55,0.15)" strokeWidth="0.5"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        />
        {/* Eye of Ra glow */}
        <motion.circle cx="200" cy="150" r="12"
          fill="none" stroke="rgba(212,175,55,0.5)" strokeWidth="1"
          animate={{ r: [10, 14, 10], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <text x="200" y="156" textAnchor="middle" fontSize="14" fill="rgba(212,175,55,0.8)">𓂀</text>
        {/* Ground */}
        <motion.rect x="0" y="282" width="400" height="18"
          fill="url(#sandGrad)"
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        />
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#F5D060" />
            <stop offset="100%" stopColor="#B8960C" />
          </linearGradient>
          <linearGradient id="sandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="rgba(212,175,55,0.3)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-gold-400"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.4,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  );
}

export default function HeroSection() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [5, -5]);
  const rotateY = useTransform(springX, [-300, 300], [-5, 5]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    };
    el.addEventListener('mousemove', handleMouseMove);
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #1A237E22 0%, #0A0A0F 60%)' }}
    >
      <StarField />

      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-15"
        style={{ background: 'radial-gradient(ellipse, #D4AF37 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text side */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <div className="h-px w-8 bg-gold-500/50" />
            <span className="font-heading text-xs tracking-[0.3em] text-gold-400/70 uppercase">Year 3000 CE</span>
            <div className="h-px w-8 bg-gold-500/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            <span className="gold-text">Digital</span>
            <br />
            <span className="text-white">Museum</span>
            <br />
            <span className="text-gold-500/60 text-3xl sm:text-4xl lg:text-5xl">of Egypt</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-white/50 font-body text-base sm:text-lg leading-relaxed max-w-lg mb-10"
          >
            Journey through five millennia of wonder. Where ancient wisdom meets the technology of tomorrow — an Egyptian AI Museum born in the year 3000.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 justify-center lg:justify-start"
          >
            <Link to="/exhibition" className="btn-gold group">
              Enter Exhibition
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/artifacts" className="btn-outline-gold group">
              <Eye size={15} />
              View Artifacts
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap items-center gap-8 mt-12 justify-center lg:justify-start"
          >
            {[['50K+', 'Artifacts'], ['5,000', 'Years'], ['3M+', 'Visitors']].map(([val, lbl]) => (
              <div key={lbl} className="text-center lg:text-left">
                <p className="font-display text-2xl gold-text font-bold">{val}</p>
                <p className="font-body text-xs text-white/30 tracking-widest uppercase">{lbl}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Pyramid side */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="hidden lg:block"
        >
          <AnimatedPyramid />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs font-heading tracking-widest">SCROLL</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-gold-500/50 to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: 'top' }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
