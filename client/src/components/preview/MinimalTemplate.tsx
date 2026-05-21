'use client';
import type { Resume } from '@/lib/store';

interface Props { resume: Resume; }

export default function MinimalTemplate({ resume }: Props) {
  const c = resume.content || {};
  const p = c.personal || {};

  const S = {
    page: { background: 'white', fontFamily: "'Georgia', serif", color: '#111', minHeight: '297mm', padding: '36px 48px', fontSize: '11px', lineHeight: 1.6 } as React.CSSProperties,
    name: { fontSize: '26px', fontWeight: 700, letterSpacing: '0.5px', marginBottom: '3px', color: '#111' } as React.CSSProperties,
    contact: { fontSize: '10px', color: '#444', marginBottom: '6px', display: 'flex', flexWrap: 'wrap' as const, gap: '10px' },
    rule: { border: 'none', borderTop: '1.5px solid #111', margin: '10px 0 8px' } as React.CSSProperties,
    sectionTitle: { fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '1.2px', marginBottom: '2px' },
    company: { fontWeight: 700, fontSize: '11px' },
    role: { fontStyle: 'italic' as const, fontSize: '10.5px', color: '#333' },
    date: { fontSize: '10px', color: '#555' },
    bullet: { fontSize: '10.5px', color: '#222', marginBottom: '2px', paddingLeft: '14px', position: 'relative' as const },
    section: { marginBottom: '14px' } as React.CSSProperties,
    skillGroup: { display: 'flex', gap: '6px', flexWrap: 'wrap' as const, marginTop: '4px' },
    skillPill: { fontSize: '9.5px', padding: '1px 8px', border: '1px solid #999', borderRadius: '3px', color: '#333' },
  };

  const contacts = [p.email, p.phone, p.location, p.linkedin && 'LinkedIn', p.github && 'GitHub', p.website && 'Portfolio'].filter(Boolean);

  return (
    <div style={S.page} id="resume-preview">
      {/* Header */}
      <div style={{ marginBottom: '12px' }}>
        <div style={S.name}>{p.name || 'Your Name'}</div>
        {p.jobTitle && <div style={{ fontSize: '13px', color: '#333', marginBottom: '5px', fontStyle: 'italic' }}>{p.jobTitle}</div>}
        <div style={S.contact}>
          {contacts.map((v, i) => (
            <span key={i}>{i > 0 && <span style={{ marginRight: 10, color: '#aaa' }}>|</span>}{v}</span>
          ))}
        </div>
      </div>

      {/* Summary */}
      {c.summary && (
        <div style={S.section}>
          <div style={S.sectionTitle}>Professional Summary</div>
          <hr style={S.rule} />
          <div style={{ fontSize: '10.5px', color: '#333', lineHeight: 1.7 }}>{c.summary}</div>
        </div>
      )}

      {/* Education */}
      {(c.education || []).length > 0 && (
        <div style={S.section}>
          <div style={S.sectionTitle}>Education</div>
          <hr style={S.rule} />
          {c.education.map((edu: { degree?: string; field?: string; institution?: string; startYear?: string; endYear?: string; gpa?: string }, i: number) => (
            <div key={i} style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <div style={S.company}>{edu.institution}</div>
                <div style={{ ...S.role, fontStyle: 'normal' }}>{edu.degree}{edu.field ? `, ${edu.field}` : ''}</div>
                {edu.gpa && <div style={{ fontSize: '10px', color: '#555' }}>CGPA: {edu.gpa}</div>}
              </div>
              <div style={{ textAlign: 'right', fontSize: '10px', color: '#555', whiteSpace: 'nowrap' }}>
                {edu.startYear && edu.endYear ? `${edu.startYear} – ${edu.endYear}` : edu.endYear}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
      {(c.experience || []).length > 0 && (
        <div style={S.section}>
          <div style={S.sectionTitle}>Experience</div>
          <hr style={S.rule} />
          {c.experience.map((exp: { role?: string; company?: string; location?: string; startDate?: string; endDate?: string; current?: boolean; bullets?: string[] }, i: number) => (
            <div key={i} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span style={S.company}>{exp.company}</span>
                  {exp.location && <span style={{ fontSize: '10px', color: '#666' }}> ({exp.location})</span>}
                  <div style={S.role}>{exp.role}</div>
                </div>
                <div style={{ ...S.date, whiteSpace: 'nowrap', textAlign: 'right' }}>
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </div>
              </div>
              {(exp.bullets || []).filter(Boolean).map((b: string, bi: number) => (
                <div key={bi} style={S.bullet}>
                  <span style={{ position: 'absolute', left: 2, color: '#333' }}>•</span>{b}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {(c.projects || []).length > 0 && (
        <div style={S.section}>
          <div style={S.sectionTitle}>Academic Projects</div>
          <hr style={S.rule} />
          {c.projects.map((proj: { name?: string; tech?: string[]; description?: string }, i: number) => (
            <div key={i} style={{ marginBottom: '9px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ ...S.company }}>{proj.name}</div>
                {(proj.tech || []).length > 0 && (
                  <div style={{ fontSize: '9.5px', color: '#555', fontStyle: 'italic' }}>
                    Skills: {proj.tech!.join(', ')}
                  </div>
                )}
              </div>
              {proj.description && <div style={S.bullet}><span style={{ position: 'absolute', left: 2, color: '#333' }}>•</span>{proj.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {((c.skills?.technical || []).length > 0 || (c.skills?.tools || []).length > 0 || (c.skills?.soft || []).length > 0) && (
        <div style={S.section}>
          <div style={S.sectionTitle}>Skills</div>
          <hr style={S.rule} />
          {(c.skills?.soft || []).length > 0 && (
            <div style={{ marginBottom: '5px', fontSize: '10.5px' }}>
              <strong>Soft Skills:</strong> {c.skills.soft.join(', ')}
            </div>
          )}
          {(c.skills?.technical || []).length > 0 && (
            <div style={{ marginBottom: '5px', fontSize: '10.5px' }}>
              <strong>Technical Skills:</strong> {c.skills.technical.join(', ')}
            </div>
          )}
          {(c.skills?.tools || []).length > 0 && (
            <div style={{ fontSize: '10.5px' }}>
              <strong>Tools:</strong> {c.skills.tools.join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Certifications */}
      {(c.certifications || []).length > 0 && (
        <div style={S.section}>
          <div style={S.sectionTitle}>Certificates</div>
          <hr style={S.rule} />
          {c.certifications.map((cert: { name?: string; issuer?: string; year?: string }, i: number) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '10.5px' }}>
              <div>
                <span style={{ fontWeight: 600 }}>{cert.name}</span>
                {cert.issuer && <span style={{ color: '#555' }}> — {cert.issuer}</span>}
              </div>
              {cert.year && <div style={{ ...S.date, whiteSpace: 'nowrap' }}>{cert.year}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
