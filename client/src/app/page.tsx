'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Zap, Download, Star, ArrowRight, CheckCircle, BarChart3, Layers, Shield } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'AI-Powered Generation', desc: 'Generate professional summaries, bullet points, and skills using Google Gemini AI in seconds.' },
  { icon: BarChart3, title: 'ATS Score Analyzer', desc: 'Paste a job description and instantly see your match percentage, missing skills, and fixes.' },
  { icon: Layers, title: '4 Premium Templates', desc: 'Modern, ATS Simple, Creative, and Corporate templates — all pixel-perfect and print-ready.' },
  { icon: Download, title: 'PDF & Share Export', desc: 'Download as PDF or generate a public shareable link to your resume in one click.' },
  { icon: Zap, title: 'Real-time Preview', desc: 'See your resume update live as you type. What you see is exactly what you get.' },
  { icon: Shield, title: 'Version History', desc: 'Never lose work. Save versions and restore any previous snapshot of your resume.' },
];

const templates = [
  { id: 'modern', name: 'Modern', color: '#6366f1', desc: 'Clean two-column with accent header' },
  { id: 'ats', name: 'ATS Simple', color: '#10b981', desc: 'Single column, keyword optimized' },
  { id: 'creative', name: 'Creative', color: '#f59e0b', desc: 'Bold layout with timeline design' },
  { id: 'corporate', name: 'Corporate', color: '#3b82f6', desc: 'Formal navy professional style' },
];

