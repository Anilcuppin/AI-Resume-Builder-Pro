'use client';
import type { Resume } from '@/lib/store';
import { Mail, Phone, MapPin, Link2, GitBranch, Globe, Terminal } from 'lucide-react';

interface Props { resume: Resume; }

export default function TechDarkTemplate({ resume }: Props) {
  const c = resume.content || {};
  const p = c.personal || {};

  const contacts = [
    p.email    && { icon: Mail,      val: p.email },
    p.phone    && { icon: Phone,     val: p.phone },
    p.location && { icon: MapPin,    val: p.location },
    p.linkedin && { icon: Link2,     val: 'LinkedIn' },
    p.github   && { icon: GitBranch, val: 'GitHub' },
    p.website  && { icon: Globe,     val: 'Portfolio' },
  ].filter(Boolean) as { icon: React.ElementType; val: string }[];

  const accent = '#00ff88';
  const surface = '#1a1a2e';
  const surface2 = '#16213e';
  const surface3 = '#0f3460';
  const text = '#e2e8f0';
  const textMuted = '#94a3b8';

  return (
    <div style={{ background: surface, fontFamily: "'Inter', monospace", color: text, minHeight: '297mm', fontSize: '11px', lineHeight: 1.6 }} id="resume-preview">

      {/* ─── Header ─── */}
      <div style={{ background: surface2, padding: '28px 36px 22px', borderBottom: `1px solid ${surface3}`, position: 'relative', overflow: 'hidden' }}>
        {/* Terminal-style accent */}
        <div style={{ fontSize: '9px', color: accent, fontFamily: 'monospace', marginBottom: '8px', opacity: 0.7 }}>
          $ whoami --verbose
        </div>
        <div style={{ fontSize: '26px', fontWeight: 900, color: 'white', letterSpacing: '-0.5px', marginBottom: '3px' }}>
          {p.name || 'Your Name'}
        </div>
        <div style={{ fontSize: '12px', color: accent, fontWeight: 600, fontFamily: 'monospace', marginBottom: '12px' }}>
          <Terminal size={11} style={{ display: 'inline', marginRight: 5, verticalAlign: 'middle' }} />
          {p.jobTitle || 'Software Engineer'}
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {contacts.map(({ icon: Icon, val }, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '9.5px', color: textMuted, background: surface3, padding: '3px 10px', borderRadius: '4px', border: `1px solid ${surface3}` }}>
              <Icon size={9} color={accent} />{val}
            </span>
          ))}
        </div>
        {/* Photo / Decorative corner */}
        {p.photo ? (
          <div style={{ position: 'absolute', right: 36, top: '50%', transform: 'translateY(-50%)', width: 84, height: 84, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${accent}`, boxShadow: `0 0 20px ${accent}44` }}>
            <img src={p.photo} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ) : (
          <div style={{ position: 'absolute', right: 30, top: 20, opacity: 0.05, fontSize: '120px', fontFamily: 'monospace', color: accent, lineHeight: 1 }}>{'{}'}</div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 0 }}>
        {/* ─── Main ─── */}
        <div style={{ padding: '22px 24px 24px 36px', borderRight: `1px solid ${surface3}` }}>

          {c.summary && (
            <TechSection title="about_me" accent={accent} surface3={surface3}>
              <div style={{ fontSize: '10.5px', color: '#cbd5e1', lineHeight: 1.75, padding: '10px 14px', background: `${surface3}55`, borderRadius: '6px', borderLeft: `3px solid ${accent}` }}>
                {c.summary}
              </div>
            </TechSection>
          )}

          {(c.experience || []).length > 0 && (
            <TechSection title="experience" accent={accent} surface3={surface3}>
              {c.experience.map((exp: { role?: string; company?: string; location?: string; startDate?: string; endDate?: string; current?: boolean; bullets?: string[] }, i: number) => (
                <div key={i} style={{ marginBottom: '14px', padding: '12px 14px', background: surface2, borderRadius: '8px', border: `1px solid ${surface3}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '12px', color: 'white' }}>{exp.role}</div>
                      <div style={{ fontSize: '10.5px', color: accent, fontFamily: 'monospace' }}>@{exp.company}{exp.location && ` · ${exp.location}`}</div>
                    </div>
                    <div style={{ fontSize: '9px', color: textMuted, background: surface3, padding: '2px 8px', borderRadius: '4px', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>
                      {exp.startDate} → {exp.current ? 'now' : exp.endDate}
                    </div>
                  </div>
                  {(exp.bullets || []).filter(Boolean).map((b: string, bi: number) => (
                    <div key={bi} style={{ fontSize: '10px', color: '#cbd5e1', paddingLeft: '14px', marginBottom: '3px', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: accent, fontFamily: 'monospace' }}>›</span>{b}
                    </div>
                  ))}
                </div>
              ))}
            </TechSection>
          )}

          {(c.projects || []).length > 0 && (
            <TechSection title="projects" accent={accent} surface3={surface3}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {c.projects.map((proj: { name?: string; tech?: string[]; description?: string }, i: number) => (
                  <div key={i} style={{ padding: '10px 12px', background: surface2, borderRadius: '8px', border: `1px solid ${surface3}` }}>
                    <div style={{ fontWeight: 700, fontSize: '11px', color: accent, marginBottom: '3px', fontFamily: 'monospace' }}>{proj.name}</div>
                    {proj.description && <div style={{ fontSize: '9.5px', color: '#94a3b8', lineHeight: 1.5, marginBottom: '5px' }}>{proj.description}</div>}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                      {(proj.tech || []).map((t: string, ti: number) => (
                        <span key={ti} style={{ fontSize: '8px', padding: '1px 6px', background: `${accent}15`, color: accent, borderRadius: '3px', border: `1px solid ${accent}33`, fontFamily: 'monospace' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TechSection>
          )}
        </div>

        {/* ─── Sidebar ─── */}
        <div style={{ padding: '22px 20px 24px', background: surface2 }}>

          {((c.skills?.technical || []).length > 0 || (c.skills?.tools || []).length > 0) && (
            <TechSection title="tech_stack" accent={accent} surface3={surface3}>
              {(c.skills?.technical || []).length > 0 && (
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '8.5px', color: textMuted, fontFamily: 'monospace', marginBottom: '5px' }}>// technical</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {c.skills.technical.map((s: string, i: number) => (
                      <span key={i} style={{ fontSize: '9px', padding: '2px 8px', background: `${accent}18`, color: accent, borderRadius: '4px', border: `1px solid ${accent}33`, fontFamily: 'monospace' }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
              {(c.skills?.tools || []).length > 0 && (
                <div>
                  <div style={{ fontSize: '8.5px', color: textMuted, fontFamily: 'monospace', marginBottom: '5px' }}>// tools</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {c.skills.tools.map((s: string, i: number) => (
                      <span key={i} style={{ fontSize: '9px', padding: '2px 8px', background: '#7c3aed18', color: '#a78bfa', borderRadius: '4px', border: '1px solid #7c3aed33', fontFamily: 'monospace' }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </TechSection>
          )}

          {(c.skills?.soft || []).length > 0 && (
            <TechSection title="soft_skills" accent={accent} surface3={surface3}>
              {c.skills.soft.map((s: string, i: number) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '5px', fontSize: '10px', color: '#cbd5e1' }}>
                  <span style={{ color: accent, fontFamily: 'monospace' }}>✓</span>{s}
                </div>
              ))}
            </TechSection>
          )}

          {(c.education || []).length > 0 && (
            <TechSection title="education" accent={accent} surface3={surface3}>
              {c.education.map((edu: { degree?: string; field?: string; institution?: string; endYear?: string; gpa?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '10px', padding: '10px', background: surface, borderRadius: '6px', border: `1px solid ${surface3}` }}>
                  <div style={{ fontWeight: 700, fontSize: '10.5px', color: 'white', lineHeight: 1.3 }}>
                    {edu.degree}{edu.field ? ` in ${edu.field}` : ''}
                  </div>
                  <div style={{ fontSize: '9.5px', color: accent, marginTop: '2px', fontFamily: 'monospace' }}>{edu.institution}</div>
                  <div style={{ fontSize: '9px', color: textMuted, marginTop: '2px' }}>{edu.endYear}{edu.gpa && ` · GPA: ${edu.gpa}`}</div>
                </div>
              ))}
            </TechSection>
          )}

          {(c.certifications || []).length > 0 && (
            <TechSection title="certifications" accent={accent} surface3={surface3}>
              {c.certifications.map((cert: { name?: string; issuer?: string; year?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, color: 'white' }}>{cert.name}</div>
                  <div style={{ fontSize: '9px', color: textMuted }}>{cert.issuer}{cert.year && ` · ${cert.year}`}</div>
                </div>
              ))}
            </TechSection>
          )}
        </div>
      </div>
    </div>
  );
}

function TechSection({ title, accent, surface3, children }: { title: string; accent: string; surface3: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
        <span style={{ fontSize: '9.5px', fontWeight: 800, color: accent, fontFamily: 'monospace', letterSpacing: '1px' }}>
          {'<'}{title}{' />'}
        </span>
        <div style={{ flex: 1, height: '1px', background: `linear-gradient(90deg, ${surface3}, transparent)` }} />
      </div>
      {children}
    </div>
  );
}
