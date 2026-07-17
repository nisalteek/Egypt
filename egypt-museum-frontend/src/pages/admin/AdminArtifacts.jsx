import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Eye, X, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { artifactService } from '../../services/api';
import Pagination from '../../components/ui/Pagination';
import Badge from '../../components/ui/Badge';

function ArtifactForm({ initial, onClose, onSave }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ defaultValues: initial || {} });
  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Title *</label>
          <input {...register('title', { required: 'Required' })} className="input-egypt text-xs" placeholder="Artifact name" />
          {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Era *</label>
          <input {...register('era', { required: 'Required' })} className="input-egypt text-xs" placeholder="e.g. New Kingdom" />
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Year (neg = BCE) *</label>
          <input {...register('yearApprox', { required: true, valueAsNumber: true })} type="number" className="input-egypt text-xs" placeholder="-1279" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Media URL *</label>
          <input {...register('mediumUrl', { required: 'Required' })} className="input-egypt text-xs" placeholder="https://..." />
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Thumbnail URL</label>
          <input {...register('thumbnailUrl')} className="input-egypt text-xs" placeholder="https://..." />
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Media Type</label>
          <select {...register('mediumType')} className="input-egypt text-xs">
            <option value="image">Image</option>
            <option value="model3d">3D Model</option>
            <option value="video">Video</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Short Description</label>
          <input {...register('shortDescription')} className="input-egypt text-xs" maxLength={250} />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Description *</label>
          <textarea {...register('description', { required: 'Required' })} rows={4} className="input-egypt text-xs resize-none" />
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Tags (comma-sep)</label>
          <input {...register('tags')} className="input-egypt text-xs" placeholder="scarab, jewelry, gold" />
        </div>
        <div>
          <label className="block text-xs font-heading tracking-wider uppercase text-gold-400/60 mb-1">Museum</label>
          <input {...register('museum')} className="input-egypt text-xs" defaultValue="Egypt Digital Museum" />
        </div>
        <div className="sm:col-span-2 flex items-center gap-2">
          <input {...register('isPublished')} type="checkbox" id="pub" className="accent-gold-400" defaultChecked />
          <label htmlFor="pub" className="text-xs text-white/60">Published (visible to public)</label>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={isSubmitting} className="btn-gold text-xs py-2">{isSubmitting ? 'Saving…' : <><Check size={13} /> Save Artifact</>}</button>
        <button type="button" onClick={onClose} className="btn-outline-gold text-xs py-2"><X size={13} /> Cancel</button>
      </div>
    </form>
  );
}

export default function AdminArtifacts() {
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // null | 'create' | artifact
  const [deleteId, setDeleteId] = useState(null);
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'artifacts', page],
    queryFn: () => artifactService.getAdminAll({ page, limit: 15 }),
    select: (r) => r.data,
  });

  const create = useMutation({
    mutationFn: (data) => {
      if (data.tags && typeof data.tags === 'string') data.tags = data.tags.split(',').map((t) => t.trim()).filter(Boolean);
      return artifactService.create(data);
    },
    onSuccess: () => { toast.success('Artifact created!'); qc.invalidateQueries(['admin', 'artifacts']); setModal(null); },
    onError: (e) => toast.error(e.response?.data?.message || 'Create failed'),
  });

  const update = useMutation({
    mutationFn: ({ id, data }) => {
      if (data.tags && typeof data.tags === 'string') data.tags = data.tags.split(',').map((t) => t.trim()).filter(Boolean);
      return artifactService.update(id, data);
    },
    onSuccess: () => { toast.success('Artifact updated!'); qc.invalidateQueries(['admin', 'artifacts']); setModal(null); },
    onError: (e) => toast.error(e.response?.data?.message || 'Update failed'),
  });

  const remove = useMutation({
    mutationFn: (id) => artifactService.delete(id),
    onSuccess: () => { toast.success('Artifact deleted'); qc.invalidateQueries(['admin', 'artifacts']); setDeleteId(null); },
    onError: () => toast.error('Delete failed'),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl gold-text mb-1">Manage Artifacts</h1>
          <p className="text-white/35 text-xs">{data?.total || 0} artifacts total</p>
        </div>
        <button onClick={() => setModal('create')} className="btn-gold text-xs py-2">
          <Plus size={14} /> Add Artifact
        </button>
      </div>

      {/* Create/Edit modal */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="glass-dark w-full max-w-2xl p-8 rounded-sm my-8">
              <h2 className="font-display text-lg gold-text mb-6">{modal === 'create' ? 'Create New Artifact' : 'Edit Artifact'}</h2>
              <ArtifactForm
                initial={modal !== 'create' ? { ...modal, tags: modal.tags?.join(', ') } : undefined}
                onClose={() => setModal(null)}
                onSave={(data) => modal === 'create' ? create.mutate(data) : update.mutate({ id: modal._id, data })}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="glass-dark p-8 rounded-sm max-w-sm w-full text-center">
              <p className="text-3xl mb-4">⚠️</p>
              <h3 className="font-heading text-lg text-white/80 mb-2">Delete Artifact?</h3>
              <p className="text-white/40 text-sm mb-6">This action cannot be undone.</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => remove.mutate(deleteId)} className="btn-gold text-xs py-2">Yes, Delete</button>
                <button onClick={() => setDeleteId(null)} className="btn-outline-gold text-xs py-2">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="glass rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gold-500/10">
                {['Image', 'Title', 'Era', 'Year', 'Status', 'Views', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-heading tracking-widest uppercase text-gold-400/50">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading ? Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="border-b border-white/5">
                  {Array.from({ length: 7 }).map((_, j) => <td key={j} className="px-4 py-3"><div className="skeleton h-4 w-16" /></td>)}
                </tr>
              )) : (data?.artifacts || []).map((a) => (
                <motion.tr key={a._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="border-b border-white/5 hover:bg-white/2 transition-colors">
                  <td className="px-4 py-3">
                    <div className="w-10 h-10 rounded-sm overflow-hidden bg-white/5">
                      <img src={a.thumbnailUrl || a.mediumUrl} alt={a.title} className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; }} />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-white/70 max-w-[160px] truncate">{a.title}</td>
                  <td className="px-4 py-3"><Badge variant="gold">{a.era}</Badge></td>
                  <td className="px-4 py-3 text-white/40">{a.yearApprox < 0 ? `${Math.abs(a.yearApprox)} BCE` : `${a.yearApprox} CE`}</td>
                  <td className="px-4 py-3"><Badge variant={a.isPublished ? 'green' : 'red'}>{a.isPublished ? 'Published' : 'Draft'}</Badge></td>
                  <td className="px-4 py-3 text-white/30 flex items-center gap-1"><Eye size={11} />{a.viewCount}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setModal(a)} className="p-1.5 hover:bg-white/5 rounded-sm transition-colors"><Pencil size={13} className="text-gold-400/60" /></button>
                      <button onClick={() => setDeleteId(a._id)} className="p-1.5 hover:bg-white/5 rounded-sm transition-colors"><Trash2 size={13} className="text-red-400/60" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={setPage} />
    </div>
  );
}