const stats = [
  { value: '10,000+', label: 'Resumes Created' },
  { value: '85%', label: 'Avg ATS Score' },
  { value: '4', label: 'Premium Templates' },
  { value: '< 2min', label: 'AI Generation Time' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Software Engineer @ Google', text: 'Got my resume ATS score from 52% to 89% in 10 minutes. Landed 3 interviews that week!', avatar: 'PS' },
  { name: 'Rahul Mehta', role: 'Data Scientist @ Microsoft', text: 'The AI bullet generator is incredible. It wrote better experience points than I could myself.', avatar: 'RM' },
  { name: 'Anjali Patel', role: 'Full Stack Dev @ Startup', text: 'Love the real-time preview. Switched templates 4 times and it was instant. Amazing UX!', avatar: 'AP' },
];

export default function LandingPage() {
  return (
    <div style={{ background: 'hsl(var(--bg))', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* ── Navbar ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'hsl(var(--surface) / 0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid hsl(var(--border))', padding: '0 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: 'linear-gradient(135deg, #6366f1, #9333ea)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <FileText size={18} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.1rem', background: 'linear-gradient(135deg,#6366f1,#9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ResumeAI Pro
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
          <Link href="/register" className="btn btn-primary btn-sm">Get Started Free</Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero-bg" style={{ paddingTop: '120px', paddingBottom: '80px', textAlign: 'center', position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
          <div className="badge badge-primary" style={{ marginBottom: 20, fontSize: '0.8rem' }}>
            <Sparkles size={12} /> Powered by Google Gemini AI
          </div>
          <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 4rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24 }}>
            Build Resumes That{' '}
            <span className="gradient-text">Actually Get Hired</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'hsl(var(--text-secondary))', marginBottom: 40, lineHeight: 1.7, maxWidth: 560, margin: '0 auto 40px' }}>
            AI generates your professional summary, bullet points, and skills. Real-time ATS scoring. 4 beautiful templates. Export to PDF in one click.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/register" className="btn btn-primary btn-xl" style={{ fontSize: '1.05rem' }}>
              Build My Resume <ArrowRight size={18} />
            </Link>
            <Link href="/templates" className="btn btn-secondary btn-xl">
              View Templates <Layers size={18} />
            </Link>
          </div>
          <p style={{ marginTop: 16, fontSize: '0.82rem', color: 'hsl(var(--text-muted))' }}>
            ✓ Free to start &nbsp;·&nbsp; ✓ No credit card &nbsp;·&nbsp; ✓ AI-powered
          </p>
        </motion.div>

        {/* Hero visual */}
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
          style={{ maxWidth: 900, margin: '60px auto 0', padding: '0 24px' }}>
          <div style={{
            background: 'hsl(var(--surface))', borderRadius: 20,
            border: '1px solid hsl(var(--border))', padding: 24,
            boxShadow: '0 30px 80px rgba(99,102,241,0.15), 0 8px 30px rgba(0,0,0,0.08)',
          }}>
            {/* Mock resume preview */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, textAlign: 'left' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} />
                  <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', marginLeft: 8 }}>resume-editor.tsx</span>
                </div>
                {['Personal Info', 'Work Experience', 'Education', 'Skills', 'Projects'].map((section, i) => (
                  <motion.div key={section} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }}
                    style={{
                      padding: '10px 14px', borderRadius: 8, marginBottom: 8,
                      background: i === 1 ? 'hsl(var(--primary) / 0.08)' : 'hsl(var(--surface-2))',
                      border: i === 1 ? '1px solid hsl(var(--primary) / 0.3)' : '1px solid hsl(var(--border))',
                      color: i === 1 ? 'hsl(var(--primary))' : 'hsl(var(--text-secondary))',
                      fontSize: '0.85rem', fontWeight: i === 1 ? 600 : 500, cursor: 'pointer',
                    }}>
                    {section}
                  </motion.div>
                ))}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
                  style={{
                    marginTop: 16, padding: '12px 16px', borderRadius: 10,
                    background: 'linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(280 84% 60% / 0.1))',
                    border: '1px solid hsl(var(--primary) / 0.3)',
                  }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <Sparkles size={14} color="#6366f1" />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6366f1' }}>AI Generating...</span>
                  </div>
                  <div className="ai-loading">
                    <span /><span /><span />
                  </div>
                </motion.div>
              </div>
              <div style={{
                background: 'white', borderRadius: 12, padding: 20,
                border: '1px solid hsl(var(--border))',
                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              }}>
                <div style={{ borderBottom: '3px solid #6366f1', paddingBottom: 12, marginBottom: 12 }}>
                  <div style={{ height: 18, background: '#1e1b4b', borderRadius: 4, width: '70%', marginBottom: 6 }} />
                  <div style={{ height: 10, background: '#6366f1', borderRadius: 3, width: '45%' }} />
                </div>
                {[80, 60, 90, 55, 75].map((w, i) => (
                  <div key={i} style={{ height: 8, background: i % 2 === 0 ? '#e0e7ff' : '#f3f4f6', borderRadius: 3, width: `${w}%`, marginBottom: 6 }} />
                ))}
                <div style={{ marginTop: 14, padding: '8px 12px', background: '#f0fdf4', borderRadius: 6, border: '1px solid #bbf7d0' }}>
                  <div style={{ fontSize: '0.7rem', color: '#15803d', fontWeight: 700 }}>ATS SCORE</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#15803d' }}>87%</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Stats ── */}
      <section style={{ padding: '48px 24px', background: 'hsl(var(--surface))', borderTop: '1px solid hsl(var(--border))', borderBottom: '1px solid hsl(var(--border))' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, textAlign: 'center' }}>
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, background: 'linear-gradient(135deg,#6366f1,#9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.value}</div>
              <div style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', marginTop: 4 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 12 }}>Everything You Need to Land the Job</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '1rem', maxWidth: 500, margin: '0 auto' }}>
            From AI generation to ATS optimization — all in one professional tool.
          </p>
        </motion.div>
        <div className="grid-3" style={{ gap: 24 }}>
          {features.map((f, i) => (
            <motion.div key={f.title} className="card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              style={{ padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, hsl(var(--primary) / 0.15), hsl(280 84% 60% / 0.15))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <f.icon size={22} color="#6366f1" />
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.6 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Templates ── */}
      <section style={{ padding: '80px 24px', background: 'hsl(var(--surface))', borderTop: '1px solid hsl(var(--border))' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 12 }}>4 Professional Templates</h2>
            <p style={{ color: 'hsl(var(--text-secondary))' }}>Choose the perfect style for your industry and seniority</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
            {templates.map((t, i) => (
              <motion.div key={t.id} className="card" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                style={{ overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ height: 180, background: `linear-gradient(135deg, ${t.color}22, ${t.color}44)`, borderBottom: `3px solid ${t.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <FileText size={48} color={t.color} opacity={0.7} />
                  <div style={{ position: 'absolute', top: 12, right: 12, background: t.color, color: 'white', borderRadius: 6, padding: '3px 8px', fontSize: '0.7rem', fontWeight: 700 }}>{t.name}</div>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{t.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>{t.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: '80px 24px', maxWidth: 900, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 8 }}>Loved by Job Seekers</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 2 }}>{[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />)}</div>
        </motion.div>
        <div className="grid-3">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} className="card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
              style={{ padding: 24 }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>{[...Array(5)].map((_, j) => <Star key={j} size={12} fill="#f59e0b" color="#f59e0b" />)}</div>
              <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))', lineHeight: 1.6, marginBottom: 16 }}>"{t.text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.8rem' }}>{t.avatar}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ maxWidth: 600, margin: '0 auto', padding: 56, background: 'linear-gradient(135deg,#6366f1,#9333ea)', borderRadius: 24, boxShadow: '0 20px 60px rgba(99,102,241,0.4)' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white', marginBottom: 12 }}>Ready to Land Your Dream Job?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 32 }}>Join thousands of professionals who built ATS-winning resumes with ResumeAI Pro.</p>
          <Link href="/register" className="btn" style={{ background: 'white', color: '#6366f1', fontWeight: 700, padding: '14px 32px', borderRadius: 12, fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Start Building for Free <ArrowRight size={18} />
          </Link>
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
            {['Free to start', 'No credit card', 'AI-powered'].map(t => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem' }}>
                <CheckCircle size={14} /> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: '1px solid hsl(var(--border))', padding: '32px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: 'linear-gradient(135deg,#6366f1,#9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={12} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>ResumeAI Pro</span>
        </div>
        <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.8rem' }}>© 2024 ResumeAI Pro. Built with Next.js + Google Gemini AI.</p>
      </footer>
    </div>
  );
}
