import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';
import GoldDivider from '../components/ui/GoldDivider';
import Badge from '../components/ui/Badge';

const PHARAOHS = [
  { name: 'Ramesses II', years: '1279–1213 BCE', era: 'New Kingdom', desc: 'The Great Pharaoh who built Abu Simbel and negotiated history\'s first known peace treaty.', icon: '𓂀' },
  { name: 'Tutankhamun', years: '1332–1323 BCE', era: 'New Kingdom', desc: 'The boy king whose intact tomb revealed the breathtaking wealth of New Kingdom Egypt.', icon: '𓁹' },
  { name: 'Cleopatra VII', years: '51–30 BCE', era: 'Ptolemaic', desc: 'Multilingual ruler, diplomat, and the last active pharaoh of ancient Egypt.', icon: '𓆃' },
  { name: 'Hatshepsut', years: '1479–1458 BCE', era: 'New Kingdom', desc: 'One of Egypt\'s most successful pharaohs — a woman who ruled as king for two decades.', icon: '𓅱' },
  { name: 'Thutmose III', years: '1458–1425 BCE', era: 'New Kingdom', desc: 'The "Napoleon of Egypt" who conducted 17 military campaigns and created an empire.', icon: '𓂋' },
  { name: 'Akhenaten', years: '1353–1336 BCE', era: 'New Kingdom', desc: 'The revolutionary pharaoh who introduced monotheism, worshipping Aten, the sun disk.', icon: '𓇳' },
];

const CIVILIZATIONS = [
  { name: 'Predynastic', period: '6000–3100 BCE', desc: 'Hunter-gatherers along the Nile evolve into the world\'s first organized state.', color: '#D4AF37' },
  { name: 'Old Kingdom', period: '2686–2181 BCE', desc: 'The Pyramid Age — when Egypt\'s greatest architectural achievements were built.', color: '#2ADFCC' },
  { name: 'Middle Kingdom', period: '2055–1650 BCE', desc: 'A golden age of art, literature, and expanded trade across the ancient world.', color: '#D4AF37' },
  { name: 'New Kingdom', period: '1550–1070 BCE', desc: 'Empire at its peak — military power, artistic refinement, and legendary pharaohs.', color: '#2ADFCC' },
  { name: 'Late Period', period: '664–332 BCE', desc: 'Final flourishing under native rule before Macedonian conquest.', color: '#D4AF37' },
  { name: 'Ptolemaic', period: '332–30 BCE', desc: 'Greek rulers adopt Egyptian culture — culminating in the reign of Cleopatra VII.', color: '#2ADFCC' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <div className="relative py-20 overflow-hidden" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1A237E22, transparent 70%)' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-5xl mb-6 animate-float">𓂀</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="font-display text-5xl md:text-6xl font-bold gold-text mb-6">About Egypt</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto">
            Discover the civilization that captivated the world for 5,000 years — a land of gods, pharaohs, and eternal monuments along the banks of the sacred Nile.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Intro */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-sm border border-gold-500/10 mb-20 max-w-4xl mx-auto text-center">
          <p className="text-white/60 text-base md:text-lg leading-relaxed">
            Ancient Egypt was one of the longest-lasting civilizations in human history, flourishing from around 3100 BCE until 30 BCE — nearly 3,000 years of continuous culture, art, religion, and innovation. Built along the fertile banks of the Nile River, Egypt's people mastered agriculture, mathematics, medicine, architecture, and theology in ways that continue to astonish the modern world.
          </p>
        </motion.div>

        <GoldDivider className="mb-20" />

        {/* Civilizations */}
        <SectionTitle eyebrow="Historical Periods" title="The Great Eras" subtitle="Egypt's history is divided into remarkable periods, each with its own character, achievements, and legacy." className="mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {CIVILIZATIONS.map((civ, i) => (
            <motion.div key={civ.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-sm hover:border-gold-500/30 transition-all group">
              <div className="w-2 h-8 rounded-sm mb-4" style={{ background: civ.color }} />
              <h3 className="font-display text-lg font-bold text-white group-hover:text-gold-300 transition-colors mb-1">{civ.name}</h3>
              <p className="text-xs font-heading tracking-wide text-white/30 mb-3">{civ.period}</p>
              <p className="text-white/50 text-sm leading-relaxed">{civ.desc}</p>
            </motion.div>
          ))}
        </div>

        <GoldDivider className="mb-20" />

        {/* Pharaohs */}
        <SectionTitle eyebrow="Legendary Rulers" title="The Pharaohs" subtitle="The god-kings of Egypt — wielders of divine power, builders of civilizations, patrons of the arts." className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {PHARAOHS.map((pharaoh, i) => (
            <motion.div key={pharaoh.name} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-sm flex gap-5 hover:border-gold-500/25 transition-all group">
              <div className="w-14 h-14 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-3xl flex-shrink-0 group-hover:border-gold-500/40 transition-colors">
                {pharaoh.icon}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className="font-heading text-base font-semibold text-white group-hover:text-gold-300 transition-colors">{pharaoh.name}</h3>
                  <Badge variant="gold">{pharaoh.era}</Badge>
                </div>
                <p className="text-xs text-white/30 font-heading mb-2">{pharaoh.years}</p>
                <p className="text-white/50 text-xs leading-relaxed">{pharaoh.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <GoldDivider className="mb-20" />

        {/* Quick facts */}
        <SectionTitle eyebrow="Fast Facts" title="Egypt by the Numbers" className="mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            ['3,000+', 'Years of Pharaonic Rule'],
            ['130+', 'Known Pyramids'],
            ['5,000', 'Hieroglyph Characters'],
            ['2.3M', 'Blocks in Great Pyramid'],
          ].map(([val, lbl]) => (
            <motion.div key={lbl} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} className="glass p-6 text-center rounded-sm">
              <p className="font-display text-3xl gold-text font-bold mb-2">{val}</p>
              <p className="text-white/30 text-xs font-heading tracking-wide">{lbl}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
