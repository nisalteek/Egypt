import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Shield, ShieldOff, Search, UserCheck, UserX } from 'lucide-react';
import toast from 'react-hot-toast';
import { authService } from '../../services/api';
import Pagination from '../../components/ui/Pagination';
import Badge from '../../components/ui/Badge';

export default function AdminUsers() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'users', page, roleFilter],
    queryFn: () => authService.getAllUsers({ page, limit: 20, role: roleFilter || undefined }),
    select: (r) => r.data,
  });

  const moderate = useMutation({
    mutationFn: ({ id, data }) => authService.moderateUser(id, data),
    onSuccess: () => { toast.success('User updated'); qc.invalidateQueries(['admin', 'users']); },
    onError: () => toast.error('Failed to update user'),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl gold-text mb-1">Manage Users</h1>
          <p className="text-white/35 text-xs">{data?.total || 0} total users</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..."
            className="input-egypt pl-9 text-xs py-2" />
        </div>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="input-egypt text-xs py-2 w-36">
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
      </div>

      {/* Table */}
      <div className="glass rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gold-500/10">
                {['User', 'Email', 'Role', 'Status', 'Joined', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-heading tracking-widest uppercase text-gold-400/50">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-b border-white/5">
                      {Array.from({ length: 6 }).map((_, j) => (
                        <td key={j} className="px-4 py-3"><div className="skeleton h-4 w-20" /></td>
                      ))}
                    </tr>
                  ))
                : (data?.users || []).map((user) => (
                    <motion.tr key={user._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="border-b border-white/5 hover:bg-white/2 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-sm bg-gold-500/15 border border-gold-500/20 flex items-center justify-center text-gold-400 text-xs font-bold">
                            {user.name?.[0]?.toUpperCase()}
                          </div>
                          <span className="text-white/70">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-white/40">{user.email}</td>
                      <td className="px-4 py-3"><Badge variant={user.role === 'admin' ? 'gold' : 'teal'}>{user.role}</Badge></td>
                      <td className="px-4 py-3">
                        <Badge variant={user.isActive ? 'green' : 'red'}>{user.isActive ? 'Active' : 'Suspended'}</Badge>
                      </td>
                      <td className="px-4 py-3 text-white/30">{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => moderate.mutate({ id: user._id, data: { isActive: !user.isActive } })}
                            className="p-1.5 rounded-sm hover:bg-white/5 transition-colors"
                            title={user.isActive ? 'Suspend' : 'Activate'}>
                            {user.isActive ? <UserX size={13} className="text-red-400" /> : <UserCheck size={13} className="text-teal-400" />}
                          </button>
                          <button onClick={() => moderate.mutate({ id: user._id, data: { role: user.role === 'admin' ? 'user' : 'admin' } })}
                            className="p-1.5 rounded-sm hover:bg-white/5 transition-colors"
                            title={user.role === 'admin' ? 'Remove Admin' : 'Make Admin'}>
                            {user.role === 'admin' ? <ShieldOff size={13} className="text-gold-400" /> : <Shield size={13} className="text-white/40" />}
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
              }
            </tbody>
          </table>
        </div>
      </div>

      <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={setPage} />
    </div>
  );
}
