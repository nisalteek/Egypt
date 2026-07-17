import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, ArrowLeft, ArrowRight, Play } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import Badge from '../components/ui/Badge';
import GoldDivider from '../components/ui/GoldDivider';
import { EXHIBITIONS } from '../constants';

const GALLERIES = [
  {
    id: 1, title: 'Hall of Pharaohs', description: 'Walk among the gods who ruled Egypt for 3,000 years.',
    image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=900&q=80',
    artifacts: 42, era: 'All Periods', color: '#D4AF37',
  },
  {
    id: 2, title: 'Temple of Ra', description: 'Sun-drenched sanctuaries devoted to the divine solar deity.',
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=900&q=80',
    artifacts: 28, era: 'New Kingdom', color: '#2ADFCC',
  },
  {
    id: 3, title: 'Afterlife Chamber', description: "Ancient beliefs about death, resurrection, and eternity.",
    image: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=900&q=80',
    artifacts: 65, era: 'Multiple Periods', color: '#D4AF37',
  },
  {
    id: 4, title: 'Pyramid Complex', description: 'The engineering marvels that defined an age of wonders.',
    image: 'https://images.unsplash.com/photo-1513002749079-1e4aafffafcf?w=900&q=80',
    artifacts: 33, era: 'Old Kingdom', color: '#2ADFCC',
  },
  {
    id: 5, title: 'Cleopatra\'s Court', description: 'The final flowering of pharaonic civilization.',
    image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=900&q=80',
    artifacts: 19, era: 'Ptolemaic', color: '#D4AF37',
  },
  {
    id: 6, title: 'Hieroglyph Gallery', description: 'Decipher the sacred writing of the gods.',
    image: 'https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=900&q=80',
    artifacts: 51, era: 'All Periods', color: '#2ADFCC',
  },
];

function GalleryCard({ gallery, index, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      onClick={() => onSelect(gallery)}
      className="group cursor-pointer relative overflow-hidden rounded-sm"
      style={{ minHeight: index === 0 || index === 3 ? 320 : 240 }}
    >
      <img src={gallery.image} alt={gallery.title}
        className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-110"
        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=900'; }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(circle at center, ${gallery.color}20 0%, transparent 70%)` }} />

      {/* Fullscreen icon */}
      <div className="absolute top-4 right-4 p-2 rounded-sm bg-black/40 text-white/60 group-hover:text-gold-400 opacity-0 group-hover:opacity-100 transition-all">
        <Maximize2 size={15} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <Badge variant={gallery.color === '#2ADFCC' ? 'teal' : 'gold'} className="mb-2">{gallery.era}</Badge>
        <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-gold-200 transition-colors">{gallery.title}</h3>
        <p className="text-white/50 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-2">{gallery.description}</p>
        <p className="text-white/30 text-xs">{gallery.artifacts} artifacts</p>
      </div>
    </motion.div>
  );
}

function GalleryModal({ gallery, onClose, onPrev, onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gold-500/10">
        <div>
          <Badge variant={gallery.color === '#2ADFCC' ? 'teal' : 'gold'} className="mb-1">{gallery.era}</Badge>
          <h2 className="font-display text-2xl gold-text">{gallery.title}</h2>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onPrev} className="p-2 rounded-sm glass text-white/50 hover:text-gold-400 transition-colors"><ArrowLeft size={18} /></button>
          <button onClick={onNext} className="p-2 rounded-sm glass text-white/50 hover:text-gold-400 transition-colors"><ArrowRight size={18} /></button>
          <button onClick={onClose} className="p-2 rounded-sm glass text-white/50 hover:text-red-400 transition-colors"><X size={18} /></button>
        </div>
      </div>

      {/* Main image */}
      <div className="flex-1 relative overflow-hidden m-6 rounded-sm">
        <motion.img
          key={gallery.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          src={gallery.image} alt={gallery.title}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1400'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <p className="text-white/60 max-w-2xl text-sm leading-relaxed">{gallery.description}</p>
          <p className="mt-2 text-white/30 text-xs">{gallery.artifacts} artifacts in this gallery</p>
        </div>

        {/* 360° badge */}
        <div className="absolute top-4 left-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-black/60 border border-gold-500/20 text-gold-400 text-xs font-heading">
            <Play size={11} fill="currentColor" /> 360° Virtual Tour
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExhibitionPage() {
  const [selectedGallery, setSelectedGallery] = useState(null);
  const currentIndex = GALLERIES.findIndex((g) => g.id === selectedGallery?.id);

  const handlePrev = () => {
    const prev = (currentIndex - 1 + GALLERIES.length) % GALLERIES.length;
    setSelectedGallery(GALLERIES[prev]);
  };
  const handleNext = () => {
    const next = (currentIndex + 1) % GALLERIES.length;
    setSelectedGallery(GALLERIES[next]);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Virtual Experience"
        title="Exhibition Galleries"
        subtitle="Step inside Egypt's most legendary spaces — immersive, interactive, eternal."
        className="mb-6"
      />

      {/* Featured exhibitions */}
      <div className="mb-16">
        <p className="text-xs font-heading tracking-widest uppercase text-gold-400/50 mb-6">Featured Exhibitions</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {EXHIBITIONS.map((ex, i) => (
            <motion.div
              key={ex.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden rounded-sm group cursor-pointer h-56"
            >
              <img src={ex.image} alt={ex.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800'; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                {ex.featured && <Badge variant="gold" className="mb-2">✦ Featured</Badge>}
                <h3 className="font-display text-xl font-bold text-white group-hover:text-gold-300 transition-colors">{ex.title}</h3>
                <p className="text-white/40 text-xs mt-1">{ex.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <GoldDivider className="mb-12" />

      {/* All galleries */}
      <p className="text-xs font-heading tracking-widest uppercase text-gold-400/50 mb-6">All Galleries</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {GALLERIES.map((gallery, i) => (
          <GalleryCard key={gallery.id} gallery={gallery} index={i} onSelect={setSelectedGallery} />
        ))}
      </div>

      {/* Gallery modal */}
      <AnimatePresence>
        {selectedGallery && (
          <GalleryModal
            gallery={selectedGallery}
            onClose={() => setSelectedGallery(null)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
