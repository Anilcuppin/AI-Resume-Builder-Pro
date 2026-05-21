'use client';
import { useState } from 'react';
import { Sparkles, BarChart3, FileText, Wand2, ChevronDown, ChevronUp, CheckSquare, Square, AlertCircle } from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { aiAPI } from '@/lib/api';
import toast from 'react-hot-toast';

interface Props { onTabChange: (i: number) => void; }

export default function AIPanel({ onTabChange }: Props) {
  const { currentResume, updateContent, updateCurrentResume } = useResumeStore();
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [loadingJD, setLoadingJD] = useState(false);
  const [jd, setJd] = useState('');
  const [jdResult, setJdResult] = useState<{ score: number; matchedSkills: string[]; missingSkills: string[]; suggestions: string[] } | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [loadingCover, setLoadingCover] = useState(false);
  const [company, setCompany] = useState('');
  const [openSection, setOpenSection] = useState<string>('score');

  const content = currentResume?.content;

  // ── Resume Completeness Score ──────────────────────────────────────────────
  const checks = [
    { label: 'Full Name & Job Title', done: !!(content?.personal?.name && content?.personal?.jobTitle), tab: 0 },
    { label: 'Contact Info (email, phone)', done: !!(content?.personal?.email && content?.personal?.phone), tab: 0 },
    { label: 'Professional Summary', done: !!(content?.summary && content.summary.length > 30), tab: 1 },
    { label: 'Work Experience (1+)', done: (content?.experience || []).length >= 1, tab: 2 },
    { label: 'Experience with Bullets', done: (content?.experience || []).some((e: { bullets?: string[] }) => (e.bullets || []).filter(Boolean).length >= 2), tab: 2 },
    { label: 'Education (1+)', done: (content?.education || []).length >= 1, tab: 3 },
    { label: 'Technical Skills (3+)', done: (content?.skills?.technical || []).length >= 3, tab: 4 },
    { label: 'Projects (1+)', done: (content?.projects || []).length >= 1, tab: 5 },
  ];
  const completedCount = checks.filter(c => c.done).length;
  const completionPct = Math.round((completedCount / checks.length) * 100);
  const scoreColor = completionPct >= 80 ? '#10b981' : completionPct >= 50 ? '#f59e0b' : '#ef4444';
  const scoreLabel = completionPct >= 80 ? 'Strong' : completionPct >= 50 ? 'Good Start' : 'Needs Work';

  const generateSummary = async () => {
    setLoadingSummary(true);
    try {
      const res = await aiAPI.generateSummary({
        jobRole: content?.personal?.jobTitle || 'Software Engineer',
        skills: [...(content?.skills?.technical || []), ...(content?.skills?.tools || [])],
        yearsExperience: content?.experience?.length ? `${content.experience.length}+` : '2+',
        education: content?.education?.[0]?.degree || 'Computer Science',
      });
      updateContent('summary', res.data.summary);
      toast.success('AI summary generated! ✨');
      onTabChange(0);
    } catch { toast.error('Generation failed'); }
    finally { setLoadingSummary(false); }
  };

  const analyzeJD = async () => {
    if (!jd.trim()) return toast.error('Paste a job description first');
    setLoadingJD(true);
    try {
      const res = await aiAPI.matchJobDescription({ resumeContent: content, jobDescription: jd });
      setJdResult(res.data);
      updateCurrentResume({ atsScore: res.data.score });
      toast.success('ATS analysis complete! 🎯');
    } catch { toast.error('Analysis failed'); }
    finally { setLoadingJD(false); }
  };

  const generateCoverLetter = async () => {
    setLoadingCover(true);
    try {
      const res = await aiAPI.generateCoverLetter({
        name: content?.personal?.name,
        jobRole: content?.personal?.jobTitle,
        company,
        skills: [...(content?.skills?.technical || [])],
        resumeSummary: content?.summary,
        jobDescription: jd,
      });
      setCoverLetter(res.data.coverLetter);
      toast.success('Cover letter generated! ✨');
    } catch { toast.error('Generation failed'); }
    finally { setLoadingCover(false); }
  };

  const jdScore = jdResult?.score || 0;
  const jdColor = jdScore >= 80 ? '#10b981' : jdScore >= 60 ? '#f59e0b' : '#ef4444';

  const Section = ({ id, title, icon: Icon, children }: { id: string; title: string; icon: React.ElementType; children: React.ReactNode }) => (
    <div style={{ marginBottom: 12, border: '1px solid hsl(var(--border))', borderRadius: 12, overflow: 'hidden' }}>
      <button onClick={() => setOpenSection(openSection === id ? '' : id)}
        style={{ width: '100%', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10, background: openSection === id ? 'hsl(var(--primary) / 0.05)' : 'hsl(var(--surface))', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#6366f122,#9333ea22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={15} color="#6366f1" />
        </div>
        <span style={{ flex: 1, fontWeight: 600, fontSize: '0.875rem' }}>{title}</span>
        {openSection === id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>
      {openSection === id && <div style={{ padding: '0 16px 16px', borderTop: '1px solid hsl(var(--border))' }}>{children}</div>}
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={18} color="#6366f1" /> AI Tools
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Powered by Google Gemini AI</p>
      </div>

      {/* ── Resume Completeness Score ── */}
      <Section id="score" title="Resume Completeness Score" icon={CheckSquare}>
        <div style={{ paddingTop: 14 }}>
          {/* Score Ring */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14, padding: '14px 16px', background: `${scoreColor}0d`, border: `1px solid ${scoreColor}33`, borderRadius: 10 }}>
            <div style={{ position: 'relative', width: 64, height: 64, flexShrink: 0 }}>
              <svg width="64" height="64" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="26" fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
                <circle cx="32" cy="32" r="26" fill="none" stroke={scoreColor} strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 26}`}
                  strokeDashoffset={`${2 * Math.PI * 26 * (1 - completionPct / 100)}`}
                  strokeLinecap="round" transform="rotate(-90 32 32)" style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 800, color: scoreColor }}>
                {completionPct}%
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: scoreColor }}>{scoreLabel}</div>
              <div style={{ fontSize: '0.78rem', color: 'hsl(var(--text-secondary))' }}>{completedCount}/{checks.length} sections complete</div>
              <div style={{ fontSize: '0.72rem', color: 'hsl(var(--text-muted))', marginTop: 2 }}>
                {completionPct < 80 ? `${8 - completedCount} more to reach Strong` : 'Your resume is well-structured!'}
              </div>
            </div>
          </div>
          {/* Checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {checks.map((check, i) => (
              <button key={i} onClick={() => !check.done && onTabChange(check.tab)}
                style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 10px', borderRadius: 8, background: check.done ? '#10b98108' : 'hsl(var(--surface-2))', border: `1px solid ${check.done ? '#10b98133' : 'hsl(var(--border))'}`, cursor: check.done ? 'default' : 'pointer', textAlign: 'left', transition: 'all 0.15s' }}>
                {check.done
                  ? <CheckSquare size={14} color="#10b981" />
                  : <Square size={14} color="hsl(var(--text-muted))" />}
                <span style={{ fontSize: '0.78rem', color: check.done ? '#10b981' : 'hsl(var(--text-secondary))', fontWeight: check.done ? 600 : 400 }}>
                  {check.label}
                </span>
                {!check.done && <AlertCircle size={11} color="#f59e0b" style={{ marginLeft: 'auto' }} />}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Summary generator */}
      <Section id="summary" title="Generate Professional Summary" icon={Wand2}>
        <div style={{ paddingTop: 14 }}>
          <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))', marginBottom: 14, lineHeight: 1.6 }}>
            AI will create a tailored summary based on your name, job title, skills, and experience already entered.
          </p>
          <div style={{ padding: '12px 14px', background: 'hsl(var(--surface-2))', borderRadius: 8, marginBottom: 14, fontSize: '0.78rem', color: 'hsl(var(--text-muted))' }}>
            <strong style={{ color: 'hsl(var(--text-secondary))' }}>Based on:</strong><br />
            Role: {content?.personal?.jobTitle || 'Not set'} · Skills: {(content?.skills?.technical || []).slice(0, 3).join(', ') || 'Not set'}
          </div>
          <button onClick={generateSummary} disabled={loadingSummary} className="btn btn-primary" style={{ width: '100%' }}>
            {loadingSummary ? <><span className="ai-loading"><span /><span /><span /></span> Generating...</> : <><Sparkles size={15} /> Generate Summary</>}
          </button>
        </div>
      </Section>

      {/* ATS Analyzer */}
      <Section id="ats" title="ATS Job Match Analyzer" icon={BarChart3}>
        <div style={{ paddingTop: 14 }}>
          {jdResult && (
            <div style={{ marginBottom: 16, padding: '16px', background: `${jdColor}0d`, border: `1px solid ${jdColor}33`, borderRadius: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>ATS Match Score</span>
                <span style={{ fontSize: '1.8rem', fontWeight: 900, color: jdColor }}>{jdScore}%</span>
              </div>
              <div className="progress-bar" style={{ marginBottom: 12 }}>
                <div className="progress-fill" style={{ width: `${jdScore}%`, background: `linear-gradient(90deg, ${jdColor}, ${jdColor}bb)` }} />
              </div>
              {jdResult.matchedSkills.length > 0 && (
                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#10b981', marginBottom: 4 }}>✓ MATCHED SKILLS</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {jdResult.matchedSkills.map(s => <span key={s} className="badge badge-success" style={{ fontSize: '0.68rem' }}>{s}</span>)}
                  </div>
                </div>
              )}
              {jdResult.missingSkills.length > 0 && (
                <div style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#ef4444', marginBottom: 4 }}>✗ MISSING SKILLS</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {jdResult.missingSkills.map(s => <span key={s} className="badge badge-danger" style={{ fontSize: '0.68rem' }}>{s}</span>)}
                  </div>
                </div>
              )}
              {jdResult.suggestions.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#f59e0b', marginBottom: 4 }}>💡 SUGGESTIONS</div>
                  {jdResult.suggestions.map((s, i) => <div key={i} style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', marginBottom: 3 }}>• {s}</div>)}
                </div>
              )}
            </div>
          )}
          <label className="label">Paste Job Description</label>
          <textarea className="input" rows={6} placeholder="Paste the job description here..." value={jd} onChange={e => setJd(e.target.value)} style={{ fontSize: '0.82rem', marginBottom: 10 }} />
          <button onClick={analyzeJD} disabled={loadingJD} className="btn btn-primary" style={{ width: '100%' }}>
            {loadingJD ? <><span className="ai-loading"><span /><span /><span /></span> Analyzing...</> : <><BarChart3 size={15} /> Analyze Match</>}
          </button>
        </div>
      </Section>

      {/* Cover Letter */}
      <Section id="cover" title="AI Cover Letter Generator" icon={FileText}>
        <div style={{ paddingTop: 14 }}>
          <label className="label">Target Company</label>
          <input type="text" className="input" placeholder="Google, Microsoft, Startup..." value={company} onChange={e => setCompany(e.target.value)} style={{ marginBottom: 10, fontSize: '0.85rem' }} />
          <button onClick={generateCoverLetter} disabled={loadingCover} className="btn btn-primary" style={{ width: '100%', marginBottom: 12 }}>
            {loadingCover ? 'Generating...' : <><Sparkles size={15} /> Generate Cover Letter</>}
          </button>
          {coverLetter && (
            <div>
              <textarea className="input" rows={10} value={coverLetter} onChange={e => setCoverLetter(e.target.value)} style={{ fontSize: '0.78rem', fontFamily: 'inherit' }} />
              <button onClick={() => { navigator.clipboard.writeText(coverLetter); toast.success('Copied!'); }} className="btn btn-secondary btn-sm" style={{ marginTop: 8 }}>
                Copy to Clipboard
              </button>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
