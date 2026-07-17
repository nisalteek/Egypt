import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { feedbackService } from '../../services/api';
import SectionTitle from '../ui/SectionTitle';
import StarRating from '../ui/StarRating';
import { TESTIMONIALS } from '../../constants';

export default function TestimonialsSection() {
  const { data } = useQuery({
    queryKey: ['feedback', 'home'],
    queryFn: () => feedbackService.getAll({ limit: 6 }),
    select: (r) => r.data.feedback,
  });

  const testimonials = (data && data.length > 0) ? data : TESTIMONIALS;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Visitor Voices"
        title="What Seekers Say"
        subtitle="Words from those who have journeyed through the sands of digital history."
        className="mb-16"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t._id || i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="glass p-6 rounded-sm border border-gold-500/10 hover:border-gold-500/25 transition-all"
          >
            <p className="text-gold-400/40 text-4xl font-serif leading-none mb-3">"</p>
            <p className="text-white/60 font-body text-sm leading-relaxed mb-5 italic">
              {t.message || t.text}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-gold-500/15 border border-gold-500/20 flex items-center justify-center text-gold-400 text-sm font-bold">
                {(t.username || t.name || 'V')?.[0]?.toUpperCase()}
              </div>
              <div>
                <p className="text-white/80 text-sm font-heading">{t.username || t.name}</p>
                {t.role && <p className="text-white/30 text-xs">{t.role}</p>}
                <StarRating rating={t.rating || 5} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
