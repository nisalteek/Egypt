import { motion } from 'framer-motion';

export default function SectionTitle({ eyebrow, title, subtitle, center = true, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`${center ? 'text-center' : ''} ${className}`}
    >
      {eyebrow && (
        <p className="font-heading text-xs tracking-[0.3em] uppercase text-gold-500/70 mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gold-text leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-white/50 font-body text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
