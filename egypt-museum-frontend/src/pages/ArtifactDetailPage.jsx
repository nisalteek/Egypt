import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, Bookmark, Share2, Calendar, MapPin, Tag } from 'lucide-react';
import { artifactService } from '../services/api';
import useUIStore from '../store/uiStore';
import Badge from '../components/ui/Badge';
import LoadingScreen from '../components/ui/LoadingScreen';

export default function ArtifactDetailPage() {
  const { id } = useParams();
  const { bookmarks, toggleBookmark } = useUIStore();
  const isBookmarked = bookmarks.includes(id);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['artifact', id],
    queryFn: () => artifactService.getById(id),
    select: (r) => r.data.artifact,
  });

  if (isLoading) return <LoadingScreen />;
  if (isError || !data) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <p className="text-5xl mb-4">𓂀</p>
      <h2 className="font-display text-2xl gold-text mb-3">Artifact Not Found</h2>
      <p className="text-white/40 mb-6 text-sm">This relic may have been lost to the sands of time.</p>
      <Link to="/artifacts" className="btn-outline-gold text-xs">← Return to Collection</Link>
    </div>
  );

  const artifact = data;
  const img = artifact.thumbnailUrl || artifact.mediumUrl || 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&q=80';

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <div className="relative h-[60vh] overflow-hidden">
        <img src={img} alt={artifact.title}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&q=80'; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-egypt-dark via-black/40 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 sm:px-6 pb-12">
          <Link to="/artifacts"
            className="inline-flex items-center gap-2 text-white/50 hover:text-gold-400 text-xs font-heading tracking-wide mb-6 transition-colors">
            <ArrowLeft size={14} /> Back to Collection
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="gold">{artifact.era}</Badge>
            {artifact.mediumType === 'model3d' && <Badge variant="teal">3D Model</Badge>}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl font-bold text-white mb-3"
          >
            {artifact.title}
          </motion.h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass p-6 rounded-sm">
              <h2 className="font-heading text-sm tracking-widest uppercase text-gold-400/70 mb-4">About this Artifact</h2>
              <p className="text-white/60 font-body text-sm leading-relaxed">{artifact.description}</p>
            </div>

            {artifact.tags?.length > 0 && (
              <div className="glass p-6 rounded-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Tag size={14} className="text-gold-400/60" />
                  <h2 className="font-heading text-xs tracking-widest uppercase text-gold-400/60">Tags</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {artifact.tags.map((tag) => (
                    <Link key={tag} to={`/artifacts?tag=${tag}`} className="px-3 py-1 rounded-sm text-xs border border-gold-500/20 text-white/40 hover:text-gold-400 hover:border-gold-500/40 transition-colors">
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Actions */}
            <div className="glass p-5 rounded-sm">
              <div className="flex gap-3">
                <button onClick={() => toggleBookmark(id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-sm border text-xs font-heading tracking-wide transition-all ${
                    isBookmarked ? 'bg-gold-500/20 border-gold-500/40 text-gold-300' : 'border-white/10 text-white/50 hover:border-gold-500/30 hover:text-gold-400'
                  }`}>
                  <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
                  {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
                <button
                  onClick={() => navigator.share?.({ title: artifact.title, url: window.location.href })}
                  className="p-2.5 rounded-sm border border-white/10 text-white/40 hover:text-gold-400 hover:border-gold-500/30 transition-all">
                  <Share2 size={14} />
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="glass p-5 rounded-sm space-y-4">
              <h3 className="font-heading text-xs tracking-widest uppercase text-gold-400/60">Details</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar size={14} className="text-gold-400/40 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-white/30 mb-0.5">Approximate Date</p>
                    <p className="text-sm text-white/70">{artifact.yearApprox < 0 ? `${Math.abs(artifact.yearApprox)} BCE` : `${artifact.yearApprox} CE`}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="text-gold-400/40 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-white/30 mb-0.5">Museum</p>
                    <p className="text-sm text-white/70">{artifact.museum || 'Egypt Digital Museum'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Eye size={14} className="text-gold-400/40 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-white/30 mb-0.5">Views</p>
                    <p className="text-sm text-white/70">{artifact.viewCount?.toLocaleString() || 0}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
