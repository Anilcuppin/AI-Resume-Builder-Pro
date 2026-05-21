'use client';
import type { Resume } from '@/lib/store';
import { Mail, Phone, MapPin, Link2, GitBranch, Globe } from 'lucide-react';

interface Props { resume: Resume; }

const S = {
  page: {
    background: 'white',
    fontFamily: "'Inter', sans-serif",
    color: '#1a1a2e',
    minHeight: '297mm',
    fontSize: '11px',
    lineHeight: 1.5,
    display: 'grid',
    gridTemplateColumns: '210px 1fr',
  } as React.CSSProperties,

  // ── Sidebar ──────────────────────────────────────────────────
  sidebar: {
    background: 'linear-gradient(160deg, #0f4c5c 0%, #0a3240 100%)',
    color: 'white',
    padding: '32px 18px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  } as React.CSSProperties,
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #e94560, #f4845f)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontWeight: 900,
    color: 'white',
    margin: '0 auto 8px',
    letterSpacing: '-1px',
    flexShrink: 0,
  } as React.CSSProperties,
  sidebarName: {
    textAlign: 'center' as const,
    fontSize: '15px',
    fontWeight: 800,
    lineHeight: 1.2,
    color: 'white',
  } as React.CSSProperties,
  sidebarTitle: {
    textAlign: 'center' as const,
    fontSize: '9.5px',
    fontWeight: 500,
    color: '#f4845f',
    letterSpacing: '0.5px',
    marginTop: '4px',
  } as React.CSSProperties,
  divider: {
    height: '1px',
    background: 'rgba(255,255,255,0.15)',
    margin: '0 -18px',
  } as React.CSSProperties,
  sidebarSection: {
    marginBottom: '4px',
  } as React.CSSProperties,
  sidebarSectionTitle: {
    fontSize: '8.5px',
    fontWeight: 800,
    textTransform: 'uppercase' as const,
    letterSpacing: '1.5px',
    color: '#f4845f',
    marginBottom: '8px',
  } as React.CSSProperties,
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '7px',
    fontSize: '9.5px',
    color: 'rgba(255,255,255,0.82)',
    marginBottom: '6px',
    wordBreak: 'break-word' as const,
  } as React.CSSProperties,
  skillBar: {
    marginBottom: '8px',
  } as React.CSSProperties,
  skillLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '9.5px',
    color: 'rgba(255,255,255,0.85)',
    marginBottom: '3px',
  } as React.CSSProperties,
  skillTrack: {
    height: '4px',
    background: 'rgba(255,255,255,0.15)',
    borderRadius: '2px',
    overflow: 'hidden',
  } as React.CSSProperties,
  skillFill: (pct: number) => ({
    height: '100%',
    width: `${pct}%`,
    background: 'linear-gradient(90deg, #e94560, #f4845f)',
    borderRadius: '2px',
  } as React.CSSProperties),
  softSkillDot: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '9.5px',
    color: 'rgba(255,255,255,0.82)',
    marginBottom: '4px',
  } as React.CSSProperties,

  // ── Main ──────────────────────────────────────────────────────
  main: {
    padding: '28px 28px 28px 26px',
  } as React.CSSProperties,
  section: {
    marginBottom: '18px',
  } as React.CSSProperties,
  sectionTitle: {
    fontSize: '10px',
    fontWeight: 800,
    textTransform: 'uppercase' as const,
    letterSpacing: '1.8px',
    color: '#e94560',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '10px',
  } as React.CSSProperties,
  sectionLine: {
    flex: 1,
    height: '1.5px',
    background: 'linear-gradient(90deg, #e94560 0%, transparent 100%)',
  } as React.CSSProperties,
  summary: {
    fontSize: '10.5px',
    color: '#444',
    lineHeight: 1.7,
    padding: '10px 14px',
    background: '#fdf2f2',
    borderRadius: '6px',
    borderLeft: '3px solid #e94560',
  } as React.CSSProperties,
  expItem: {
    marginBottom: '13px',
    paddingLeft: '12px',
    borderLeft: '2px solid #e5e7eb',
    position: 'relative' as const,
  } as React.CSSProperties,
  expDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#e94560',
    position: 'absolute' as const,
    left: '-5px',
    top: '3px',
    flexShrink: 0,
  } as React.CSSProperties,
  company: {
    fontWeight: 700,
    fontSize: '11.5px',
    color: '#0f4c5c',
  } as React.CSSProperties,
  role: {
    fontWeight: 600,
    fontSize: '10.5px',
    color: '#e94560',
  } as React.CSSProperties,
  date: {
    fontSize: '9.5px',
    color: '#888',
    marginBottom: '5px',
  } as React.CSSProperties,
  bullet: {
    fontSize: '10px',
    color: '#444',
    marginBottom: '2.5px',
    paddingLeft: '10px',
    position: 'relative' as const,
  } as React.CSSProperties,
  projCard: {
    background: '#f9fafb',
    border: '1px solid #f0f0f5',
    borderRadius: '7px',
    padding: '10px 12px',
    marginBottom: '8px',
  } as React.CSSProperties,
  projName: {
    fontWeight: 700,
    fontSize: '11px',
    color: '#0f4c5c',
    marginBottom: '3px',
  } as React.CSSProperties,
  techBadge: {
    display: 'inline-block',
    padding: '1.5px 7px',
    borderRadius: '99px',
    background: '#fde8ec',
    color: '#c0394a',
    fontSize: '8.5px',
    fontWeight: 600,
    margin: '2px 2px 0 0',
  } as React.CSSProperties,
};

