'use client';
import type { Resume } from '@/lib/store';

interface Props { resume: Resume; }

export default function ATSTemplate({ resume }: Props) {
  const c = resume.content || {};
  const p = c.personal || {};
  const contacts = [p.email, p.phone, p.location, p.linkedin, p.github].filter(Boolean).join(' | ');

  const S = {
    page: { background: 'white', fontFamily: "'Arial', sans-serif", color: '#111', minHeight: '297mm', padding: '28px 36px', fontSize: '11px', lineHeight: 1.5 } as React.CSSProperties,
    name: { fontSize: '22px', fontWeight: 900, textAlign: 'center' as const, marginBottom: '3px' },
    contact: { textAlign: 'center' as const, fontSize: '9.5px', color: '#333', marginBottom: '16px' },
    sectionTitle: { fontSize: '11px', fontWeight: 900, textTransform: 'uppercase' as const, letterSpacing: '1px', borderBottom: '2px solid #111', paddingBottom: '2px', marginBottom: '8px', marginTop: '16px' },
    company: { fontWeight: 700 }, role: { fontWeight: 600 }, date: { fontSize: '10px', color: '#555' },
    bullet: { marginBottom: '3px', paddingLeft: '14px', position: 'relative' as const, fontSize: '10.5px' },
  };

  return (
    <div style={S.page} id="resume-preview">
      <div style={S.name}>{p.name || 'Your Name'}</div>
      {p.jobTitle && <div style={{ textAlign: 'center', fontWeight: 600, fontSize: '12px', marginBottom: '4px' }}>{p.jobTitle}</div>}
      <div style={S.contact}>{contacts}</div>

      {c.summary && (
        <>
          <div style={S.sectionTitle}>Summary</div>
          <div style={{ fontSize: '10.5px', color: '#222', marginBottom: '4px' }}>{c.summary}</div>
        </>
      )}

      {(c.skills?.technical?.length > 0 || c.skills?.tools?.length > 0) && (
        <>
          <div style={S.sectionTitle}>Skills</div>
          <div style={{ fontSize: '10.5px' }}>
            {c.skills?.technical?.length > 0 && <div><strong>Technical: </strong>{c.skills.technical.join(', ')}</div>}
            {c.skills?.tools?.length > 0 && <div><strong>Tools: </strong>{c.skills.tools.join(', ')}</div>}
            {c.skills?.soft?.length > 0 && <div><strong>Soft Skills: </strong>{c.skills.soft.join(', ')}</div>}
          </div>
        </>
      )}

      {(c.experience || []).length > 0 && (
        <>
          <div style={S.sectionTitle}>Experience</div>
          {c.experience.map((exp: { role?: string; company?: string; location?: string; startDate?: string; endDate?: string; current?: boolean; bullets?: string[] }, i: number) => (
            <div key={i} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><span style={S.company}>{exp.company}</span> – <span style={S.role}>{exp.role}</span></span>
                <span style={S.date}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              {(exp.bullets || []).filter(Boolean).map((b: string, bi: number) => (
                <div key={bi} style={S.bullet}><span style={{ position: 'absolute', left: 0 }}>•</span>{b}</div>
              ))}
            </div>
          ))}
        </>
      )}

      {(c.education || []).length > 0 && (
        <>
          <div style={S.sectionTitle}>Education</div>
          {c.education.map((edu: { degree?: string; field?: string; institution?: string; startYear?: string; endYear?: string; gpa?: string }, i: number) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span><strong>{edu.degree} {edu.field && `in ${edu.field}`}</strong>, {edu.institution}</span>
              <span style={S.date}>{edu.startYear && `${edu.startYear} – `}{edu.endYear} {edu.gpa && `| GPA: ${edu.gpa}`}</span>
            </div>
          ))}
        </>
      )}

      {(c.projects || []).length > 0 && (
        <>
          <div style={S.sectionTitle}>Projects</div>
          {c.projects.map((proj: { name?: string; tech?: string[]; description?: string }, i: number) => (
            <div key={i} style={{ marginBottom: '8px' }}>
              <div><strong>{proj.name}</strong>{(proj.tech || []).length > 0 && ` | ${proj.tech!.join(', ')}`}</div>
              {proj.description && <div style={{ fontSize: '10.5px', color: '#333', paddingLeft: '14px' }}>• {proj.description}</div>}
            </div>
          ))}
        </>
      )}
    </div>
  );
}
