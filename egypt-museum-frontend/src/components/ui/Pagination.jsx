import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;
  const getPages = () => {
    const arr = [];
    const delta = 1;
    for (let i = Math.max(1, page - delta); i <= Math.min(pages, page + delta); i++) arr.push(i);
    return arr;
  };
  return (
    <div className="flex items-center gap-2 justify-center mt-8">
      <button onClick={() => onPage(page - 1)} disabled={page === 1}
        className="p-2 rounded-sm glass text-gold-400 disabled:opacity-30 hover:bg-gold-500/10 transition-colors">
        <ChevronLeft size={16} />
      </button>
      {page > 2 && <button onClick={() => onPage(1)} className="w-9 h-9 rounded-sm glass text-white/50 hover:text-gold-400 transition-colors text-sm">1</button>}
      {page > 3 && <span className="text-white/30 text-sm">…</span>}
      {getPages().map((p) => (
        <motion.button key={p} whileTap={{ scale: 0.9 }}
          onClick={() => onPage(p)}
          className={`w-9 h-9 rounded-sm text-sm font-heading transition-all ${p === page ? 'bg-gold-500 text-egypt-dark font-bold' : 'glass text-white/60 hover:text-gold-400'}`}>
          {p}
        </motion.button>
      ))}
      {page < pages - 2 && <span className="text-white/30 text-sm">…</span>}
      {page < pages - 1 && <button onClick={() => onPage(pages)} className="w-9 h-9 rounded-sm glass text-white/50 hover:text-gold-400 transition-colors text-sm">{pages}</button>}
      <button onClick={() => onPage(page + 1)} disabled={page === pages}
        className="p-2 rounded-sm glass text-gold-400 disabled:opacity-30 hover:bg-gold-500/10 transition-colors">
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
