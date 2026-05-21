'use client';
import type { Resume } from '@/lib/store';
import ModernTemplate from './ModernTemplate';
import ATSTemplate from './ATSTemplate';
import CreativeTemplate from './CreativeTemplate';
import CorporateTemplate from './CorporateTemplate';
import MinimalTemplate from './MinimalTemplate';
import ExecutiveTemplate from './ExecutiveTemplate';
import TechDarkTemplate from './TechDarkTemplate';

interface Props { resume: Resume; }

export default function ResumePreview({ resume }: Props) {
  const t = resume.template;
  if (t === 'ats')       return <ATSTemplate resume={resume} />;
  if (t === 'creative')  return <CreativeTemplate resume={resume} />;
  if (t === 'corporate') return <CorporateTemplate resume={resume} />;
  if (t === 'minimal')   return <MinimalTemplate resume={resume} />;
  if (t === 'executive') return <ExecutiveTemplate resume={resume} />;
  if (t === 'techdark')  return <TechDarkTemplate resume={resume} />;
  return <ModernTemplate resume={resume} />;
}

