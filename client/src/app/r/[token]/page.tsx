'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { resumeAPI } from '@/lib/api';
import ResumePreview from '@/components/preview/ResumePreview';
import type { Resume } from '@/lib/store';
import { FileText, AlertCircle } from 'lucide-react';

export default function PublicResumePage() {
  const { token } = useParams<{ token: string }>();
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    resumeAPI.getPublic(token)
      .then(r => setResume(r.data.resume))
      .catch(() => setError('Resume not found or no longer public.'))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsl(var(--bg))' }}>
      <div className="ai-loading" style={{ justifyContent: 'center' }}><span /><span /><span /></div>
    </div>
  );

  if (error) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsl(var(--bg))' }}>
      <div style={{ textAlign: 'center', maxWidth: 400 }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, background: 'hsl(var(--danger) / 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
          <AlertCircle size={28} color="hsl(var(--danger))" />
        </div>
        <h1 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 8 }}>Resume Not Found</h1>
        <p style={{ color: 'hsl(var(--text-secondary))' }}>{error}</p>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'hsl(var(--surface-2))', padding: '32px 16px' }}>
      {/* Header bar */}
      <div style={{ maxWidth: 750, margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg,#6366f1,#9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={14} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '0.9rem', background: 'linear-gradient(135deg,#6366f1,#9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ResumeAI Pro
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: 'hsl(var(--text-muted))' }}>Shared Resume</span>
          <button
            onClick={() => window.print()}
            style={{ padding: '6px 14px', borderRadius: 8, background: 'linear-gradient(135deg,#6366f1,#9333ea)', color: 'white', border: 'none', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
            Save PDF
          </button>
        </div>
      </div>

      {/* Resume preview */}
      <div style={{ maxWidth: 750, margin: '0 auto', boxShadow: '0 8px 40px rgba(0,0,0,0.15)' }}>
        {resume && <ResumePreview resume={resume} />}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', marginTop: 24, fontSize: '0.78rem', color: 'hsl(var(--text-muted))' }}>
        Built with <span style={{ color: '#6366f1', fontWeight: 600 }}>ResumeAI Pro</span> · AI-Powered Resume Builder
      </div>
    </div>
  );
}
