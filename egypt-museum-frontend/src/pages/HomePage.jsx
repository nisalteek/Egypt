import { motion } from 'framer-motion';
import HeroSection from '../components/sections/HeroSection';
import FeaturedArtifacts from '../components/sections/FeaturedArtifacts';
import MuseumStats from '../components/sections/MuseumStats';
import ExhibitionsSection from '../components/sections/ExhibitionsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import GoldDivider from '../components/ui/GoldDivider';

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />

      {/* Hieroglyph decoration */}
      <div className="text-center py-6 text-gold-500/10 text-2xl tracking-[1.5em] font-mono select-none">
        𓂀 𓆣 𓋴 𓏏 𓇋 𓆑
      </div>

      <MuseumStats />
      <GoldDivider className="max-w-3xl mx-auto px-4" />
      <FeaturedArtifacts />
      <GoldDivider className="max-w-3xl mx-auto px-4" />
      <ExhibitionsSection />
      <GoldDivider className="max-w-3xl mx-auto px-4" />
      <TestimonialsSection />

      {/* Newsletter */}
      <section className="py-20 px-4 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-10 rounded-sm border border-gold-500/15"
        >
          <p className="text-3xl mb-4">𓂀</p>
          <h2 className="font-display text-2xl gold-text mb-3">Stay Connected with History</h2>
          <p className="text-white/40 text-sm mb-8">Receive curated stories from the ancient world — delivered to your inbox.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="input-egypt flex-1" />
            <button className="btn-gold whitespace-nowrap">Subscribe</button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
