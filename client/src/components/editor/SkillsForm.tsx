'use client';
import { useState } from 'react';
import { Plus, X, Sparkles, CheckCircle } from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { aiAPI } from '@/lib/api';
import toast from 'react-hot-toast';

export default function SkillsForm() {
  const { currentResume, updateContent } = useResumeStore();
  const skills = currentResume?.content?.skills || { technical: [], soft: [], tools: [] };
  const [inputs, setInputs] = useState({ technical: '', soft: '', tools: '' });
  const [suggesting, setSuggesting] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const addSkill = (cat: 'technical' | 'soft' | 'tools') => {
    const val = inputs[cat].trim();
    if (!val) return;
    const updated = { ...skills, [cat]: [...(skills[cat] || []), val] };
    updateContent('skills', updated);
    setInputs(p => ({ ...p, [cat]: '' }));
  };

  const removeSkill = (cat: 'technical' | 'soft' | 'tools', idx: number) => {
    const updated = { ...skills, [cat]: skills[cat].filter((_: string, i: number) => i !== idx) };
    updateContent('skills', updated);
  };

  const addSuggested = (skill: string) => {
    const existing = (skills.technical || []).map((s: string) => s.toLowerCase());
    if (existing.includes(skill.toLowerCase())) {
      toast('Already in your skills!');
      return;
    }
    updateContent('skills', { ...skills, technical: [...(skills.technical || []), skill] });
    setSuggestions(prev => prev.filter(s => s !== skill));
    toast.success(`Added "${skill}" ✓`);
  };

  const addAllSuggested = () => {
    const existing = (skills.technical || []).map((s: string) => s.toLowerCase());
    const toAdd = suggestions.filter(s => !existing.includes(s.toLowerCase()));
    updateContent('skills', { ...skills, technical: [...(skills.technical || []), ...toAdd] });
    setSuggestions([]);
    toast.success(`Added ${toAdd.length} skills! ✨`);
  };

  const suggestSkills = async () => {
    setSuggesting(true);
    setSuggestions([]);
    try {
      const jobRole = currentResume?.content?.personal?.jobTitle || 'Software Engineer';
      const res = await aiAPI.suggestSkills({ currentSkills: skills.technical, jobRole });
      const suggested: string[] = res.data.suggestedSkills || [];
      const existing = (skills.technical || []).map((s: string) => s.toLowerCase());
      const newSkills = suggested.filter(s => !existing.includes(s.toLowerCase()));
      setSuggestions(newSkills.slice(0, 8));
      toast.success(`${newSkills.length} skills suggested! Click to add.`);
    } catch { toast.error('Suggestion failed'); }
    finally { setSuggesting(false); }
  };

  const categories = [
    { key: 'technical' as const, label: 'Technical Skills', placeholder: 'e.g. React, Node.js, Python', color: '#6366f1' },
    { key: 'tools' as const, label: 'Tools & Technologies', placeholder: 'e.g. Docker, Git, AWS', color: '#10b981' },
    { key: 'soft' as const, label: 'Soft Skills', placeholder: 'e.g. Leadership, Communication', color: '#f59e0b' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 2 }}>Skills</h2>
          <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Add skills relevant to your target role</p>
        </div>
        <button onClick={suggestSkills} disabled={suggesting} className="btn btn-sm"
          style={{ background: 'linear-gradient(135deg,#6366f1,#9333ea)', color: 'white', fontSize: '0.78rem' }}>
          {suggesting ? 'Analyzing...' : <><Sparkles size={12} /> AI Suggest</>}
        </button>
      </div>

      {/* ── AI Suggestion Pills ── */}
      {suggestions.length > 0 && (
        <div style={{ marginBottom: 20, padding: 16, background: 'hsl(var(--primary) / 0.06)', borderRadius: 12, border: '1px solid hsl(var(--primary) / 0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'hsl(var(--primary))' }}>
              <Sparkles size={13} style={{ display: 'inline', marginRight: 5 }} />
              AI Suggested Skills — click to add
            </span>
            <button onClick={addAllSuggested} className="btn btn-sm btn-primary" style={{ fontSize: '0.72rem' }}>
              <CheckCircle size={11} /> Add All
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {suggestions.map(skill => (
              <button key={skill} onClick={() => addSuggested(skill)}
                style={{
                  padding: '5px 12px', borderRadius: 99, fontSize: '0.78rem', fontWeight: 600,
                  border: '1px dashed #6366f1', background: 'transparent', color: '#6366f1',
                  cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 5
                }}
                onMouseEnter={e => { (e.target as HTMLButtonElement).style.background = '#6366f1'; (e.target as HTMLButtonElement).style.color = 'white'; }}
                onMouseLeave={e => { (e.target as HTMLButtonElement).style.background = 'transparent'; (e.target as HTMLButtonElement).style.color = '#6366f1'; }}
              >
                <Plus size={11} /> {skill}
              </button>
            ))}
          </div>
        </div>
      )}

      {categories.map(cat => (
        <div key={cat.key} style={{ marginBottom: 24, padding: 16, background: 'hsl(var(--surface-2))', borderRadius: 12, border: '1px solid hsl(var(--border))' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 10, display: 'block', color: cat.color }}>{cat.label}</label>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            <input type="text" className="input" placeholder={cat.placeholder} value={inputs[cat.key]}
              onChange={e => setInputs(p => ({ ...p, [cat.key]: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && addSkill(cat.key)}
              style={{ fontSize: '0.85rem' }} />
            <button onClick={() => addSkill(cat.key)} className="btn btn-primary btn-icon" style={{ flexShrink: 0 }}><Plus size={16} /></button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {(skills[cat.key] || []).map((skill: string, i: number) => (
              <div key={i} className="pill" style={{ borderColor: `${cat.color}44`, color: cat.color, background: `${cat.color}10` }}>
                {skill}
                <button onClick={() => removeSkill(cat.key, i)} className="pill-remove"><X size={11} /></button>
              </div>
            ))}
            {(skills[cat.key] || []).length === 0 && (
              <span style={{ fontSize: '0.78rem', color: 'hsl(var(--text-muted))' }}>No {cat.label.toLowerCase()} added yet</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
