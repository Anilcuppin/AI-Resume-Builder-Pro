'use client';
import { useRef } from 'react';
import { Camera, X, Upload } from 'lucide-react';
import { useResumeStore } from '@/lib/store';

export default function PersonalForm() {
  const { currentResume, updateContent } = useResumeStore();
  const personal = currentResume?.content?.personal || {};
  const fileInputRef = useRef<HTMLInputElement>(null);

  const update = (field: string, value: string) => {
    updateContent('personal', { ...personal, [field]: value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Photo must be under 2MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target?.result as string;
      updateContent('personal', { ...personal, photo: base64 });
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    const { photo: _removed, ...rest } = personal as Record<string, string>;
    updateContent('personal', rest);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const fields = [
    { key: 'name',     label: 'Full Name',         placeholder: 'Anil Uppin',              type: 'text'  },
    { key: 'jobTitle', label: 'Job Title',          placeholder: 'Software Engineer',       type: 'text'  },
    { key: 'email',    label: 'Email',              placeholder: 'anil@example.com',        type: 'email' },
    { key: 'phone',    label: 'Phone',              placeholder: '+91 98765 43210',         type: 'tel'   },
    { key: 'location', label: 'Location',           placeholder: 'Bangalore, India',        type: 'text'  },
    { key: 'linkedin', label: 'LinkedIn URL',       placeholder: 'linkedin.com/in/anil',    type: 'url'   },
    { key: 'github',   label: 'GitHub URL',         placeholder: 'github.com/anil',         type: 'url'   },
    { key: 'website',  label: 'Portfolio / Website',placeholder: 'aniluppin.dev',           type: 'url'   },
  ];

  const photo = (personal as Record<string, string>).photo;

  return (
    <div>
      <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 4 }}>Personal Information</h2>
      <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', marginBottom: 20 }}>Your contact details for the resume header</p>

      {/* ── Photo Upload ── */}
      <div style={{ marginBottom: 24, padding: 16, background: 'hsl(var(--surface-2))', borderRadius: 12, border: '1px solid hsl(var(--border))' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: 12, color: '#6366f1' }}>
          <Camera size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
          Profile Photo
          <span style={{ fontSize: '0.72rem', fontWeight: 400, color: 'hsl(var(--text-muted))', marginLeft: 8 }}>
            (optional · shown in Creative, Executive, Tech Dark templates)
          </span>
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Preview or placeholder */}
          <div
            onClick={() => !photo && fileInputRef.current?.click()}
            style={{
              width: 80, height: 80, borderRadius: '50%', flexShrink: 0,
              background: photo ? 'transparent' : 'hsl(var(--surface))',
              border: `2px dashed ${photo ? '#6366f1' : 'hsl(var(--border))'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', cursor: photo ? 'default' : 'pointer',
              position: 'relative', transition: 'all 0.2s',
            }}
          >
            {photo ? (
              <img src={photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center' }}>
                <Camera size={22} color="hsl(var(--text-muted))" />
                <div style={{ fontSize: '0.62rem', color: 'hsl(var(--text-muted))', marginTop: 3 }}>Click to add</div>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.8rem' }}
            >
              <Upload size={13} /> {photo ? 'Change Photo' : 'Upload Photo'}
            </button>
            {photo && (
              <button onClick={removePhoto} className="btn btn-ghost btn-sm" style={{ fontSize: '0.8rem', color: '#ef4444' }}>
                <X size={13} /> Remove
              </button>
            )}
            <span style={{ fontSize: '0.72rem', color: 'hsl(var(--text-muted))' }}>JPG, PNG · max 2MB</span>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          style={{ display: 'none' }}
          onChange={handlePhotoUpload}
        />
      </div>

      {/* ── Info fields ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {fields.map(f => (
          <div key={f.key} style={{ gridColumn: f.key === 'name' || f.key === 'jobTitle' ? 'span 2' : undefined }}>
            <label className="label">{f.label}</label>
            <input
              type={f.type}
              className="input"
              placeholder={f.placeholder}
              value={(personal as Record<string, string>)[f.key] || ''}
              onChange={e => update(f.key, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
