import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Bookmark, Eye, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import useUIStore from '../store/uiStore';
import { authService } from '../services/api';
import SectionTitle from '../components/ui/SectionTitle';

const profileSchema = z.object({ name: z.string().min(2), bio: z.string().max(300).optional(), avatar: z.string().url().optional().or(z.literal('')) });
const pwdSchema = z.object({
  currentPassword: z.string().min(1, 'Required'),
  newPassword: z.string().min(8, 'Min 8 characters'),
  confirmNewPassword: z.string(),
}).refine((d) => d.newPassword === d.confirmNewPassword, { message: 'Passwords do not match', path: ['confirmNewPassword'] });

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const { bookmarks, likes } = useUIStore();
  const [tab, setTab] = useState('profile');

  const { register: rProfile, handleSubmit: hsProfile, formState: { errors: eProfile, isSubmitting: iProfile } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || '', bio: user?.bio || '', avatar: user?.avatar || '' },
  });
  const { register: rPwd, handleSubmit: hsPwd, reset: resetPwd, formState: { errors: ePwd, isSubmitting: iPwd } } = useForm({ resolver: zodResolver(pwdSchema) });

  const onProfileSubmit = async (data) => {
    try {
      const { data: res } = await authService.updateProfile(data);
      setUser(res.user);
      toast.success('Profile updated!');
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
  };

  const onPwdSubmit = async (data) => {
    try {
      await authService.changePassword(data);
      toast.success('Password changed!');
      resetPwd();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const TABS = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'bookmarks', label: `Bookmarks (${bookmarks.length})`, icon: Bookmark },
    { id: 'security', label: 'Security', icon: Lock },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <SectionTitle eyebrow="Your Account" title="Profile" className="mb-12" />

      {/* Tabs */}
      <div className="flex gap-1 mb-8 glass p-1 rounded-sm w-fit">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-heading tracking-wide transition-all ${tab === id ? 'bg-gold-500/20 text-gold-400' : 'text-white/40 hover:text-white/60'}`}>
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 rounded-sm">
          <form onSubmit={hsProfile(onProfileSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">Display Name</label>
              <input {...rProfile('name')} className="input-egypt" />
              {eProfile.name && <p className="text-red-400 text-xs mt-1">{eProfile.name.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">Bio</label>
              <textarea {...rProfile('bio')} rows={3} className="input-egypt resize-none" placeholder="Tell us about yourself..." />
            </div>
            <div>
              <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">Avatar URL</label>
              <input {...rProfile('avatar')} className="input-egypt" placeholder="https://..." />
            </div>
            <button type="submit" disabled={iProfile} className="btn-gold">
              {iProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </motion.div>
      )}

      {tab === 'bookmarks' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 rounded-sm text-center">
          <p className="text-5xl mb-4">𓂀</p>
          {bookmarks.length === 0
            ? <p className="text-white/40 text-sm">No bookmarks yet. Explore our artifacts collection!</p>
            : <p className="text-white/60 text-sm">{bookmarks.length} artifact{bookmarks.length > 1 ? 's' : ''} bookmarked.</p>
          }
        </motion.div>
      )}

      {tab === 'security' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 rounded-sm">
          <h3 className="font-heading text-sm tracking-widest uppercase text-gold-400/60 mb-6">Change Password</h3>
          <form onSubmit={hsPwd(onPwdSubmit)} className="space-y-5">
            {[
              ['currentPassword', 'Current Password'],
              ['newPassword', 'New Password'],
              ['confirmNewPassword', 'Confirm New Password'],
            ].map(([field, label]) => (
              <div key={field}>
                <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">{label}</label>
                <input {...rPwd(field)} type="password" className="input-egypt" placeholder="••••••••" />
                {ePwd[field] && <p className="text-red-400 text-xs mt-1">{ePwd[field].message}</p>}
              </div>
            ))}
            <button type="submit" disabled={iPwd} className="btn-gold">
              {iPwd ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </motion.div>
      )}
    </div>
  );
}
