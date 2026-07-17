export default function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
      <span className="text-gold-500/60 text-xs tracking-widest">𓂀</span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
    </div>
  );
}
