'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp, Sparkles, Wand2 } from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { aiAPI } from '@/lib/api';
import toast from 'react-hot-toast';

interface Experience {
  _id?: string; company: string; role: string; location: string;
  startDate: string; endDate: string; current: boolean; bullets: string[];
}

const empty = (): Experience => ({ company: '', role: '', location: '', startDate: '', endDate: '', current: false, bullets: [''] });

export default function ExperienceForm() {
  const { currentResume, updateContent } = useResumeStore();
  const experiences: Experience[] = currentResume?.content?.experience || [];
  const [open, setOpen] = useState<number | null>(0);
  const [loading, setLoading] = useState<number | null>(null);
  const [enhancing, setEnhancing] = useState<string | null>(null); // "expIdx-bulletIdx"

  const update = (list: Experience[]) => updateContent('experience', list);

  const add = () => { update([...experiences, empty()]); setOpen(experiences.length); };
  const remove = (i: number) => { const l = [...experiences]; l.splice(i, 1); update(l); };
  const updateField = (i: number, field: keyof Experience, val: unknown) => {
    const l = [...experiences]; (l[i] as Record<string, unknown>)[field] = val; update(l);
  };
  const updateBullet = (ei: number, bi: number, val: string) => {
    const l = [...experiences]; l[ei].bullets[bi] = val; update(l);
  };
  const addBullet = (ei: number) => { const l = [...experiences]; l[ei].bullets.push(''); update(l); };
  const removeBullet = (ei: number, bi: number) => { const l = [...experiences]; l[ei].bullets.splice(bi, 1); update(l); };

  const generateBullets = async (i: number) => {
    const exp = experiences[i];
    setLoading(i);
    try {
      const skills = currentResume?.content?.skills?.technical || [];
      const res = await aiAPI.generateBullets({ role: exp.role, company: exp.company, responsibilities: exp.bullets.join(', '), skills });
      const l = [...experiences]; l[i].bullets = res.data.bullets; update(l);
      toast.success('AI bullets generated! ✨');
    } catch { toast.error('AI generation failed'); }
    finally { setLoading(null); }
  };

  const enhanceBullet = async (ei: number, bi: number) => {
    const text = experiences[ei].bullets[bi];
    if (!text.trim()) return toast.error('Write something first');
    const key = `${ei}-${bi}`;
    setEnhancing(key);
    try {
      const res = await aiAPI.improveText({ text, type: 'bullet' });
      updateBullet(ei, bi, res.data.improved);
      toast.success('Bullet enhanced! ✨');
    } catch { toast.error('Enhancement failed'); }
    finally { setEnhancing(null); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 2 }}>Work Experience</h2>
          <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Add your work history</p>
        </div>
        <button onClick={add} className="btn btn-primary btn-sm"><Plus size={14} /> Add</button>
      </div>

      {experiences.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', background: 'hsl(var(--surface-2))', borderRadius: 12, border: '1px dashed hsl(var(--border))' }}>
          <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>No experience added yet</p>
          <button onClick={add} className="btn btn-primary btn-sm" style={{ marginTop: 12 }}><Plus size={13} /> Add Experience</button>
        </div>
      )}

      <AnimatePresence>
        {experiences.map((exp, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}
            style={{ marginBottom: 12, background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 12, overflow: 'hidden' }}>
            <div onClick={() => setOpen(open === i ? null : i)}
              style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer', background: open === i ? 'hsl(var(--primary) / 0.04)' : undefined }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{exp.role || 'New Position'}</div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{exp.company || 'Company name'}</div>
              </div>
              <button onClick={e => { e.stopPropagation(); remove(i); }} className="btn btn-ghost btn-icon" style={{ width: 28, height: 28, padding: 4 }}><Trash2 size={13} /></button>
              {open === i ? <ChevronUp size={16} color="hsl(var(--text-muted))" /> : <ChevronDown size={16} color="hsl(var(--text-muted))" />}
            </div>
            {open === i && (
              <div style={{ padding: '0 16px 16px', borderTop: '1px solid hsl(var(--border))' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
                  {[['role', 'Job Title', 'Software Engineer'], ['company', 'Company', 'Google'], ['location', 'Location', 'Bangalore, India'], ['startDate', 'Start Date', 'Jan 2022'], ['endDate', 'End Date', 'Present']].map(([f, l, pl]) => (
                    <div key={f}>
                      <label className="label">{l}</label>
                      <input type="text" className="input" placeholder={pl} value={(exp as Record<string, string>)[f] || ''}
                        onChange={e => updateField(i, f as keyof Experience, e.target.value)} style={{ fontSize: '0.85rem' }} />
                    </div>
                  ))}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 20 }}>
                    <input type="checkbox" id={`curr-${i}`} checked={exp.current} onChange={e => updateField(i, 'current', e.target.checked)} />
                    <label htmlFor={`curr-${i}`} style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))' }}>Currently working here</label>
                  </div>
                </div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <label className="label" style={{ marginBottom: 0 }}>Responsibilities & Achievements</label>
                    <button onClick={() => generateBullets(i)} className="btn btn-sm"
                      style={{ background: 'linear-gradient(135deg,#6366f1,#9333ea)', color: 'white', fontSize: '0.72rem' }} disabled={loading === i}>
                      {loading === i ? <><span className="ai-loading"><span /><span /><span /></span> Generating...</> : <><Sparkles size={11} /> AI Generate All</>}
                    </button>
                  </div>
                  {exp.bullets.map((b, bi) => (
                    <div key={bi} style={{ display: 'flex', gap: 6, marginBottom: 6, alignItems: 'center' }}>
                      <span style={{ color: 'hsl(var(--text-muted))', fontSize: '1rem', flexShrink: 0, marginTop: 1 }}>•</span>
                      <input type="text" className="input" placeholder="Describe your achievement..." value={b}
                        onChange={e => updateBullet(i, bi, e.target.value)} style={{ fontSize: '0.83rem', flex: 1 }} />
                      <button
                        title="✨ AI Enhance this bullet"
                        onClick={() => enhanceBullet(i, bi)}
                        disabled={enhancing === `${i}-${bi}`}
                        className="btn btn-ghost btn-icon"
                        style={{ width: 32, height: 38, padding: 6, flexShrink: 0, color: '#9333ea' }}
                      >
                        {enhancing === `${i}-${bi}` ? <span className="ai-loading"><span /><span /></span> : <Wand2 size={13} />}
                      </button>
                      <button onClick={() => removeBullet(i, bi)} className="btn btn-ghost btn-icon" style={{ width: 32, height: 38, padding: 6, flexShrink: 0 }}><Trash2 size={12} /></button>
                    </div>
                  ))}
                  <button onClick={() => addBullet(i)} className="btn btn-secondary btn-sm" style={{ marginTop: 4 }}><Plus size={12} /> Add Bullet</button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
