'use client';
import type { Resume } from '@/lib/store';

interface Props { resume: Resume; }

export default function CorporateTemplate({ resume }: Props) {
  const c = resume.content || {};
  const p = c.personal || {};

  return (
    <div style={{ background: 'white', fontFamily: "'Georgia', serif", color: '#1a1a2e', minHeight: '297mm', fontSize: '11px' }} id="resume-preview">
      {/* Navy header */}
      <div style={{ background: '#1e3a5f', padding: '28px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'white', letterSpacing: '1px' }}>{p.name || 'Your Name'}</div>
          <div style={{ fontSize: '12px', color: '#93c5fd', marginTop: '4px', fontStyle: 'italic' }}>{p.jobTitle || 'Job Title'}</div>
        </div>
        <div style={{ textAlign: 'right', fontSize: '9.5px', color: '#bfdbfe' }}>
          {[p.email, p.phone, p.location].filter(Boolean).map((v, i) => <div key={i}>{v}</div>)}
          {[p.linkedin && 'LinkedIn', p.github && 'GitHub', p.website && 'Portfolio'].filter(Boolean).map((v, i) => <div key={i}>{v}</div>)}
        </div>
      </div>
      <div style={{ height: '4px', background: 'linear-gradient(90deg, #3b82f6, #1d4ed8)' }} />

      <div style={{ padding: '24px 36px' }}>
        {c.summary && (
          <div style={{ marginBottom: '18px', padding: '12px 16px', background: '#eff6ff', borderLeft: '4px solid #1e3a5f' }}>
            <div style={{ fontWeight: 700, fontSize: '9px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1e3a5f', marginBottom: '6px' }}>Executive Summary</div>
            <p style={{ fontSize: '10.5px', color: '#334155', lineHeight: 1.65 }}>{c.summary}</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '24px' }}>
          <div>
            {(c.experience || []).length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1e3a5f', borderBottom: '1px solid #bfdbfe', paddingBottom: '4px', marginBottom: '10px' }}>Professional Experience</div>
                {c.experience.map((exp: { role?: string; company?: string; location?: string; startDate?: string; endDate?: string; current?: boolean; bullets?: string[] }, i: number) => (
                  <div key={i} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '12px', color: '#1e3a5f' }}>{exp.role}</div>
                        <div style={{ fontSize: '10.5px', color: '#3b82f6', fontStyle: 'italic' }}>{exp.company}{exp.location && `, ${exp.location}`}</div>
                      </div>
                      <div style={{ fontSize: '9.5px', color: '#64748b', whiteSpace: 'nowrap' }}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</div>
                    </div>
                    {(exp.bullets || []).filter(Boolean).map((b: string, bi: number) => (
                      <div key={bi} style={{ fontSize: '10.5px', color: '#334155', marginTop: '3px', paddingLeft: '12px', position: 'relative' }}>
                        <span style={{ position: 'absolute', left: 0, color: '#1e3a5f' }}>•</span>{b}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
            {(c.projects || []).length > 0 && (
              <div>
                <div style={{ fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1e3a5f', borderBottom: '1px solid #bfdbfe', paddingBottom: '4px', marginBottom: '10px' }}>Key Projects</div>
                {c.projects.map((proj: { name?: string; tech?: string[]; description?: string }, i: number) => (
                  <div key={i} style={{ marginBottom: '8px' }}>
                    <span style={{ fontWeight: 700, fontSize: '10.5px' }}>{proj.name}</span>
                    {(proj.tech || []).length > 0 && <span style={{ fontSize: '9.5px', color: '#64748b' }}> ({proj.tech!.join(', ')})</span>}
                    {proj.description && <div style={{ fontSize: '10px', color: '#475569', paddingLeft: '12px' }}>• {proj.description}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {(c.education || []).length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1e3a5f', borderBottom: '1px solid #bfdbfe', paddingBottom: '4px', marginBottom: '10px' }}>Education</div>
                {c.education.map((edu: { degree?: string; field?: string; institution?: string; endYear?: string; gpa?: string }, i: number) => (
                  <div key={i} style={{ marginBottom: '10px' }}>
                    <div style={{ fontWeight: 700, fontSize: '11px' }}>{edu.degree} {edu.field && `in ${edu.field}`}</div>
                    <div style={{ fontSize: '10px', color: '#3b82f6' }}>{edu.institution}</div>
                    <div style={{ fontSize: '9.5px', color: '#64748b' }}>{edu.endYear} {edu.gpa && `· GPA: ${edu.gpa}`}</div>
                  </div>
                ))}
              </div>
            )}
            {(c.skills?.technical?.length > 0 || c.skills?.tools?.length > 0) && (
              <div>
                <div style={{ fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#1e3a5f', borderBottom: '1px solid #bfdbfe', paddingBottom: '4px', marginBottom: '10px' }}>Core Competencies</div>
                {[...( c.skills.technical || []), ...(c.skills.tools || [])].map((s: string, i: number) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#1e3a5f', flexShrink: 0 }} />
                    <span style={{ fontSize: '10px', color: '#334155' }}>{s}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
