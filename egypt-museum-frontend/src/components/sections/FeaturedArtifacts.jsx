import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Bookmark, ArrowRight } from 'lucide-react';
import { artifactService } from '../../services/api';
import useUIStore from '../../store/uiStore';
import SectionTitle from '../ui/SectionTitle';
import SkeletonCard from '../ui/SkeletonCard';
import Badge from '../ui/Badge';

function ArtifactCard({ artifact, index }) {
  const { bookmarks, likes, toggleBookmark, toggleLike } = useUIStore();
  const isBookmarked = bookmarks.includes(artifact._id);
  const isLiked = likes.includes(artifact._id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="card-egypt group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={artifact.thumbnailUrl || artifact.mediumUrl || `https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=600&q=80`}
          alt={artifact.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=600&q=80'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute top-3 right-3 flex gap-2">
          <button onClick={() => toggleBookmark(artifact._id)}
            className={`p-2 rounded-sm backdrop-blur-sm transition-all ${isBookmarked ? 'bg-gold-500/30 text-gold-300' : 'bg-black/40 text-white/60 hover:text-gold-400'}`}>
            <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <Badge variant="gold">{artifact.era}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading text-base font-semibold text-white/90 mb-1 group-hover:text-gold-300 transition-colors line-clamp-1">
          {artifact.title}
        </h3>
        <p className="text-white/40 text-xs font-body mb-3 line-clamp-2">
          {artifact.shortDescription || artifact.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/25 font-heading">
            {artifact.yearApprox < 0 ? `${Math.abs(artifact.yearApprox)} BCE` : `${artifact.yearApprox} CE`}
          </span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-white/30">
              <Eye size={12} /> {artifact.viewCount || 0}
            </span>
            <Link to={`/artifacts/${artifact._id}`}
              className="text-xs text-gold-400/70 hover:text-gold-400 font-heading tracking-wide transition-colors flex items-center gap-1">
              View <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedArtifacts() {
  const { data, isLoading } = useQuery({
    queryKey: ['artifacts', 'featured'],
    queryFn: () => artifactService.getAll({ limit: 6, sort: 'popular' }),
    select: (r) => r.data.artifacts,
  });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Collection Highlights"
        title="Featured Artifacts"
        subtitle="Handpicked treasures from across Egypt's 5,000-year history — each telling a story of gods, pharaohs, and civilizations."
        className="mb-16"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : (data || []).map((artifact, i) => (
              <ArtifactCard key={artifact._id} artifact={artifact} index={i} />
            ))
        }
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <Link to="/artifacts" className="btn-outline-gold">
          Explore All Artifacts <ArrowRight size={15} />
        </Link>
      </motion.div>
    </section>
  );
}
