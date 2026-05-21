'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Download, Share2, ArrowLeft, Copy, Check, FileText, ExternalLink } from 'lucide-react';
import { resumeAPI } from '@/lib/api';
import { useResumeStore } from '@/lib/store';
import ResumePreview from '@/components/preview/ResumePreview';
import toast from 'react-hot-toast';

export default function ExportPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { currentResume, setCurrentResume } = useResumeStore();
  const [loading, setLoading] = useState(true);  // always true on SSR
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    if (!currentResume || currentResume._id !== id) {
      resumeAPI.getOne(id)
        .then(r => { setCurrentResume(r.data.resume); setLoading(false); })
        .catch(() => router.push('/dashboard'));
    } else {
      setLoading(false);
    }
  }, [id]);

  const handlePrint = () => {
    const el = document.getElementById('resume-preview');
    if (!el) return;
    const win = window.open('', '_blank')!;
    win.document.write(`<!DOCTYPE html><html><head><title>${currentResume?.title || 'Resume'}</title>
      <style>body{margin:0;padding:0}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>
      </head><body>${el.outerHTML}</body></html>`);
    win.document.close();
    setTimeout(() => { win.print(); win.close(); }, 500);
  };

  const handleShare = async () => {
    setSharing(true);
    try {
      const res = await resumeAPI.share(id);
      const url = res.data.shareUrl;
      setShareUrl(url);
      toast.success('Share link generated!');
    } catch { toast.error('Failed to generate link'); }
    finally { setSharing(false); }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success('Link copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsl(var(--bg))' }}>
      <div className="ai-loading" style={{ justifyContent: 'center' }}><span /><span /><span /></div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'hsl(var(--bg))', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: 'hsl(var(--surface))', borderBottom: '1px solid hsl(var(--border))', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 50 }}>
        <button onClick={() => router.push(`/editor/${id}`)} className="btn btn-ghost btn-sm"><ArrowLeft size={15} /> Back to Editor</button>
        <div style={{ flex: 1 }}>
          <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{currentResume?.title}</span>
        </div>
        <button onClick={handlePrint} className="btn btn-primary btn-sm" id="download-pdf-btn">
          <Download size={14} /> Download PDF
        </button>
      </header>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '300px 1fr', gap: 0 }}>
        {/* Options panel */}
        <div style={{ padding: '24px', borderRight: '1px solid hsl(var(--border))', background: 'hsl(var(--surface))' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 20 }}>Export Options</h2>

          {/* PDF */}
          <div style={{ marginBottom: 20, padding: '16px', background: 'hsl(var(--surface-2))', borderRadius: 12, border: '1px solid hsl(var(--border))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: 'hsl(var(--primary) / 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={18} color="#6366f1" />
              </div>
              <div><div style={{ fontWeight: 700, fontSize: '0.875rem' }}>PDF Download</div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>Print-ready A4 format</div></div>
            </div>
            <button onClick={handlePrint} className="btn btn-primary" style={{ width: '100%' }}>
              <Download size={15} /> Download as PDF
            </button>
          </div>

          {/* Share */}
          <div style={{ padding: '16px', background: 'hsl(var(--surface-2))', borderRadius: 12, border: '1px solid hsl(var(--border))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: 'hsl(158 64% 42% / 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Share2 size={18} color="#10b981" />
              </div>
              <div><div style={{ fontWeight: 700, fontSize: '0.875rem' }}>Shareable Link</div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>Public URL for your resume</div></div>
            </div>
            {!shareUrl ? (
              <button onClick={handleShare} disabled={sharing} className="btn btn-secondary" style={{ width: '100%' }}>
                {sharing ? 'Generating...' : <><Share2 size={14} /> Generate Share Link</>}
              </button>
            ) : (
              <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
                <div style={{ padding: '8px 12px', background: 'hsl(var(--surface))', borderRadius: 8, border: '1px solid hsl(var(--border))', fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', marginBottom: 8, wordBreak: 'break-all', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ExternalLink size={12} />{shareUrl}
                </div>
                <button onClick={copyLink} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                  {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy Link</>}
                </button>
              </motion.div>
            )}
          </div>

          {/* Tips */}
          <div style={{ marginTop: 20, padding: '14px', background: 'hsl(var(--primary) / 0.06)', borderRadius: 10, border: '1px solid hsl(var(--primary) / 0.2)' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'hsl(var(--primary))', marginBottom: 6 }}>💡 PDF Tips</div>
            <ul style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', paddingLeft: 14, margin: 0, lineHeight: 1.8 }}>
              <li>Use Chrome for best PDF quality</li>
              <li>Set margins to None in print dialog</li>
              <li>Enable "Background graphics"</li>
              <li>Select A4 paper size</li>
            </ul>
          </div>
        </div>

        {/* Preview */}
        <div style={{ overflowY: 'auto', background: 'hsl(var(--surface-2))', padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ marginBottom: 16, fontSize: '0.8rem', color: 'hsl(var(--text-muted))', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FileText size={14} /> Print Preview
          </div>
          {currentResume && (
            <div style={{ width: '100%', maxWidth: 700, boxShadow: '0 8px 40px rgba(0,0,0,0.15)' }}>
              <ResumePreview resume={currentResume} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
