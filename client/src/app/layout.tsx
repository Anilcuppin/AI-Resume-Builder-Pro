import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from '@/components/ThemeProvider';
import MobileNav from '@/components/MobileNav';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'ResumeAI Pro — AI-Powered Resume Builder',
  description:
    'Build professional, ATS-optimized resumes in minutes with the power of AI. Multiple templates, real-time preview, PDF export, and job description matching.',
  keywords: ['resume builder', 'AI resume', 'ATS resume', 'CV builder', 'job application'],
  authors: [{ name: 'Anil Uppin' }],
  openGraph: {
    title: 'ResumeAI Pro — AI-Powered Resume Builder',
    description: 'Build professional ATS-optimized resumes with AI in minutes.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={inter.variable} suppressHydrationWarning>
        <ThemeProvider>
          <MobileNav />
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: 'hsl(var(--surface))',
                color: 'hsl(var(--text-primary))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '12px',
                fontSize: '0.875rem',
                fontWeight: '500',
                boxShadow: 'var(--shadow)',
              },
              success: {
                iconTheme: { primary: 'hsl(158, 64%, 42%)', secondary: 'white' },
              },
              error: {
                iconTheme: { primary: 'hsl(0, 84%, 60%)', secondary: 'white' },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}

