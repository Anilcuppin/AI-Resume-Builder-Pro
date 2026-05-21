'use client';
import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResumeStore } from '@/lib/store';

interface Education { institution: string; degree: string; field: string; startYear: string; endYear: string; gpa: string; }
const empty = (): Education => ({ institution: '', degree: '', field: '', startYear: '', endYear: '', gpa: '' });

export default function EducationForm() {
  const { currentResume, updateContent } = useResumeStore();
  const education: Education[] = currentResume?.content?.education || [];
  const [open, setOpen] = useState<number | null>(0);

  const update = (list: Education[]) => updateContent('education', list);
  const add = () => { update([...education, empty()]); setOpen(education.length); };
  const remove = (i: number) => { const l = [...education]; l.splice(i, 1); update(l); };
  const updateField = (i: number, f: string, v: string) => { const l = [...education]; (l[i] as Record<string, string>)[f] = v; update(l); };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div><h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 2 }}>Education</h2>
          <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Degrees, certifications, courses</p></div>
        <button onClick={add} className="btn btn-primary btn-sm"><Plus size={14} /> Add</button>
      </div>
      {education.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', background: 'hsl(var(--surface-2))', borderRadius: 12, border: '1px dashed hsl(var(--border))' }}>
          <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>No education added yet</p>
          <button onClick={add} className="btn btn-primary btn-sm" style={{ marginTop: 12 }}><Plus size={13} /> Add Education</button>
        </div>
      )}
      <AnimatePresence>
        {education.map((edu, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}
            style={{ marginBottom: 12, background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 12, overflow: 'hidden' }}>
            <div onClick={() => setOpen(open === i ? null : i)} style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{edu.degree || 'Degree'} {edu.field && `in ${edu.field}`}</div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{edu.institution || 'Institution'}</div>
              </div>
              <button onClick={e => { e.stopPropagation(); remove(i); }} className="btn btn-ghost btn-icon" style={{ width: 28, height: 28, padding: 4 }}><Trash2 size={13} /></button>
              {open === i ? <ChevronUp size={16} color="hsl(var(--text-muted))" /> : <ChevronDown size={16} color="hsl(var(--text-muted))" />}
            </div>
            {open === i && (
              <div style={{ padding: '0 16px 16px', borderTop: '1px solid hsl(var(--border))' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
                  {[['institution', 'Institution', 'MIT', 'span 2'], ['degree', 'Degree', 'B.Tech / M.Tech', ''], ['field', 'Field of Study', 'Computer Science', ''], ['startYear', 'Start Year', '2020', ''], ['endYear', 'End Year', '2024', ''], ['gpa', 'GPA / Percentage', '8.5 / 10', '']].map(([f, l, p, s]) => (
                    <div key={f} style={{ gridColumn: s || undefined }}>
                      <label className="label">{l}</label>
                      <input type="text" className="input" placeholder={p} value={(edu as Record<string, string>)[f] || ''}
                        onChange={e => updateField(i, f, e.target.value)} style={{ fontSize: '0.85rem' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
