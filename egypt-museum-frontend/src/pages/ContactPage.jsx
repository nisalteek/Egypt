import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Send, MapPin, Clock, Phone, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { feedbackService } from '../services/api';
import SectionTitle from '../components/ui/SectionTitle';
import GoldDivider from '../components/ui/GoldDivider';

const schema = z.object({
  username: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  rating: z.number().min(1).max(5),
});

const FAQS = [
  { q: 'What are the museum\'s opening hours?', a: 'We are open Monday to Friday 9:00 AM – 8:00 PM, and Saturday to Sunday 9:00 AM – 10:00 PM. The museum is closed on national holidays.' },
  { q: 'Is there an admission fee?', a: 'General admission is free for Egyptian citizens. International visitors pay a modest fee. Special exhibitions may have separate pricing.' },
  { q: 'Can I photograph inside the museum?', a: 'Photography for personal use is permitted in most areas. Flash photography and tripods are not allowed. Commercial photography requires written permission.' },
  { q: 'Are guided tours available?', a: 'Yes, guided tours in Arabic, English, French, and German are available daily. Our AI Guide Anubis-Thoth is also available 24/7 via the chat button.' },
  { q: 'How can I donate or support the museum?', a: 'We welcome support from individuals and organizations. Please contact our development team at support@egyptmuseum.org for information.' },
];

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay: index * 0.08 }} className="border-b border-gold-500/10 last:border-0">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left gap-4 group">
        <span className="font-heading text-sm text-white/70 group-hover:text-gold-300 transition-colors">{faq.q}</span>
        {open ? <ChevronUp size={16} className="text-gold-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-white/30 flex-shrink-0" />}
      </button>
      {open && (
        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
          className="text-white/45 text-sm leading-relaxed pb-5">{faq.a}</motion.p>
      )}
    </motion.div>
  );
}

export default function ContactPage() {
  const [starHover, setStarHover] = useState(0);
  const { register, handleSubmit, setValue, watch, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { rating: 5 },
  });
  const rating = watch('rating');

  const onSubmit = async (data) => {
    try {
      await feedbackService.create(data);
      toast.success('Thank you for your message! We will respond shortly.');
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message. Please try again.');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle eyebrow="Get in Touch" title="Contact Us" subtitle="Have questions about our collection or exhibitions? We'd love to hear from you." className="mb-16" />

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {/* Contact form */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="glass p-8 rounded-sm">
          <h3 className="font-display text-xl gold-text mb-6">Send a Message</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">Your Name *</label>
              <input {...register('username')} placeholder="Cleopatra VII" className="input-egypt" />
              {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">Email (optional)</label>
              <input {...register('email')} placeholder="you@example.com" className="input-egypt" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-2">Message *</label>
              <textarea {...register('message')} placeholder="Share your thoughts about our collection or exhibition..." rows={5} className="input-egypt resize-none" />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-heading tracking-widest uppercase text-gold-400/60 mb-3">Overall Rating *</label>
              <div className="flex gap-2">
                {[1,2,3,4,5].map((s) => (
                  <button type="button" key={s}
                    onMouseEnter={() => setStarHover(s)} onMouseLeave={() => setStarHover(0)}
                    onClick={() => setValue('rating', s)}
                    className={`text-2xl transition-all ${s <= (starHover || rating) ? 'text-gold-400 scale-110' : 'text-white/20'}`}>
                    ★
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-gold w-full justify-center">
              {isSubmitting ? 'Sending...' : <><Send size={14} /> Send Message</>}
            </button>
          </form>
        </motion.div>

        {/* Info panel */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
          <div className="glass p-6 rounded-sm">
            <h3 className="font-heading text-sm tracking-widest uppercase text-gold-400/60 mb-5">Museum Information</h3>
            <div className="space-y-5">
              {[
                { icon: MapPin, label: 'Address', val: 'Tahrir Square, Cairo, Egypt, 11557' },
                { icon: Clock, label: 'Hours', val: 'Mon–Fri: 9AM–8PM · Sat–Sun: 9AM–10PM' },
                { icon: Phone, label: 'Phone', val: '+20 2 2579 6948' },
                { icon: Mail,  label: 'Email', val: 'info@egyptmuseum.eg' },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 mb-0.5">{label}</p>
                    <p className="text-sm text-white/70">{val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="glass p-4 rounded-sm overflow-hidden">
            <div className="h-48 rounded-sm relative overflow-hidden bg-egypt-navy/30">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="text-4xl mb-3">🗺️</div>
                <p className="font-heading text-sm text-gold-400/70">Tahrir Square, Cairo</p>
                <p className="text-white/30 text-xs mt-1">Click to open in Google Maps</p>
              </div>
              <div className="absolute inset-0" style={{ background: 'repeating-linear-gradient(45deg, rgba(212,175,55,0.03) 0px, rgba(212,175,55,0.03) 1px, transparent 1px, transparent 20px)' }} />
            </div>
          </div>
        </motion.div>
      </div>

      <GoldDivider className="mb-16" />

      {/* FAQ */}
      <SectionTitle eyebrow="Common Questions" title="FAQ" className="mb-10" />
      <div className="max-w-3xl mx-auto glass p-8 rounded-sm">
        {FAQS.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)}
      </div>
    </div>
  );
}
