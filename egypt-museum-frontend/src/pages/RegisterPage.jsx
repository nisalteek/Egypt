import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

export default function RegisterPage() {
  const [showPwd, setShowPwd] = useState(false);
  const { register: registerUser, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const { register, handleSubmit, setError, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const result = await registerUser(data);
    if (result.success) {
      toast.success('Account created! Welcome to the Digital Museum.');
      navigate('/');
    } else {
      if (result.errors) {
        result.errors.forEach((e) => setError(e.field, { message: e.message }));
      } else {
        toast.error(result.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #1A237E15, #0A0A0F 70%)' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="w-full max-w-md">
        <div className="text-center mb-10">
          <span className="text-5xl block mb-4">𓆣</span>
          <h1 className="font-display text-3xl gold-text mb-2">Join the Museum</h1>
          <p className="text-white/40 text-sm">Begin your journey through ancient Egypt</p>
        </div>

        <div className="glass p-8 rounded-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {[
              { field: 'name', label: 'Full Name', type: 'text', placeholder: 'Ramesses the Great' },
              { field: 'email', label: 'Email', type: 'email', placeholder: 'pharaoh@egypt.com' },
            ].map(({ field, label, type, placeholder }) => (
              <div key={field}>
                <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">{label}</label>
                <input {...register(field)} type={type} placeholder={placeholder} className="input-egypt" />
                {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field].message}</p>}
              </div>
            ))}
            {['password', 'confirmPassword'].map((field) => (
              <div key={field}>
                <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">
                  {field === 'password' ? 'Password' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <input {...register(field)} type={showPwd ? 'text' : 'password'} placeholder="••••••••" className="input-egypt pr-10" />
                  {field === 'password' && (
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                      {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  )}
                </div>
                {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field].message}</p>}
              </div>
            ))}
            <button type="submit" disabled={isLoading} className="btn-gold w-full justify-center mt-2">
              {isLoading ? 'Creating Account...' : <><UserPlus size={15} /> Create Account</>}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-white/30 text-sm">
              Already a member?{' '}
              <Link to="/login" className="text-gold-400 hover:text-gold-300 transition-colors">Sign in</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
