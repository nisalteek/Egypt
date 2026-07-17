export default function StarRating({ rating, size = 'sm' }) {
  const sizeClass = size === 'sm' ? 'text-sm' : 'text-lg';
  return (
    <div className={`flex gap-0.5 ${sizeClass}`}>
      {[1,2,3,4,5].map((s) => (
        <span key={s} className={s <= rating ? 'text-gold-400' : 'text-white/20'}>★</span>
      ))}
    </div>
  );
}
