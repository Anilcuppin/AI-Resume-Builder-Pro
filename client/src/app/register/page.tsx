'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FileText, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { authAPI } from '@/lib/api';
import { useAuthStore } from '@/lib/store';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all fields');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      const res = await authAPI.register({ name: form.name, email: form.email, password: form.password });
      setAuth(res.data.user, res.data.token);
      toast.success(`Account created! Welcome, ${res.data.user.name}! 🚀`);
      router.push('/dashboard');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
  const strengthColors = ['', '#ef4444', '#f59e0b', '#10b981'];
  const strengthLabels = ['', 'Weak', 'Good', 'Strong'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsl(var(--bg))', padding: '48px 24px' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32, textDecoration: 'none', justifyContent: 'center' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#6366f1,#9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={16} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.1rem', background: 'linear-gradient(135deg,#6366f1,#9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ResumeAI Pro</span>
          </Link>

          <div style={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 20, padding: '36px 32px', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <h1 style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: 6 }}>Create your account</h1>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.875rem' }}>Start building AI-powered resumes for free</p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label className="label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
                  <input id="reg-name" type="text" className="input" placeholder="Anil Uppin" value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))} style={{ paddingLeft: 36 }} />
                </div>
              </div>
              <div>
                <label className="label">Email address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
                  <input id="reg-email" type="email" className="input" placeholder="you@example.com" value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))} style={{ paddingLeft: 36 }} />
                </div>
              </div>
              <div>
                <label className="label">Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
                  <input id="reg-password" type={showPass ? 'text' : 'password'} className="input" placeholder="Min 6 characters" value={form.password}
                    onChange={e => setForm(p => ({ ...p, password: e.target.value }))} style={{ paddingLeft: 36, paddingRight: 36 }} />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--text-muted))' }}>
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {form.password && (
                  <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, height: 3, background: 'hsl(var(--surface-3))', borderRadius: 2 }}>
                      <div style={{ width: `${(strength / 3) * 100}%`, height: '100%', background: strengthColors[strength], borderRadius: 2, transition: 'all 0.3s' }} />
                    </div>
                    <span style={{ fontSize: '0.72rem', color: strengthColors[strength], fontWeight: 600 }}>{strengthLabels[strength]}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="label">Confirm Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
                  <input id="reg-confirm" type={showPass ? 'text' : 'password'} className="input" placeholder="Repeat password" value={form.confirm}
                    onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))}
                    style={{ paddingLeft: 36, borderColor: form.confirm && form.password !== form.confirm ? '#ef4444' : undefined }} />
                </div>
                {form.confirm && form.password !== form.confirm && (
                  <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: 4 }}>Passwords don't match</p>
                )}
              </div>
              <button id="reg-submit" type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '13px', marginTop: 4, fontSize: '0.95rem' }}>
                {loading ? 'Creating account...' : <>Create Account <ArrowRight size={16} /></>}
              </button>
            </form>
          </div>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: 'hsl(var(--primary))', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
