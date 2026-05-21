'use client';
import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useResumeStore } from '@/lib/store';

interface Project { name: string; description: string; tech: string[]; link: string; github: string; }
const empty = (): Project => ({ name: '', description: '', tech: [], link: '', github: '' });

export default function ProjectsForm() {
  const { currentResume, updateContent } = useResumeStore();
  const projects: Project[] = currentResume?.content?.projects || [];
  const [open, setOpen] = useState<number | null>(0);
  const [techInput, setTechInput] = useState<Record<number, string>>({});

  const update = (list: Project[]) => updateContent('projects', list);
  const add = () => { update([...projects, empty()]); setOpen(projects.length); };
  const remove = (i: number) => { const l = [...projects]; l.splice(i, 1); update(l); };
  const updateField = (i: number, f: string, v: string) => { const l = [...projects]; (l[i] as Record<string, string | string[]>)[f] = v; update(l); };
  const addTech = (i: number) => {
    const val = (techInput[i] || '').trim();
    if (!val) return;
    const l = [...projects]; l[i].tech = [...l[i].tech, val]; update(l);
    setTechInput(p => ({ ...p, [i]: '' }));
  };
  const removeTech = (pi: number, ti: number) => { const l = [...projects]; l[pi].tech = l[pi].tech.filter((_, j) => j !== ti); update(l); };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div><h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 2 }}>Projects</h2>
          <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Showcase your work</p></div>
        <button onClick={add} className="btn btn-primary btn-sm"><Plus size={14} /> Add</button>
      </div>
      {projects.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', background: 'hsl(var(--surface-2))', borderRadius: 12, border: '1px dashed hsl(var(--border))' }}>
          <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>No projects added yet</p>
          <button onClick={add} className="btn btn-primary btn-sm" style={{ marginTop: 12 }}><Plus size={13} /> Add Project</button>
        </div>
      )}
      <AnimatePresence>
        {projects.map((proj, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}
            style={{ marginBottom: 12, background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 12, overflow: 'hidden' }}>
            <div onClick={() => setOpen(open === i ? null : i)} style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', cursor: 'pointer' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{proj.name || 'New Project'}</div>
                <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{proj.tech.join(', ') || 'No tech added'}</div>
              </div>
              <button onClick={e => { e.stopPropagation(); remove(i); }} className="btn btn-ghost btn-icon" style={{ width: 28, height: 28, padding: 4 }}><Trash2 size={13} /></button>
              {open === i ? <ChevronUp size={16} color="hsl(var(--text-muted))" /> : <ChevronDown size={16} color="hsl(var(--text-muted))" />}
            </div>
            {open === i && (
              <div style={{ padding: '0 16px 16px', borderTop: '1px solid hsl(var(--border))' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
                  {[['name', 'Project Name', 'AI Resume Builder', 'span 2'], ['description', 'Description', 'Brief description...', 'span 2'], ['link', 'Live Link', 'https://project.com', ''], ['github', 'GitHub Link', 'https://github.com/...', '']].map(([f, l, p, s]) => (
                    <div key={f} style={{ gridColumn: s || undefined }}>
                      <label className="label">{l}</label>
                      {f === 'description'
                        ? <textarea className="input" placeholder={p} value={proj.description} onChange={e => updateField(i, 'description', e.target.value)} rows={2} style={{ fontSize: '0.85rem' }} />
                        : <input type="text" className="input" placeholder={p} value={(proj as Record<string, string>)[f] || ''} onChange={e => updateField(i, f, e.target.value)} style={{ fontSize: '0.85rem' }} />}
                    </div>
                  ))}
                  <div style={{ gridColumn: 'span 2' }}>
                    <label className="label">Technologies Used</label>
                    <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                      <input type="text" className="input" placeholder="Add technology..." value={techInput[i] || ''}
                        onChange={e => setTechInput(p => ({ ...p, [i]: e.target.value }))}
                        onKeyDown={e => e.key === 'Enter' && addTech(i)} style={{ fontSize: '0.85rem' }} />
                      <button onClick={() => addTech(i)} className="btn btn-primary btn-icon" style={{ flexShrink: 0 }}><Plus size={15} /></button>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {proj.tech.map((t, ti) => (
                        <div key={ti} className="pill"><span>{t}</span><button onClick={() => removeTech(i, ti)} className="pill-remove"><X size={10} /></button></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