export default function CreativeTemplate({ resume }: Props) {
  const c = resume.content || {};
  const p = c.personal || {};

  // Avatar initials
  const initials = (p.name || 'YN')
    .split(' ')
    .slice(0, 2)
    .map((w: string) => w[0]?.toUpperCase() || '')
    .join('');

  const contacts = [
    p.email    && { icon: Mail,     val: p.email },
    p.phone    && { icon: Phone,    val: p.phone },
    p.location && { icon: MapPin,   val: p.location },
    p.linkedin && { icon: Link2,     val: 'LinkedIn' },
    p.github   && { icon: GitBranch, val: 'GitHub' },
    p.website  && { icon: Globe,    val: 'Portfolio' },
  ].filter(Boolean) as { icon: React.ElementType; val: string }[];

  const techSkills: string[] = c.skills?.technical || [];
  const toolSkills: string[] = c.skills?.tools || [];
  const softSkills: string[] = c.skills?.soft || [];
  const allSkills = [...techSkills, ...toolSkills];

  return (
    <div style={S.page} id="resume-preview">

      {/* ─── Sidebar ─── */}
      <div style={S.sidebar}>
        {/* Avatar */}
        <div style={{ textAlign: 'center' }}>
          {p.photo ? (
            <div style={{ ...S.avatar, background: 'transparent', padding: 0, overflow: 'hidden', border: '3px solid rgba(255,255,255,0.3)' }}>
              <img src={p.photo} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ) : (
            <div style={S.avatar}>{initials}</div>
          )}
          <div style={S.sidebarName}>{p.name || 'Your Name'}</div>
          <div style={S.sidebarTitle}>{p.jobTitle || 'Your Job Title'}</div>
        </div>

        <div style={S.divider} />

        {/* Contact */}
        {contacts.length > 0 && (
          <div style={S.sidebarSection}>
            <div style={S.sidebarSectionTitle}>Contact</div>
            {contacts.map(({ icon: Icon, val }, i) => (
              <div key={i} style={S.contactItem}>
                <Icon size={10} style={{ marginTop: '1px', flexShrink: 0 }} />
                <span>{val}</span>
              </div>
            ))}
          </div>
        )}

        {/* Skills with bars */}
        {allSkills.length > 0 && (
          <>
            <div style={S.divider} />
            <div style={S.sidebarSection}>
              <div style={S.sidebarSectionTitle}>Skills</div>
              {allSkills.slice(0, 8).map((skill: string, i: number) => (
                <div key={i} style={S.skillBar}>
                  <div style={S.skillLabel}>
                    <span>{skill}</span>
                  </div>
                  <div style={S.skillTrack}>
                    {/* Vary bar fill visually since we have no numeric rating */}
                    <div style={S.skillFill(95 - (i % 4) * 10)} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Soft skills */}
        {softSkills.length > 0 && (
          <>
            <div style={S.divider} />
            <div style={S.sidebarSection}>
              <div style={S.sidebarSectionTitle}>Soft Skills</div>
              {softSkills.map((s: string, i: number) => (
                <div key={i} style={S.softSkillDot}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#f4845f', flexShrink: 0, display: 'inline-block' }} />
                  {s}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Education */}
        {(c.education || []).length > 0 && (
          <>
            <div style={S.divider} />
            <div style={S.sidebarSection}>
              <div style={S.sidebarSectionTitle}>Education</div>
              {c.education.map((edu: { degree?: string; field?: string; institution?: string; endYear?: string; gpa?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, color: 'white', lineHeight: 1.3 }}>
                    {edu.degree}{edu.field ? ` in ${edu.field}` : ''}
                  </div>
                  <div style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.7)', marginTop: '2px' }}>{edu.institution}</div>
                  <div style={{ fontSize: '9px', color: '#f4845f', marginTop: '1px' }}>
                    {edu.endYear}{edu.gpa ? ` · GPA ${edu.gpa}` : ''}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Certifications */}
        {(c.certifications || []).length > 0 && (
          <>
            <div style={S.divider} />
            <div style={S.sidebarSection}>
              <div style={S.sidebarSectionTitle}>Certifications</div>
              {c.certifications.map((cert: { name?: string; issuer?: string; year?: string }, i: number) => (
                <div key={i} style={{ marginBottom: '7px' }}>
                  <div style={{ fontSize: '9.5px', fontWeight: 700, color: 'white', lineHeight: 1.3 }}>{cert.name}</div>
                  <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.65)', marginTop: '1px' }}>
                    {cert.issuer}{cert.year ? ` · ${cert.year}` : ''}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* ─── Main Content ─── */}
      <div style={S.main}>
        {/* Summary */}
        {c.summary && (
          <div style={S.section}>
            <div style={S.sectionTitle}>
              Profile <div style={S.sectionLine} />
            </div>
            <div style={S.summary}>{c.summary}</div>
          </div>
        )}

        {/* Experience */}
        {(c.experience || []).length > 0 && (
          <div style={S.section}>
            <div style={S.sectionTitle}>
              Experience <div style={S.sectionLine} />
            </div>
            {c.experience.map((exp: { role?: string; company?: string; location?: string; startDate?: string; endDate?: string; current?: boolean; bullets?: string[] }, i: number) => (
              <div key={i} style={S.expItem}>
                <div style={S.expDot} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3px' }}>
                  <div>
                    <div style={S.company}>{exp.company}</div>
                    <div style={S.role}>{exp.role}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={S.date}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</div>
                    {exp.location && <div style={{ ...S.date, color: '#aaa' }}>{exp.location}</div>}
                  </div>
                </div>
                {(exp.bullets || []).filter(Boolean).map((b: string, bi: number) => (
                  <div key={bi} style={S.bullet}>
                    <span style={{ position: 'absolute', left: 0, color: '#e94560' }}>›</span>
                    {b}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {(c.projects || []).length > 0 && (
          <div style={S.section}>
            <div style={S.sectionTitle}>
              Projects <div style={S.sectionLine} />
            </div>
            {c.projects.map((proj: { name?: string; tech?: string[]; description?: string; link?: string }, i: number) => (
              <div key={i} style={S.projCard}>
                <div style={S.projName}>{proj.name}</div>
                {proj.description && (
                  <div style={{ fontSize: '10px', color: '#555', lineHeight: 1.6, marginBottom: '5px' }}>{proj.description}</div>
                )}
                <div>
                  {(proj.tech || []).map((t: string, ti: number) => (
                    <span key={ti} style={S.techBadge}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
