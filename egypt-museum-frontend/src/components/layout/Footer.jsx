import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Share2, ExternalLink, Rss, Mail } from 'lucide-react';
import GoldDivider from '../ui/GoldDivider';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-egypt-darker border-t border-gold-500/10 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
          style={{ background: 'radial-gradient(ellipse at bottom, #D4AF37 0%, transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">𓂀</span>
              <div>
                <p className="font-display text-xs text-gold-500/60 tracking-widest">Digital Museum</p>
                <p className="font-display text-base font-bold gold-text">of Egypt</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Bridging 5,000 years of civilization with cutting-edge digital technology. Your portal to the ancient world.
            </p>
            <div className="flex gap-3">
              {[Globe, Share2, ExternalLink, Rss].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-sm glass flex items-center justify-center text-white/40 hover:text-gold-400 hover:border-gold-500/40 transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xs tracking-widest uppercase text-gold-400 mb-6">Explore</h4>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/artifacts', 'Artifacts'], ['/timeline', 'Timeline'], ['/exhibition', 'Virtual Exhibition'], ['/about', 'About Egypt']].map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="text-white/40 hover:text-gold-400 text-sm transition-colors font-body flex items-center gap-2">
                    <span className="text-gold-500/30 text-xs">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Museum Info */}
          <div>
            <h4 className="font-heading text-xs tracking-widest uppercase text-gold-400 mb-6">Visit Us</h4>
            <ul className="space-y-3 text-sm text-white/40">
              <li><span className="text-gold-500/50">📍</span> Tahrir Square, Cairo, Egypt</li>
              <li><span className="text-gold-500/50">⏰</span> Mon–Fri: 9:00 AM – 8:00 PM</li>
              <li><span className="text-gold-500/50">⏰</span> Sat–Sun: 9:00 AM – 10:00 PM</li>
              <li><span className="text-gold-500/50">📞</span> +20 2 2579 6948</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading text-xs tracking-widest uppercase text-gold-400 mb-6">Newsletter</h4>
            <p className="text-white/40 text-sm mb-4">Receive updates on new artifacts and exhibitions.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="input-egypt flex-1 text-xs py-2"
              />
              <button className="btn-gold py-2 px-3">
                <Mail size={14} />
              </button>
            </div>
          </div>
        </div>

        <GoldDivider />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
          <p className="text-white/25 text-xs font-body">
            © {year} Digital Museum of Egypt. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
              <a key={item} href="#" className="text-white/25 hover:text-gold-400/60 text-xs transition-colors">{item}</a>
            ))}
          </div>
        </div>

        {/* Hieroglyph row */}
        <p className="text-center text-gold-500/10 text-2xl tracking-[1em] mt-8 font-mono select-none">
          𓂀 𓆣 𓋴 𓏏 𓇋 𓆑 𓂀
        </p>
      </div>
    </footer>
  );
}
