import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Eye, Bookmark, X, SlidersHorizontal, Grid, List } from 'lucide-react';
import { artifactService } from '../services/api';
import useUIStore from '../store/uiStore';
import SectionTitle from '../components/ui/SectionTitle';
import SkeletonCard from '../components/ui/SkeletonCard';
import Badge from '../components/ui/Badge';
import Pagination from '../components/ui/Pagination';
import GoldDivider from '../components/ui/GoldDivider';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'timeline', label: 'Timeline (Old → New)' },
  { value: 'newest', label: 'Recently Added' },
  { value: 'oldest', label: 'First Added' },
];

function ArtifactCard({ artifact, view }) {
  const { bookmarks, likes, toggleBookmark, toggleLike } = useUIStore();
  const isBookmarked = bookmarks.includes(artifact._id);
  const img = artifact.thumbnailUrl || artifact.mediumUrl || 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=600&q=80';

  if (view === 'list') {
    return (
      <motion.div layout className="card-egypt flex gap-4 p-4 group">
        <img src={img} alt={artifact.title} className="w-24 h-24 object-cover rounded-sm flex-shrink-0"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=200'; }} />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-heading text-sm font-semibold text-white/90 group-hover:text-gold-300 transition-colors truncate">{artifact.title}</h3>
            <Badge variant="gold" className="flex-shrink-0">{artifact.era}</Badge>
          </div>
          <p className="text-white/40 text-xs line-clamp-2 mb-2">{artifact.shortDescription || artifact.description}</p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/25">{artifact.yearApprox < 0 ? `${Math.abs(artifact.yearApprox)} BCE` : `${artifact.yearApprox} CE`}</span>
            <span className="text-xs text-white/25 flex items-center gap-1"><Eye size={10} /> {artifact.viewCount}</span>
            <Link to={`/artifacts/${artifact._id}`} className="ml-auto text-xs text-gold-400/70 hover:text-gold-400 transition-colors">View →</Link>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div layout className="card-egypt group">
      <div className="relative h-52 overflow-hidden">
        <img src={img} alt={artifact.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=600&q=80'; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute top-3 right-3">
          <button onClick={() => toggleBookmark(artifact._id)}
            className={`p-2 rounded-sm backdrop-blur-sm transition-all ${isBookmarked ? 'bg-gold-500/30 text-gold-300' : 'bg-black/40 text-white/50 hover:text-gold-400'}`}>
            <Bookmark size={13} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3"><Badge variant="gold">{artifact.era}</Badge></div>
        {artifact.mediumType === 'model3d' && (
          <div className="absolute bottom-3 right-3"><Badge variant="teal">3D</Badge></div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading text-sm font-semibold text-white/90 mb-1 group-hover:text-gold-300 transition-colors line-clamp-1">{artifact.title}</h3>
        <p className="text-white/35 text-xs mb-3 line-clamp-2">{artifact.shortDescription || artifact.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/25">{artifact.yearApprox < 0 ? `${Math.abs(artifact.yearApprox)} BCE` : `${artifact.yearApprox} CE`}</span>
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/25 flex items-center gap-1"><Eye size={11} /> {artifact.viewCount}</span>
            <Link to={`/artifacts/${artifact._id}`} className="text-xs text-gold-400/70 hover:text-gold-400 transition-colors font-heading">View →</Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ArtifactsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [era, setEra] = useState('');
  const [sort, setSort] = useState('timeline');
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { data: erasData } = useQuery({
    queryKey: ['eras'],
    queryFn: () => artifactService.getEras(),
    select: (r) => r.data.eras,
  });

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['artifacts', { page, search, era, sort }],
    queryFn: () => artifactService.getAll({ page, limit: 12, search, era, sort }),
    select: (r) => r.data,
    keepPreviousData: true,
  });

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch(''); setSearchInput(''); setEra(''); setSort('timeline'); setPage(1);
  };

  const hasFilters = search || era;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle
        eyebrow="Museum Collection"
        title="Artifact Archive"
        subtitle="Explore over 50,000 artifacts spanning Egypt's entire recorded history."
        className="mb-12"
      />

      {/* Search & Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search artifacts, eras, descriptions..."
              className="input-egypt pl-10"
            />
          </div>
          <button type="submit" className="btn-gold px-4 py-2">Search</button>
        </form>
        <div className="flex gap-2">
          <button onClick={() => setFiltersOpen(!filtersOpen)}
            className={`btn-outline-gold px-3 py-2 flex items-center gap-2 ${filtersOpen ? 'border-gold-500/60' : ''}`}>
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline text-xs">Filters</span>
          </button>
          <div className="flex rounded-sm overflow-hidden border border-gold-500/20">
            <button onClick={() => setView('grid')}
              className={`p-2.5 transition-colors ${view === 'grid' ? 'bg-gold-500/20 text-gold-400' : 'text-white/30 hover:text-white/60'}`}>
              <Grid size={15} />
            </button>
            <button onClick={() => setView('list')}
              className={`p-2.5 transition-colors ${view === 'list' ? 'bg-gold-500/20 text-gold-400' : 'text-white/30 hover:text-white/60'}`}>
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Filters panel */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6"
          >
            <div className="glass p-5 rounded-sm flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[160px]">
                <label className="text-xs text-gold-400/60 font-heading tracking-widest uppercase mb-2 block">Era</label>
                <select value={era} onChange={(e) => { setEra(e.target.value); setPage(1); }}
                  className="input-egypt py-2 text-xs">
                  <option value="">All Eras</option>
                  {(erasData || []).map((e) => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div className="flex-1 min-w-[160px]">
                <label className="text-xs text-gold-400/60 font-heading tracking-widest uppercase mb-2 block">Sort By</label>
                <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}
                  className="input-egypt py-2 text-xs">
                  {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              {hasFilters && (
                <button onClick={clearFilters} className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors pb-2">
                  <X size={13} /> Clear filters
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results info */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-white/30 text-xs font-body">
          {data ? `${data.total.toLocaleString()} artifacts found` : 'Loading...'}
          {isFetching && !isLoading && <span className="ml-2 text-gold-400/50">updating...</span>}
        </p>
        {hasFilters && (
          <div className="flex items-center gap-2">
            {search && <Badge variant="gold">{search}</Badge>}
            {era && <Badge variant="teal">{era}</Badge>}
          </div>
        )}
      </div>

      {/* Grid / List */}
      <div className={view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex flex-col gap-4'}>
        {isLoading
          ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
          : (data?.artifacts || []).length === 0
            ? (
              <div className="col-span-3 text-center py-24">
                <p className="text-5xl mb-4">𓂀</p>
                <p className="text-white/40 font-heading">No artifacts found for your search.</p>
                <button onClick={clearFilters} className="mt-4 btn-outline-gold text-xs">Clear Filters</button>
              </div>
            )
            : (data?.artifacts || []).map((artifact, i) => (
                <ArtifactCard key={artifact._id} artifact={artifact} view={view} index={i} />
              ))
        }
      </div>

      <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={(p) => { setPage(p); window.scrollTo({ top: 300, behavior: 'smooth' }); }} />
    </div>
  );
}
