'use client';
import { useState } from 'react';
import { Sparkles, FileText, Lightbulb, RotateCcw } from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { aiAPI } from '@/lib/api';
import toast from 'react-hot-toast';

const TIPS = [
  'Keep it 3–5 sentences (80–150 words)',
  'Start with your years of experience and job title',
  'Highlight 2–3 key skills or specializations',
  'Mention your biggest career achievement',
  'Tailor it to the role you are applying for',
];

const EXAMPLE =
  'Results-driven Software Engineer with 4+ years of experience building scalable web applications using React, Node.js, and cloud technologies. Proven ability to deliver high-quality products in fast-paced, agile environments. Passionate about clean code, performance optimization, and mentoring junior developers.';

export default function SummaryForm() {
  const { currentResume, updateContent } = useResumeStore();
  const summary: string = currentResume?.content?.summary || '';
  const content = currentResume?.content;

  const [loading, setLoading] = useState(false);
  const wordCount = summary.trim() ? summary.trim().split(/\s+/).length : 0;
  const charCount = summary.length;
  const isGoodLength = wordCount >= 30 && wordCount <= 120;

  const update = (val: string) => updateContent('summary', val);

  const generateAI = async () => {
    setLoading(true);
    try {
      const res = await aiAPI.generateSummary({
        jobRole: content?.personal?.jobTitle || 'Professional',
        skills: [...(content?.skills?.technical || []), ...(content?.skills?.tools || [])],
        yearsExperience: content?.experience?.length ? `${content.experience.length}+` : '2+',
        education: content?.education?.[0]?.degree || 'Bachelor\'s Degree',
      });
      updateContent('summary', res.data.summary);
      toast.success('AI summary generated! ✨');
    } catch {
      toast.error('AI generation failed — please try again');
    } finally {
      setLoading(false);
    }
  };

  const useExample = () => {
    update(EXAMPLE);
    toast.success('Example summary applied — customize it to fit you!');
  };

  const clear = () => {
    update('');
    toast('Summary cleared', { icon: '🗑️' });
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
          <FileText size={18} color="#6366f1" />
          Professional Summary
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>
          A compelling introduction that highlights who you are and what you bring to the role.
        </p>
      </div>

      {/* AI Quick Actions */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <button
          onClick={generateAI}
          disabled={loading}
          className="btn btn-primary btn-sm"
          style={{ gap: 6 }}
        >
          {loading ? (
            <><span className="ai-loading"><span /><span /><span /></span> Generating...</>
          ) : (
            <><Sparkles size={13} /> AI Generate</>
          )}
        </button>
        <button onClick={useExample} className="btn btn-secondary btn-sm" style={{ gap: 6 }}>
          <Lightbulb size={13} /> Use Example
        </button>
        {summary && (
          <button onClick={clear} className="btn btn-ghost btn-sm" style={{ gap: 6, color: '#ef4444' }}>
            <RotateCcw size={13} /> Clear
          </button>
        )}
      </div>

      {/* Textarea */}
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <textarea
          className="input"
          rows={6}
          placeholder="Write a compelling 3–5 sentence summary about yourself. E.g.: Results-driven Software Engineer with 4+ years of experience..."
          value={summary}
          onChange={e => update(e.target.value)}
          style={{
            resize: 'vertical',
            fontSize: '0.875rem',
            lineHeight: 1.7,
            paddingBottom: 36,
            minHeight: 140,
          }}
        />
        {/* Status bar */}
        <div style={{
          position: 'absolute',
          bottom: 10,
          right: 12,
          display: 'flex',
          gap: 10,
          alignItems: 'center',
          fontSize: '0.72rem',
          color: 'hsl(var(--text-muted))',
        }}>
          <span style={{ color: isGoodLength ? '#10b981' : wordCount > 0 ? '#f59e0b' : 'hsl(var(--text-muted))' }}>
            {wordCount} words
          </span>
          <span>·</span>
          <span>{charCount} chars</span>
        </div>
      </div>

      {/* Length indicator */}
      {wordCount > 0 && (
        <div style={{
          padding: '8px 12px',
          borderRadius: 8,
          fontSize: '0.78rem',
          marginBottom: 20,
          background: isGoodLength ? '#10b98110' : '#f59e0b10',
          border: `1px solid ${isGoodLength ? '#10b98130' : '#f59e0b30'}`,
          color: isGoodLength ? '#10b981' : '#f59e0b',
          fontWeight: 500,
        }}>
          {isGoodLength
            ? '✓ Great length! Your summary is well-sized for ATS systems.'
            : wordCount < 30
              ? `⚠ Too short — aim for at least 30 words (currently ${wordCount})`
              : `⚠ Too long — try to keep it under 120 words (currently ${wordCount})`}
        </div>
      )}

      {/* Tips */}
      <div style={{
        padding: '14px 16px',
        background: 'hsl(var(--surface-2))',
        borderRadius: 12,
        border: '1px solid hsl(var(--border))',
      }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: 10, color: '#6366f1', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Lightbulb size={13} /> Writing Tips
        </div>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {TIPS.map((tip, i) => (
            <li key={i} style={{ fontSize: '0.78rem', color: 'hsl(var(--text-secondary))', display: 'flex', gap: 8 }}>
              <span style={{ color: '#6366f1', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
