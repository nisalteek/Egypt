import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, X } from 'lucide-react';
import { EGYPT_TIMELINE } from '../constants';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import GoldDivider from '../components/ui/GoldDivider';

function TimelineEvent({ event, index, onClick }) {
  const isLeft = index % 2 === 0;
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`flex items-start gap-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-12`}
    >
      {/* Content card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        onClick={() => onClick(event)}
        className="flex-1 max-w-md cursor-pointer"
      >
        <div className="glass p-6 rounded-sm hover:border-gold-500/30 transition-all group">
          <Badge variant={event.color === '#2ADFCC' ? 'teal' : 'gold'} className="mb-3">{event.era}</Badge>
          <h3 className="font-display text-lg font-bold text-white group-hover:text-gold-300 transition-colors mb-2">{event.title}</h3>
          <p className="text-white/45 text-xs leading-relaxed">{event.description}</p>
          <p className="mt-3 text-gold-400/60 text-xs font-heading">
            {event.year < 0 ? `${Math.abs(event.year)} BCE` : `${event.year} CE`}
          </p>
        </div>
      </motion.div>

      {/* Center dot */}
      <div className="flex flex-col items-center flex-shrink-0 mt-6">
        <motion.div
          whileHover={{ scale: 1.3 }}
          className="w-4 h-4 rounded-full border-2 cursor-pointer relative"
          style={{ borderColor: event.color, boxShadow: `0 0 12px ${event.color}60` }}
        >
          <div className="absolute inset-1 rounded-full" style={{ background: event.color }} />
        </motion.div>
        <div className="w-px flex-1 bg-gradient-to-b from-gold-500/30 to-transparent mt-2 min-h-[80px]" />
      </div>

      {/* Year label on opposite side */}
      <div className={`flex-1 max-w-md mt-6 ${isLeft ? 'text-left' : 'text-right'} hidden md:block`}>
        <span className="font-display text-3xl font-bold" style={{ color: `${event.color}40` }}>
          {event.year < 0 ? `${Math.abs(event.year)}` : event.year}
        </span>
        <span className="text-xs text-white/20 ml-1">{event.year < 0 ? 'BCE' : 'CE'}</span>
      </div>
    </motion.div>
  );
}

export default function TimelinePage() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <SectionTitle
        eyebrow="Journey Through Time"
        title="Ancient Egypt Timeline"
        subtitle="Navigate 5,000 years of the most extraordinary civilization in human history."
        className="mb-16"
      />

      {/* Date range indicator */}
      <div className="flex items-center gap-4 mb-16 justify-center">
        <div className="text-center">
          <p className="font-display text-2xl gold-text">3100 BCE</p>
          <p className="text-xs text-white/30">Unification</p>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 via-teal-400/30 to-gold-500/50 relative max-w-xs">
          <motion.div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-gold-400 rounded-full"
            animate={{ left: ['0%', '100%', '0%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <div className="text-center">
          <p className="font-display text-2xl gold-text">30 BCE</p>
          <p className="text-xs text-white/30">Roman Rule</p>
        </div>
      </div>

      <GoldDivider className="mb-16" />

      {/* Timeline */}
      <div className="relative">
        {/* Center line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/10 via-gold-500/30 to-transparent hidden md:block" />

        {EGYPT_TIMELINE.map((event, i) => (
          <TimelineEvent key={event.year} event={event} index={i} onClick={setSelectedEvent} />
        ))}
      </div>

      {/* Event modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-dark max-w-lg w-full p-8 rounded-sm border border-gold-500/20 relative"
            >
              <button onClick={() => setSelectedEvent(null)} className="absolute top-4 right-4 text-white/30 hover:text-white/60">
                <X size={18} />
              </button>
              <Badge variant={selectedEvent.color === '#2ADFCC' ? 'teal' : 'gold'} className="mb-4">{selectedEvent.era}</Badge>
              <h2 className="font-display text-2xl gold-text font-bold mb-3">{selectedEvent.title}</h2>
              <p className="text-gold-400/60 text-sm font-heading mb-4">
                {selectedEvent.year < 0 ? `${Math.abs(selectedEvent.year)} BCE` : `${selectedEvent.year} CE`}
              </p>
              <p className="text-white/60 text-sm leading-relaxed">{selectedEvent.description}</p>
              <p className="mt-6 text-white/20 text-xs">Click outside to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
