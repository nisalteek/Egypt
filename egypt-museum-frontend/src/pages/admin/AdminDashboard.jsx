import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Users, Archive, Megaphone, MessageSquare, TrendingUp, Eye } from 'lucide-react';
import { artifactService, announcementService, feedbackService, authService } from '../../services/api';

function StatCard({ title, value, icon: Icon, color, index }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
      className="glass p-6 rounded-sm border border-gold-500/10 hover:border-gold-500/25 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-sm flex items-center justify-center" style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
          <Icon size={18} style={{ color }} />
        </div>
        <TrendingUp size={14} className="text-teal-400/50" />
      </div>
      <p className="font-display text-3xl font-bold gold-text mb-1">{value ?? '–'}</p>
      <p className="text-white/35 text-xs font-heading tracking-wide">{title}</p>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const { data: artifacts } = useQuery({ queryKey: ['admin','artifacts','count'], queryFn: () => artifactService.getAdminAll({ limit: 1 }), select: (r) => r.data.total });
  const { data: announcements } = useQuery({ queryKey: ['admin','announcements','count'], queryFn: () => announcementService.getAdminAll({ limit: 1 }), select: (r) => r.data.total });
  const { data: feedback } = useQuery({ queryKey: ['admin','feedback','count'], queryFn: () => feedbackService.getAdminAll({ limit: 1 }), select: (r) => r.data.total });
  const { data: users } = useQuery({ queryKey: ['admin','users','count'], queryFn: () => authService.getAllUsers({ limit: 1 }), select: (r) => r.data.total });
  const { data: recentArtifacts } = useQuery({ queryKey: ['admin','artifacts','recent'], queryFn: () => artifactService.getAdminAll({ limit: 5 }), select: (r) => r.data.artifacts });
  const { data: recentFeedback } = useQuery({ queryKey: ['admin','feedback','recent'], queryFn: () => feedbackService.getAdminAll({ limit: 5 }), select: (r) => r.data.feedback });

  const stats = [
    { title: 'Total Users', value: users?.toLocaleString(), icon: Users, color: '#D4AF37' },
    { title: 'Artifacts', value: artifacts?.toLocaleString(), icon: Archive, color: '#2ADFCC' },
    { title: 'Announcements', value: announcements?.toLocaleString(), icon: Megaphone, color: '#D4AF37' },
    { title: 'Feedback Items', value: feedback?.toLocaleString(), icon: MessageSquare, color: '#2ADFCC' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl gold-text mb-1">Dashboard</h1>
        <p className="text-white/35 text-xs">Welcome back, Administrator. Here's an overview of the museum.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s, i) => <StatCard key={s.title} {...s} index={i} />)}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent artifacts */}
        <div className="glass p-6 rounded-sm">
          <h2 className="font-heading text-xs tracking-widest uppercase text-gold-400/60 mb-5">Recent Artifacts</h2>
          <div className="space-y-3">
            {(recentArtifacts || []).map((a) => (
              <div key={a._id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                <div className="w-10 h-10 rounded-sm overflow-hidden flex-shrink-0 bg-white/5">
                  <img src={a.thumbnailUrl || a.mediumUrl} alt={a.title} className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/70 truncate">{a.title}</p>
                  <p className="text-xs text-white/30">{a.era}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-white/25">
                  <Eye size={11} />{a.viewCount}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent feedback */}
        <div className="glass p-6 rounded-sm">
          <h2 className="font-heading text-xs tracking-widest uppercase text-gold-400/60 mb-5">Recent Feedback</h2>
          <div className="space-y-3">
            {(recentFeedback || []).map((f) => (
              <div key={f._id} className="py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-white/70">{f.username}</p>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((s) => <span key={s} className={`text-xs ${s <= f.rating ? 'text-gold-400' : 'text-white/15'}`}>★</span>)}
                  </div>
                </div>
                <p className="text-xs text-white/35 line-clamp-1">{f.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
