'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FileText, ArrowRight, CheckCircle } from 'lucide-react';

const templates = [
  { id: 'modern',    name: 'Modern',    color: '#6366f1', desc: 'Two-column with gradient header',              tag: 'Most Popular' },
  { id: 'ats',       name: 'ATS Simple',color: '#10b981', desc: 'Single-column, keyword optimized',             tag: 'Best for ATS' },
  { id: 'creative',  name: 'Creative',  color: '#f59e0b', desc: 'Bold sidebar with teal & coral accent',        tag: 'Stand Out' },
  { id: 'corporate', name: 'Corporate', color: '#3b82f6', desc: 'Navy formal professional style',               tag: 'Enterprise' },
  { id: 'minimal',   name: 'Minimal',   color: '#374151', desc: 'Clean serif, single-column — ATS perfect',    tag: 'Fresher Friendly' },
  { id: 'executive', name: 'Executive', color: '#b8962e', desc: 'Gold-accent banner for senior roles',          tag: 'Leadership' },
  { id: 'techdark',  name: 'Tech Dark', color: '#00ff88', desc: 'Dark theme with neon code-style design',      tag: 'For Developers' },
];

const features = [
  'A4 print-ready layout', 'ATS-optimized formatting', 'Real-time live preview',
  'PDF download in 1 click', 'AI content generation', 'Shareable public link',
];

export default function TemplatesPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'hsl(var(--bg))' }}>
      {/* Nav */}
      <nav style={{ background: 'hsl(var(--surface))', borderBottom: '1px solid hsl(var(--border))', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: 'linear-gradient(135deg,#6366f1,#9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={15} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '0.95rem', background: 'linear-gradient(135deg,#6366f1,#9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ResumeAI Pro</span>
        </Link>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
          <Link href="/register" className="btn btn-primary btn-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '64px 24px 48px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="badge badge-primary" style={{ marginBottom: 16 }}>7 Professional Templates</div>
          <h1 style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 900, marginBottom: 16 }}>
            Choose Your <span className="gradient-text">Perfect Template</span>
          </h1>
          <p style={{ color: 'hsl(var(--text-secondary))', maxWidth: 500, margin: '0 auto 32px', lineHeight: 1.7 }}>
            All templates are ATS-friendly, print-ready, and designed by professionals. Switch templates anytime in the editor.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
            {features.map(f => (
              <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: 'hsl(var(--text-secondary))' }}>
                <CheckCircle size={13} color="#10b981" /> {f}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Template cards */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 28 }}>
          {templates.map((t, i) => (
            <motion.div key={t.id} className="card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              style={{ overflow: 'hidden', cursor: 'pointer' }}>
              {/* Preview area */}
              <div style={{ height: 260, background: `linear-gradient(135deg, ${t.color}18, ${t.color}30)`, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                {/* Mini resume preview */}
                <div style={{ width: 140, background: 'white', borderRadius: 6, padding: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.12)', transform: 'rotate(-2deg)' }}>
                  <div style={{ height: 28, background: t.color, borderRadius: 4, marginBottom: 8 }} />
                  {[80, 60, 90, 55, 70, 45].map((w, j) => (
                    <div key={j} style={{ height: 5, background: j % 2 === 0 ? '#e8e8f0' : '#f3f4f6', borderRadius: 2, width: `${w}%`, marginBottom: 4 }} />
                  ))}
                </div>
                {/* Tag */}
                <div style={{ position: 'absolute', top: 12, left: 12, background: t.color, color: 'white', borderRadius: 6, padding: '3px 10px', fontSize: '0.7rem', fontWeight: 700 }}>{t.tag}</div>
              </div>
              {/* Info */}
              <div style={{ padding: '20px 20px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: t.color }} />
                  <span style={{ fontWeight: 800, fontSize: '1rem' }}>{t.name}</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'hsl(var(--text-muted))', marginBottom: 16, lineHeight: 1.5 }}>{t.desc}</p>
                <Link href={`/register?template=${t.id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>
                  Use This Template <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'hsl(var(--surface))', borderTop: '1px solid hsl(var(--border))', padding: '48px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 12 }}>Ready to Build Your Resume?</h2>
        <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: 24 }}>All templates included free. No credit card needed.</p>
        <Link href="/register" className="btn btn-primary btn-lg">
          Get Started for Free <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
