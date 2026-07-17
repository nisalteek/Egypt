import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { artifactService } from '../../services/api';
import { MUSEUM_STATS } from '../../constants';

export default function MuseumStats() {
  const { data: artifactData } = useQuery({
    queryKey: ['artifacts', 'count'],
    queryFn: () => artifactService.getAll({ limit: 1 }),
    select: (r) => r.data.total,
  });

  const stats = [
    { label: 'Artifacts', value: artifactData ? `${artifactData.toLocaleString()}+` : '50,000+', icon: '🏺' },
    { label: 'Years of History', value: '5,000+', icon: '⏳' },
    { label: 'Annual Visitors', value: '3M+', icon: '👁' },
    { label: 'Exhibitions', value: '200+', icon: '🏛' },
  ];

  return (
    <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(to right, #0A0A0F, #0D1B3E22, #0A0A0F)' }}>
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(212,175,55,0.1) 40px, rgba(212,175,55,0.1) 41px)' }}
      />
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="text-center"
          >
            <div className="text-3xl mb-3">{stat.icon}</div>
            <motion.p
              className="font-display text-4xl font-bold gold-text mb-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 + 0.3 }}
            >
              {stat.value}
            </motion.p>
            <p className="font-heading text-xs tracking-widest uppercase text-white/30">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
