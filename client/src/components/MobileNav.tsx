'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, LayoutDashboard, Layers, Menu, X, LogOut,
  Sun, Moon, Sparkles, ChevronRight, User
} from 'lucide-react';
import { useAuthStore } from '@/lib/store';
import { useTheme } from '@/components/ThemeProvider';
import { getInitials } from '@/lib/utils';
import toast from 'react-hot-toast';

const NAV_LINKS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/templates', label: 'Templates', icon: Layers },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    router.push('/');
    toast.success('Logged out');
    setOpen(false);
  };

  return (
    <>
      {/* Top bar — mobile only */}
      <header style={{
        display: 'none',
        position: 'sticky', top: 0, zIndex: 100,
        background: 'hsl(var(--surface) / 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid hsl(var(--border))',
        padding: '0 16px',
        height: 56,
        alignItems: 'center',
        justifyContent: 'space-between',
      }} className="mobile-header">
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'linear-gradient(135deg,#6366f1,#9333ea)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <FileText size={14} color="white" />
          </div>
          <span style={{
            fontWeight: 800, fontSize: '0.95rem',
            background: 'linear-gradient(135deg,#6366f1,#9333ea)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>ResumeAI</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Theme toggle */}
          <button onClick={toggleTheme} className="btn btn-ghost btn-icon" style={{ padding: 8, width: 36, height: 36 }}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {/* Hamburger */}
          <button onClick={() => setOpen(true)} className="btn btn-ghost btn-icon" style={{ padding: 8, width: 36, height: 36 }}>
            <Menu size={18} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 200 }}
              onClick={() => setOpen(false)}
            />
            {/* Drawer panel */}
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              style={{
                position: 'fixed', left: 0, top: 0, bottom: 0, width: 280,
                background: 'hsl(var(--surface))',
                borderRight: '1px solid hsl(var(--border))',
                zIndex: 201, display: 'flex', flexDirection: 'column',
                boxShadow: '4px 0 40px rgba(0,0,0,0.15)',
              }}
            >
              {/* Header */}
              <div style={{ padding: '16px 20px', borderBottom: '1px solid hsl(var(--border))', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#6366f1,#9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FileText size={15} color="white" />
                  </div>
                  <span style={{ fontWeight: 800, background: 'linear-gradient(135deg,#6366f1,#9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ResumeAI Pro</span>
                </div>
                <button onClick={() => setOpen(false)} className="btn btn-ghost btn-icon" style={{ padding: 8 }}>
                  <X size={18} />
                </button>
              </div>

              {/* Nav links */}
              <nav style={{ flex: 1, padding: '12px 12px', overflowY: 'auto' }}>
                {NAV_LINKS.map(({ href, label, icon: Icon }) => {
                  const active = pathname.startsWith(href);
                  return (
                    <Link key={href} href={href} onClick={() => setOpen(false)} style={{ textDecoration: 'none' }}>
                      <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '11px 14px', borderRadius: 10, marginBottom: 4,
                        background: active ? 'hsl(var(--primary) / 0.1)' : 'transparent',
                        color: active ? 'hsl(var(--primary))' : 'hsl(var(--text-secondary))',
                        fontWeight: active ? 600 : 500, fontSize: '0.9rem',
                        transition: 'all 0.2s',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Icon size={17} />
                          {label}
                        </div>
                        {active && <ChevronRight size={14} />}
                      </div>
                    </Link>
                  );
                })}

                <div style={{ height: 1, background: 'hsl(var(--border))', margin: '8px 0' }} />

                {/* AI badge */}
                <div style={{ padding: '10px 14px', borderRadius: 10, background: 'linear-gradient(135deg, hsl(var(--primary) / 0.08), hsl(280 84% 60% / 0.08))', border: '1px solid hsl(var(--primary) / 0.2)', marginBottom: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--primary))' }}>
                    <Sparkles size={15} />
                    AI Features Active
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', marginTop: 2 }}>Gemini powered</div>
                </div>
              </nav>

              {/* User section */}
              <div style={{ padding: '12px 12px', borderTop: '1px solid hsl(var(--border))' }}>
                {/* Theme toggle */}
                <button
                  onClick={toggleTheme}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 14px', borderRadius: 10, marginBottom: 8,
                    background: 'hsl(var(--surface-2))', border: 'none', cursor: 'pointer',
                    color: 'hsl(var(--text-secondary))', fontSize: '0.875rem', fontWeight: 500,
                    transition: 'all 0.2s',
                  }}
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                  {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </button>

                {isAuthenticated && user && (
                  <div style={{ padding: '10px 14px', borderRadius: 10, background: 'hsl(var(--surface-2))', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#9333ea)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.8rem', flexShrink: 0 }}>
                      {getInitials(user.name)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'hsl(var(--text-muted))', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
                    </div>
                    <button onClick={handleLogout} className="btn btn-ghost btn-icon" style={{ padding: 6, flexShrink: 0 }} title="Logout">
                      <LogOut size={14} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
