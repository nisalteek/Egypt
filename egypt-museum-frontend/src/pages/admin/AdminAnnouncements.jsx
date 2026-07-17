import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { announcementService } from '../../services/api';
import Pagination from '../../components/ui/Pagination';
import Badge from '../../components/ui/Badge';

const PRIORITY_VARIANTS = { low: 'teal', medium: 'blue', high: 'gold', urgent: 'red' };

function AnnouncementForm({ initial, onClose, onSave }) {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues: initial || { isPublished: true, priority: 'medium', category: 'general' } });
  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4">
      <div>
        <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Title *</label>
        <input {...register('title', { required: true })} className="input-egypt text-xs" />
      </div>
      <div>
        <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Body *</label>
        <textarea {...register('body', { required: true })} rows={4} className="input-egypt text-xs resize-none" />
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Priority</label>
          <select {...register('priority')} className="input-egypt text-xs">
            {['low','medium','high','urgent'].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Category</label>
          <select {...register('category')} className="input-egypt text-xs">
            {['event','news','ticketing','maintenance','general'].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Date</label>
          <input {...register('date')} type="date" className="input-egypt text-xs" />
        </div>
      </div>
      <div>
        <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Image URL</label>
        <input {...register('imageUrl')} className="input-egypt text-xs" />
      </div>
      <div className="flex items-center gap-2">
        <input {...register('isPublished')} type="checkbox" id="pub2" className="accent-gold-400" />
        <label htmlFor="pub2" className="text-xs text-white/60">Published</label>
      </div>
      <div className="flex gap-3">
        <button type="submit" disabled={isSubmitting} className="btn-gold text-xs py-2">{isSubmitting ? 'Saving…' : <><Check size={13} /> Save</>}</button>
        <button type="button" onClick={onClose} className="btn-outline-gold text-xs py-2"><X size={13} /> Cancel</button>
      </div>
    </form>
  );
}

export default function AdminAnnouncements() {
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'announcements', page],
    queryFn: () => announcementService.getAdminAll({ page, limit: 15 }),
    select: (r) => r.data,
  });

  const create = useMutation({ mutationFn: announcementService.create, onSuccess: () => { toast.success('Created!'); qc.invalidateQueries(['admin','announcements']); setModal(null); }, onError: () => toast.error('Failed') });
  const update = useMutation({ mutationFn: ({ id, data }) => announcementService.update(id, data), onSuccess: () => { toast.success('Updated!'); qc.invalidateQueries(['admin','announcements']); setModal(null); }, onError: () => toast.error('Failed') });
  const remove = useMutation({ mutationFn: announcementService.delete, onSuccess: () => { toast.success('Deleted'); qc.invalidateQueries(['admin','announcements']); setDeleteId(null); }, onError: () => toast.error('Failed') });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="font-display text-2xl gold-text mb-1">Announcements</h1><p className="text-white/35 text-xs">{data?.total || 0} total</p></div>
        <button onClick={() => setModal('create')} className="btn-gold text-xs py-2"><Plus size={14} /> New Announcement</button>
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="glass-dark w-full max-w-xl p-8 rounded-sm my-8">
              <h2 className="font-display text-lg gold-text mb-6">{modal === 'create' ? 'New Announcement' : 'Edit Announcement'}</h2>
              <AnnouncementForm initial={modal !== 'create' ? modal : undefined} onClose={() => setModal(null)} onSave={(d) => modal === 'create' ? create.mutate(d) : update.mutate({ id: modal._id, data: d })} />
            </motion.div>
          </motion.div>
        )}
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="glass-dark p-8 rounded-sm text-center max-w-sm w-full">
              <p className="text-3xl mb-4">⚠️</p>
              <h3 className="font-heading text-lg text-white/80 mb-4">Delete Announcement?</h3>
              <div className="flex gap-3 justify-center">
                <button onClick={() => remove.mutate(deleteId)} className="btn-gold text-xs py-2">Delete</button>
                <button onClick={() => setDeleteId(null)} className="btn-outline-gold text-xs py-2">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {isLoading ? Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-20 w-full rounded-sm" />)
          : (data?.announcements || []).map((a) => (
          <motion.div key={a._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass p-5 rounded-sm flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <h3 className="font-heading text-sm text-white/80">{a.title}</h3>
                <Badge variant={PRIORITY_VARIANTS[a.priority] || 'gold'}>{a.priority}</Badge>
                <Badge variant="teal">{a.category}</Badge>
                {!a.isPublished && <Badge variant="red">Draft</Badge>}
              </div>
              <p className="text-white/35 text-xs line-clamp-1">{a.body}</p>
              <p className="text-white/20 text-xs mt-1">{new Date(a.date).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => setModal(a)} className="p-1.5 hover:bg-white/5 rounded-sm transition-colors"><Pencil size={13} className="text-gold-400/60" /></button>
              <button onClick={() => setDeleteId(a._id)} className="p-1.5 hover:bg-white/5 rounded-sm transition-colors"><Trash2 size={13} className="text-red-400/60" /></button>
            </div>
          </motion.div>
        ))}
      </div>
      <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={setPage} />
    </div>
  );
}
