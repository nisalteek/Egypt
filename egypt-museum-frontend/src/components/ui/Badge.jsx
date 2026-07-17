const variants = {
  gold:    'bg-gold-500/20 text-gold-400 border border-gold-500/30',
  teal:    'bg-teal-500/20 text-teal-400 border border-teal-500/30',
  blue:    'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  red:     'bg-red-500/20  text-red-400  border border-red-500/30',
  green:   'bg-green-500/20 text-green-400 border border-green-500/30',
  purple:  'bg-purple-500/20 text-purple-400 border border-purple-500/30',
};

export default function Badge({ children, variant = 'gold', className = '' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-heading tracking-wider uppercase ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
