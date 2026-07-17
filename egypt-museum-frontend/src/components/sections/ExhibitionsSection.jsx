import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { announcementService } from '../../services/api';
import SectionTitle from '../ui/SectionTitle';
import { EXHIBITIONS } from '../../constants';
import Badge from '../ui/Badge';

export default function ExhibitionsSection() {
  const { data } = useQuery({
    queryKey: ['announcements', 'home'],
    queryFn: () => announcementService.getAll({ limit: 4, category: 'event' }),
    select: (r) => r.data.announcements,
  });

  const exhibitions = EXHIBITIONS;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Current & Upcoming"
        title="Live Exhibitions"
        subtitle="Immerse yourself in curated journeys through Egypt's most legendary eras and discoveries."
        className="mb-16"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {exhibitions.map((ex, i) => (
          <motion.div
            key={ex.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className={`relative overflow-hidden rounded-sm group cursor-pointer ${ex.featured ? 'lg:col-span-1' : ''}`}
          >
            <div className="relative h-64 overflow-hidden">
              <img src={ex.image} alt={ex.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {ex.featured && (
                <div className="absolute top-4 left-4">
                  <Badge variant="gold">✦ Featured</Badge>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="teal">{ex.era}</Badge>
                  <span className="text-white/40 text-xs flex items-center gap-1">
                    <Calendar size={10} /> {ex.year}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-gold-300 transition-colors">
                  {ex.title}
                </h3>
                <p className="text-white/50 text-sm line-clamp-1">{ex.description}</p>
                <div className="mt-4 flex items-center gap-2 text-gold-400 text-xs font-heading tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                  Enter Exhibition <ArrowRight size={13} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link to="/exhibition" className="btn-outline-gold">
          View All Exhibitions <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
