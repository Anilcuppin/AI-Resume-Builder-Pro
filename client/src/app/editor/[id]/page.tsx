'use client';
import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Sparkles, Eye, EyeOff, Download, FileText } from 'lucide-react';
import { resumeAPI } from '@/lib/api';
import { useResumeStore } from '@/lib/store';
import toast from 'react-hot-toast';
import PersonalForm from '@/components/editor/PersonalForm';
import SummaryForm from '@/components/editor/SummaryForm';
import ExperienceForm from '@/components/editor/ExperienceForm';
import EducationForm from '@/components/editor/EducationForm';
import SkillsForm from '@/components/editor/SkillsForm';
import ProjectsForm from '@/components/editor/ProjectsForm';
import AIPanel from '@/components/editor/AIPanel';
import ResumePreview from '@/components/preview/ResumePreview';

const TABS = ['Personal', 'Summary', 'Experience', 'Education', 'Skills', 'Projects', 'AI Tools'];

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { currentResume, setCurrentResume, isSaving, setSaving } = useResumeStore();
  const [activeTab, setActiveTab] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await resumeAPI.getOne(id);
        setCurrentResume(res.data.resume);
      } catch {
        toast.error('Resume not found');
        router.push('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleSave = useCallback(async () => {
    if (!currentResume) return;
    setSaving(true);
    try {
      await resumeAPI.update(id, { content: currentResume.content, title: currentResume.title, template: currentResume.template });
      toast.success('Saved! ✓');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  }, [currentResume, id]);

  // Auto-save every 30s
  useEffect(() => {
    const timer = setInterval(handleSave, 30000);
    return () => clearInterval(timer);
  }, [handleSave]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsl(var(--bg))' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="ai-loading" style={{ justifyContent: 'center', marginBottom: 16 }}><span /><span /><span /></div>
          <p style={{ color: 'hsl(var(--text-muted))' }}>Loading resume...</p>
        </div>
      </div>
    );
  }

  if (!currentResume) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'hsl(var(--bg))', display: 'flex', flexDirection: 'column' }}>
      {/* ── Top bar ── */}
      <header style={{ background: 'hsl(var(--surface))', borderBottom: '1px solid hsl(var(--border))', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 50 }}>
        <button onClick={() => router.push('/dashboard')} className="btn btn-ghost btn-sm" style={{ gap: 6 }}>
          <ArrowLeft size={15} /> Dashboard
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <input value={currentResume.title} onChange={e => useResumeStore.getState().updateCurrentResume({ title: e.target.value })}
            style={{ background: 'none', border: 'none', outline: 'none', fontWeight: 700, fontSize: '1rem', color: 'hsl(var(--text-primary))', width: '100%', maxWidth: 300 }} />
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => setShowPreview(!showPreview)} className="btn btn-secondary btn-sm">
            {showPreview ? <><EyeOff size={14} /> Hide Preview</> : <><Eye size={14} /> Preview</>}
          </button>
          <button onClick={() => router.push(`/export/${id}`)} className="btn btn-secondary btn-sm">
            <Download size={14} /> Export
          </button>
          <button id="save-resume-btn" onClick={handleSave} className="btn btn-primary btn-sm" disabled={isSaving}>
            <Save size={14} /> {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </header>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* ── Left: Editor panel ── */}
        <div style={{ width: showPreview ? '45%' : '100%', display: 'flex', flexDirection: 'column', borderRight: '1px solid hsl(var(--border))', transition: 'width 0.3s ease', overflow: 'hidden' }}>
          {/* Tab nav */}
          <div style={{ padding: '12px 16px', borderBottom: '1px solid hsl(var(--border))', background: 'hsl(var(--surface))' }}>
            <div style={{ display: 'flex', gap: 4, overflowX: 'auto', scrollbarWidth: 'none' }}>
              {TABS.map((tab, i) => (
                <button key={tab} onClick={() => setActiveTab(i)}
                  style={{ padding: '6px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: activeTab === i ? 700 : 500, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', background: activeTab === i ? 'linear-gradient(135deg,#6366f1,#9333ea)' : 'hsl(var(--surface-2))', color: activeTab === i ? 'white' : 'hsl(var(--text-secondary))' }}>
                  {tab === 'AI Tools' && <Sparkles size={11} style={{ marginRight: 4 }} />}{tab}
                </button>
              ))}
            </div>
          </div>
          {/* Form content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px' }}>
            <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
              {activeTab === 0 && <PersonalForm />}
              {activeTab === 1 && <SummaryForm />}
              {activeTab === 2 && <ExperienceForm />}
              {activeTab === 3 && <EducationForm />}
              {activeTab === 4 && <SkillsForm />}
              {activeTab === 5 && <ProjectsForm />}
              {activeTab === 6 && <AIPanel onTabChange={setActiveTab} />}
            </motion.div>
          </div>
        </div>

        {/* ── Right: Live Preview ── */}
        {showPreview && (
          <div style={{ flex: 1, overflowY: 'auto', background: 'hsl(var(--surface-2))', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, width: '100%', maxWidth: 700 }}>
              <FileText size={15} color="#6366f1" />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'hsl(var(--text-secondary))' }}>Live Preview</span>
              <div style={{ flex: 1 }} />
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {(['modern', 'ats', 'creative', 'corporate', 'minimal', 'executive', 'techdark'] as const).map(t => (
                  <button key={t} onClick={() => useResumeStore.getState().updateCurrentResume({ template: t })}
                    style={{ padding: '4px 10px', borderRadius: 6, fontSize: '0.7rem', fontWeight: 600, border: `1px solid ${currentResume.template === t ? '#6366f1' : 'hsl(var(--border))'}`, background: currentResume.template === t ? '#6366f122' : 'hsl(var(--surface))', color: currentResume.template === t ? '#6366f1' : 'hsl(var(--text-muted))', cursor: 'pointer', textTransform: 'capitalize' }}>
                    {t === 'ats' ? 'ATS' : t === 'techdark' ? 'Tech' : t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ width: '100%', maxWidth: 700, transformOrigin: 'top center' }}>
              <ResumePreview resume={currentResume} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
