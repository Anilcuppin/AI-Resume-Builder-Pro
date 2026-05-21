'use client';
import type { Resume } from '@/lib/store';
import { Mail, Phone, MapPin, Link2, GitBranch, Globe } from 'lucide-react';

interface Props { resume: Resume; }

export default function ExecutiveTemplate({ resume }: Props) {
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

  return (
    <div style={{ background: 'white', fontFamily: "'Inter', 'Georgia', serif", color: '#1a1a2e', minHeight: '297mm', fontSize: '11px' }} id="resume-preview">

      {/* ─── Full-width Banner ─── */}
      <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d6b 60%, #4338ca 100%)', padding: '32px 40px 24px', position: 'relative', overflow: 'hidden' }}>
        {/* Gold stripe accent */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #b8962e, #f0d060, #b8962e)' }} />
        <div style={{ color: 'white', maxWidth: '70%' }}>
          <div style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: '4px' }}>{p.name || 'Your Name'}</div>
          <div style={{ fontSize: '13px', color: '#d4b86a', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '14px' }}>{p.jobTitle || 'Executive Title'}</div>
          <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', fontSize: '9.5px', color: 'rgba(255,255,255,0.8)' }}>
            {contacts.map(({ icon: Icon, val }, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Icon size={9} />{val}
              </span>
            ))}
          </div>
        </div>
        {/* Decorative circle / Photo */}
        {p.photo ? (
          <div style={{ position: 'absolute', right: 40, top: '50%', transform: 'translateY(-50%)', width: 90, height: 90, borderRadius: '50%', overflow: 'hidden', border: '3px solid rgba(184,150,46,0.6)', boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
            <img src={p.photo} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ) : (
          <div style={{ position: 'absolute', right: -40, top: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        )}
      </div>

      {/* ─── Gold divider ─── */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, #b8962e, #f0d060, #b8962e)' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 0 }}>
        {/* ─── Main ─── */}
        <div style={{ padding: '24px 28px 24px 40px', borderRight: '1px solid #e8e8f0' }}>

          {c.summary && (
            <div style={{ marginBottom: '20px' }}>
              <SectionTitle label="Executive Summary" />
              <div style={{ fontSize: '10.5px', color: '#334155', lineHeight: 1.75, padding: '12px 14px', background: '#fafaf5', borderLeft: '3px solid #b8962e', borderRadius: '0 6px 6px 0' }}>
                {c.summary}
              </div>
            </div>
          )}

          {(c.experience || []).length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <SectionTitle label="Professional Experience" />
              {c.experience.map((exp: { role?: string; company?: string; location?: string; startDate?: string; endDate?: string; current?: boolean; bullets?: string[] }, i: number) => (
                <div key={i} style={{ marginBottom: '14px', paddingLeft: '14px', borderLeft: '2px solid #e2e8f0', position: 'relative' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#b8962e', position: 'absolute', left: '-5px', top: '4px' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3px' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '12px', color: '#1a1a2e' }}>{exp.role}</div>
                      <div style={{ fontSize: '10.5px', color: '#4338ca', fontStyle: 'italic' }}>{exp.company}{exp.location && ` · ${exp.location}`}</div>
                    </div>
                    <div style={{ fontSize: '9.5px', color: '#64748b', whiteSpace: 'nowrap', background: '#f1f5f9', padding: '2px 8px', borderRadius: '4px' }}>
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>
                  {(exp.bullets || []).filter(Boolean).map((b: string, bi: number) => (
                    <div key={bi} style={{ fontSize: '10.5px', color: '#334155', paddingLeft: '12px', marginBottom: '3px', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: '#b8962e' }}>›</span>{b}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {(c.projects || []).length > 0 && (
            <div>
              <SectionTitle label="Key Projects" />
              {c.projects.map((proj: { name?: string; tech?: string[]; description?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '10px', padding: '10px 12px', background: '#f8f9ff', borderRadius: '8px', border: '1px solid #e8e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 700, fontSize: '11px', color: '#1a1a2e' }}>{proj.name}</span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {(proj.tech || []).slice(0, 3).map((t: string, ti: number) => (
                        <span key={ti} style={{ fontSize: '8.5px', padding: '1px 6px', background: '#e0e7ff', color: '#3730a3', borderRadius: '99px', fontWeight: 600 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  {proj.description && <div style={{ fontSize: '10px', color: '#475569' }}>{proj.description}</div>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ─── Sidebar ─── */}
        <div style={{ padding: '24px 24px 24px 20px', background: '#fafafa' }}>

          {(c.education || []).length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <SectionTitle label="Education" gold />
              {c.education.map((edu: { degree?: string; field?: string; institution?: string; endYear?: string; gpa?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '12px' }}>
                  <div style={{ fontWeight: 700, fontSize: '11px', color: '#1a1a2e' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</div>
                  <div style={{ fontSize: '10px', color: '#4338ca' }}>{edu.institution}</div>
                  <div style={{ fontSize: '9.5px', color: '#64748b' }}>{edu.endYear}{edu.gpa && ` · GPA: ${edu.gpa}`}</div>
                </div>
              ))}
            </div>
          )}

          {((c.skills?.technical || []).length > 0 || (c.skills?.tools || []).length > 0) && (
            <div style={{ marginBottom: '20px' }}>
              <SectionTitle label="Core Competencies" gold />
              {[...(c.skills?.technical || []), ...(c.skills?.tools || [])].map((s: string, i: number) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#b8962e', flexShrink: 0 }} />
                  <span style={{ fontSize: '10px', color: '#334155' }}>{s}</span>
                </div>
              ))}
            </div>
          )}

          {(c.skills?.soft || []).length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <SectionTitle label="Leadership Skills" gold />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {c.skills.soft.map((s: string, i: number) => (
                  <span key={i} style={{ fontSize: '9.5px', padding: '3px 9px', background: '#fef3c7', color: '#92400e', borderRadius: '99px', fontWeight: 600, border: '1px solid #fbbf24' }}>{s}</span>
                ))}
              </div>
            </div>
          )}

          {(c.certifications || []).length > 0 && (
            <div>
              <SectionTitle label="Certifications" gold />
              {c.certifications.map((cert: { name?: string; issuer?: string; year?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '8px' }}>
                  <div style={{ fontWeight: 700, fontSize: '10.5px', color: '#1a1a2e' }}>{cert.name}</div>
                  <div style={{ fontSize: '9.5px', color: '#64748b' }}>{cert.issuer}{cert.year && ` · ${cert.year}`}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ label, gold }: { label: string; gold?: boolean }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ fontSize: '9.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: gold ? '#b8962e' : '#1a1a2e', marginBottom: '4px' }}>{label}</div>
      <div style={{ height: '1.5px', background: gold ? 'linear-gradient(90deg, #b8962e, transparent)' : 'linear-gradient(90deg, #1a1a2e, transparent)' }} />
    </div>
  );
}
