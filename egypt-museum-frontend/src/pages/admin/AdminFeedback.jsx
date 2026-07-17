import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Check, Flag, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { feedbackService } from '../../services/api';
import Pagination from '../../components/ui/Pagination';
import Badge from '../../components/ui/Badge';

export default function AdminFeedback() {
  const [page, setPage] = useState(1);
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'feedback', page],
    queryFn: () => feedbackService.getAdminAll({ page, limit: 20 }),
    select: (r) => r.data,
  });

  const moderate = useMutation({
    mutationFn: ({ id, data }) => feedbackService.moderate(id, data),
    onSuccess: () => { toast.success('Updated'); qc.invalidateQueries(['admin', 'feedback']); },
    onError: () => toast.error('Failed'),
  });

  const remove = useMutation({
    mutationFn: (id) => feedbackService.delete(id),
    onSuccess: () => { toast.success('Deleted'); qc.invalidateQueries(['admin', 'feedback']); },
    onError: () => toast.error('Failed'),
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl gold-text mb-1">Feedback Management</h1>
        <p className="text-white/35 text-xs">{data?.total || 0} submissions total</p>
      </div>

      <div className="space-y-3">
        {isLoading ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-24 w-full rounded-sm" />)
          : (data?.feedback || []).map((f) => (
          <motion.div key={f._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className={`glass p-5 rounded-sm flex gap-4 ${f.isFlagged ? 'border-red-500/20' : ''}`}>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="font-heading text-sm text-white/80">{f.username}</span>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map((s) => <span key={s} className={`text-xs ${s <= f.rating ? 'text-gold-400' : 'text-white/15'}`}>★</span>)}
                </div>
                {f.isFlagged && <Badge variant="red">Flagged</Badge>}
                {!f.isApproved && <Badge variant="purple">Pending</Badge>}
              </div>
              <p className="text-white/50 text-xs leading-relaxed">{f.message}</p>
              <p className="text-white/20 text-xs mt-2">{new Date(f.createdAt).toLocaleString()}</p>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <button onClick={() => moderate.mutate({ id: f._id, data: { isApproved: !f.isApproved } })}
                className={`p-1.5 rounded-sm transition-colors hover:bg-white/5 ${f.isApproved ? 'text-teal-400' : 'text-white/30'}`}
                title={f.isApproved ? 'Unapprove' : 'Approve'}>
                <Check size={14} />
              </button>
              <button onClick={() => moderate.mutate({ id: f._id, data: { isFlagged: !f.isFlagged } })}
                className={`p-1.5 rounded-sm transition-colors hover:bg-white/5 ${f.isFlagged ? 'text-red-400' : 'text-white/30'}`}
                title={f.isFlagged ? 'Unflag' : 'Flag'}>
                <Flag size={14} />
              </button>
              <button onClick={() => remove.mutate(f._id)} className="p-1.5 rounded-sm transition-colors hover:bg-white/5 text-white/20 hover:text-red-400">
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={setPage} />
    </div>
  );
}
