'use client';
import type { Resume } from '@/lib/store';
import { Mail, Phone, MapPin, Link2, GitBranch, Globe } from 'lucide-react';

interface Props { resume: Resume; }

const S = {
  page: { background: 'white', fontFamily: "'Inter', sans-serif", color: '#1a1a2e', minHeight: '297mm', fontSize: '11px', lineHeight: 1.5 } as React.CSSProperties,
  header: { background: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 100%)', color: 'white', padding: '28px 32px 24px' } as React.CSSProperties,
  name: { fontSize: '24px', fontWeight: 900, marginBottom: '4px', letterSpacing: '-0.5px' } as React.CSSProperties,
  title: { fontSize: '13px', opacity: 0.85, fontWeight: 500, marginBottom: '14px' } as React.CSSProperties,
  contactRow: { display: 'flex', gap: '16px', flexWrap: 'wrap' as const, fontSize: '10px', opacity: 0.85 },
  body: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 0 } as React.CSSProperties,
  main: { padding: '20px 24px 24px 32px', borderRight: '1px solid #e8e8f0' } as React.CSSProperties,
  sidebar: { padding: '20px 20px 24px', background: '#f8f8fc' } as React.CSSProperties,
  section: { marginBottom: '18px' } as React.CSSProperties,
  sectionTitle: { fontSize: '10px', fontWeight: 800, textTransform: 'uppercase' as const, letterSpacing: '1.5px', color: '#4338ca', borderBottom: '2px solid #4338ca', paddingBottom: '4px', marginBottom: '10px' },
  company: { fontWeight: 700, fontSize: '12px', color: '#1e1b4b' },
  role: { fontWeight: 600, fontSize: '11px', color: '#4338ca' },
  date: { fontSize: '10px', color: '#666', marginBottom: '6px' },
  bullet: { fontSize: '10.5px', color: '#333', marginBottom: '3px', paddingLeft: '12px', position: 'relative' as const },
  summary: { fontSize: '11px', color: '#444', lineHeight: 1.65, padding: '10px 12px', background: '#f0f0f8', borderRadius: '6px', borderLeft: '3px solid #4338ca' },
  skillBadge: { display: 'inline-block', padding: '2px 8px', borderRadius: '99px', background: '#e0e7ff', color: '#3730a3', fontSize: '9.5px', fontWeight: 600, margin: '2px 2px 2px 0' },
};

export default function ModernTemplate({ resume }: Props) {
  const c = resume.content || {};
  const p = c.personal || {};
  const contacts = [
    p.email && { icon: Mail, val: p.email },
    p.phone && { icon: Phone, val: p.phone },
    p.location && { icon: MapPin, val: p.location },
    p.linkedin && { icon: Link2, val: 'LinkedIn' },
    p.github && { icon: GitBranch, val: 'GitHub' },
    p.website && { icon: Globe, val: 'Portfolio' },
  ].filter(Boolean) as { icon: React.ElementType; val: string }[];

  return (
    <div style={S.page} id="resume-preview">
      {/* Header */}
      <div style={S.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Photo avatar */}
          {p.photo && (
            <div style={{ width: 64, height: 64, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.4)', boxShadow: '0 2px 12px rgba(0,0,0,0.3)' }}>
              <img src={p.photo} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}
          <div style={{ flex: 1 }}>
            <div style={S.name}>{p.name || 'Your Name'}</div>
            <div style={S.title}>{p.jobTitle || 'Your Job Title'}</div>
            <div style={S.contactRow}>
              {contacts.map(({ icon: Icon, val }, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Icon size={9} />{val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={S.body}>
        {/* Main column */}
        <div style={S.main}>
          {c.summary && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Professional Summary</div>
              <div style={S.summary}>{c.summary}</div>
            </div>
          )}
          {(c.experience || []).length > 0 && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Work Experience</div>
              {c.experience.map((exp: { role?: string; company?: string; location?: string; startDate?: string; endDate?: string; current?: boolean; bullets?: string[] }, i: number) => (
                <div key={i} style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div><div style={S.company}>{exp.company}</div><div style={S.role}>{exp.role}</div></div>
                    <div style={{ textAlign: 'right' }}><div style={S.date}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</div><div style={{ ...S.date, color: '#888' }}>{exp.location}</div></div>
                  </div>
                  {(exp.bullets || []).filter(Boolean).map((b: string, bi: number) => (
                    <div key={bi} style={S.bullet}><span style={{ position: 'absolute', left: 0, color: '#4338ca' }}>▸</span>{b}</div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {(c.projects || []).length > 0 && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Projects</div>
              {c.projects.map((proj: { name?: string; tech?: string[]; description?: string; link?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={S.company}>{proj.name}</span>
                    {(proj.tech || []).slice(0, 3).map((t: string, ti: number) => <span key={ti} style={{ ...S.skillBadge, background: '#dbeafe', color: '#1e40af' }}>{t}</span>)}
                  </div>
                  {proj.description && <div style={{ fontSize: '10.5px', color: '#444', marginTop: '3px' }}>{proj.description}</div>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={S.sidebar}>
          {(c.education || []).length > 0 && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Education</div>
              {c.education.map((edu: { degree?: string; field?: string; institution?: string; endYear?: string; gpa?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '10px' }}>
                  <div style={S.company}>{edu.degree} {edu.field && `in ${edu.field}`}</div>
                  <div style={{ fontSize: '10px', color: '#555' }}>{edu.institution}</div>
                  <div style={S.date}>{edu.endYear} {edu.gpa && `· GPA: ${edu.gpa}`}</div>
                </div>
              ))}
            </div>
          )}
          {(c.skills?.technical || []).length > 0 && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Technical Skills</div>
              <div>{c.skills.technical.map((s: string, i: number) => <span key={i} style={S.skillBadge}>{s}</span>)}</div>
            </div>
          )}
          {(c.skills?.tools || []).length > 0 && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Tools</div>
              <div>{c.skills.tools.map((s: string, i: number) => <span key={i} style={{ ...S.skillBadge, background: '#d1fae5', color: '#065f46' }}>{s}</span>)}</div>
            </div>
          )}
          {(c.skills?.soft || []).length > 0 && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Soft Skills</div>
              {c.skills.soft.map((s: string, i: number) => <div key={i} style={{ fontSize: '10px', color: '#444', marginBottom: '3px' }}>• {s}</div>)}
            </div>
          )}
          {(c.certifications || []).length > 0 && (
            <div style={S.section}>
              <div style={S.sectionTitle}>Certifications</div>
              {c.certifications.map((cert: { name?: string; issuer?: string; year?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '6px' }}>
                  <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#1e1b4b' }}>{cert.name}</div>
                  <div style={S.date}>{cert.issuer} {cert.year && `· ${cert.year}`}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
