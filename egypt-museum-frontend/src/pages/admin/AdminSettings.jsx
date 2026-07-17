import { motion } from 'framer-motion';
import { Settings, Info } from 'lucide-react';

export default function AdminSettings() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl gold-text mb-1">Settings</h1>
        <p className="text-white/35 text-xs">Museum configuration and appearance</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-sm">
          <div className="flex items-center gap-3 mb-5">
            <Info size={16} className="text-gold-400" />
            <h2 className="font-heading text-sm tracking-widest uppercase text-gold-400/70">Museum Info</h2>
          </div>
          <div className="space-y-4">
            {[['Museum Name', 'Digital Museum of Egypt'], ['Location', 'Cairo, Egypt'], ['Founded', '1902 (Digital: 2024'], ['Contact', 'info@egyptmuseum.eg']].map(([l, v]) => (
              <div key={l}>
                <label className="block text-xs text-white/30 mb-1">{l}</label>
                <input defaultValue={v} className="input-egypt text-xs" />
              </div>
            ))}
            <button className="btn-gold text-xs py-2">Save Info</button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-sm">
          <div className="flex items-center gap-3 mb-5">
            <Settings size={16} className="text-teal-400" />
            <h2 className="font-heading text-sm tracking-widest uppercase text-gold-400/70">Social Media</h2>
          </div>
          <div className="space-y-4">
            {[['Twitter / X', '@EgyptMuseum'], ['Instagram', '@egyptmuseum'], ['Facebook', 'EgyptMuseumOfficial'], ['YouTube', 'EgyptMuseumYT']].map(([l, v]) => (
              <div key={l}>
                <label className="block text-xs text-white/30 mb-1">{l}</label>
                <input defaultValue={v} className="input-egypt text-xs" />
              </div>
            ))}
            <button className="btn-gold text-xs py-2">Save Social</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
