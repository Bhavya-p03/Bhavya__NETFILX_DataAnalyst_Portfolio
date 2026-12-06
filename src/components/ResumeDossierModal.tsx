import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Printer,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AWARDS_AND_LEADERSHIP,
  CERTIFICATIONS,
  CONTACT_INFO,
  EXPERIENCE_BULLETS,
  ORIGINALS_PROJECTS,
  SKILL_GENRES,
} from '../data/portfolioData';

interface ResumeDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeDossierModal: React.FC<ResumeDossierModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [viewTheme, setViewTheme] = useState<'dark' | 'print-preview'>('dark');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPlainText = async () => {
    const plainResume = [
      `${CONTACT_INFO.name.toUpperCase()} — ${CONTACT_INFO.roles}`,
      `${CONTACT_INFO.location} | Email: ${CONTACT_INFO.email}`,
      `LinkedIn: ${CONTACT_INFO.linkedinUrl} | GitHub: ${CONTACT_INFO.githubUrl}`,
      '',
      'SUMMARY',
      CONTACT_INFO.heroSummary,
      '',
      'PROFESSIONAL EXPERIENCE',
      `${CONTACT_INFO.currentRole} | ${CONTACT_INFO.currentCompany} (${CONTACT_INFO.experiencePeriod})`,
      ...EXPERIENCE_BULLETS.map((b) => `- ${b}`),
      '',
      'EDUCATION',
      `${CONTACT_INFO.college} (${CONTACT_INFO.collegeYears})`,
      `${CONTACT_INFO.degree} | CGPA: ${CONTACT_INFO.cgpa}`,
      '',
      'TECHNICAL SKILLS',
      ...SKILL_GENRES.map(
        (g) => `${g.name}: ${g.skills.map((s) => s.name).join(', ')}`
      ),
      '',
      'FEATURED PROJECTS',
      ...ORIGINALS_PROJECTS.map(
        (p) =>
          `${p.title} (${p.stack.join(', ')}): ${p.summary} Impact: ${p.impact}`
      ),
      '',
      'CERTIFICATIONS (8)',
      ...CERTIFICATIONS.map(
        (c) => `- ${c.title} (${c.issuer}) — ${c.highlight}`
      ),
      '',
      'AWARDS & LEADERSHIP',
      ...AWARDS_AND_LEADERSHIP.map((a) => `- ${a.title}: ${a.description}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainResume);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <>
      {/* Dedicated Print-Only A4/Letter Resume Sheet (Always in DOM for @media print) */}
      <div className="print-only-resume hidden">
        <div className="mx-auto max-w-4xl bg-white p-6 text-gray-900">
          <div className="border-b-2 border-gray-900 pb-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 uppercase">
              {CONTACT_INFO.name}
            </h1>
            <p className="text-sm font-semibold text-gray-700">
              {CONTACT_INFO.roles}
            </p>
            <p className="mt-1 text-xs text-gray-600">
              {CONTACT_INFO.location} · {CONTACT_INFO.email} · LinkedIn:{' '}
              {CONTACT_INFO.linkedinUrl} · GitHub: {CONTACT_INFO.githubUrl}
            </p>
          </div>

          <div className="mt-3">
            <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase border-b border-gray-300 pb-1">
              Professional Summary
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-800">
              {CONTACT_INFO.heroSummary}
            </p>
          </div>

          <div className="mt-3">
            <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase border-b border-gray-300 pb-1">
              Professional Experience
            </h2>
            <div className="mt-1.5 flex items-baseline justify-between">
              <p className="text-xs font-bold text-gray-900">
                {CONTACT_INFO.currentRole} | {CONTACT_INFO.currentCompany}
              </p>
              <span className="text-xs font-semibold text-gray-700">
                {CONTACT_INFO.experiencePeriod}
              </span>
            </div>
            <ul className="mt-1 list-disc pl-4 space-y-1 text-xs leading-snug text-gray-800">
              {EXPERIENCE_BULLETS.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div className="mt-3">
            <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase border-b border-gray-300 pb-1">
              Education
            </h2>
            <div className="mt-1.5 flex items-baseline justify-between">
              <div>
                <p className="text-xs font-bold text-gray-900">
                  {CONTACT_INFO.college}
                </p>
                <p className="text-xs text-gray-800">{CONTACT_INFO.degree}</p>
              </div>
              <div className="text-right text-xs font-semibold text-gray-900">
                <p>{CONTACT_INFO.collegeYears}</p>
                <p>CGPA: {CONTACT_INFO.cgpa}</p>
              </div>
            </div>
          </div>

          <div className="mt-3">
            <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase border-b border-gray-300 pb-1">
              Technical Skills
            </h2>
            <div className="mt-1.5 space-y-1 text-xs text-gray-800">
              {SKILL_GENRES.map((g) => (
                <p key={g.id}>
                  <strong className="text-gray-900">{g.name}:</strong>{' '}
                  {g.skills.map((s) => s.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-3">
            <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase border-b border-gray-300 pb-1">
              Key Projects
            </h2>
            <div className="mt-1.5 space-y-2 text-xs text-gray-800">
              {ORIGINALS_PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="font-bold text-gray-900">
                    {proj.title}{' '}
                    <span className="font-normal text-gray-600">
                      ({proj.stack.join(' · ')})
                    </span>
                  </p>
                  <p className="mt-0.5 leading-snug">{proj.summary}</p>
                  <p className="mt-0.5 font-medium text-gray-900">
                    Impact: {proj.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-4">
            <div>
              <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase border-b border-gray-300 pb-1">
                Certifications (8)
              </h2>
              <ul className="mt-1.5 list-disc pl-4 space-y-0.5 text-xs text-gray-800">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    <strong>{c.title}</strong> ({c.issuer}) — {c.highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase border-b border-gray-300 pb-1">
                Awards &amp; Leadership
              </h2>
              <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs text-gray-800">
                {AWARDS_AND_LEADERSHIP.map((a) => (
                  <li key={a.id}>
                    <strong>{a.title}:</strong> {a.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Modal UI */}
      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#141418] text-white shadow-[0_25px_75px_rgba(0,0,0,0.95)]"
            >
              {/* Modal Top Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#18181C] px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-5 items-center justify-center rounded-xs bg-[#E50914] font-display text-base font-bold text-white">
                    B
                  </span>
                  <div>
                    <h3
                      id="resume-modal-title"
                      className="font-display text-2xl tracking-[0.06em] text-white"
                    >
                      BHAVYA POLISETTY — OFFICIAL RESUME DOSSIER
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">
                      B.Tech CSE (AI &amp; ML) · CGPA 7.8 · Software Associate @ Xchange Techs
                    </p>
                  </div>
                </div>

                {/* Toolbar Controls: View Mode Toggle + Copy + Print/Save PDF + Close */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center rounded-lg border border-white/10 bg-[#0B0B0D] p-1">
                    <button
                      type="button"
                      onClick={() => setViewTheme('dark')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        viewTheme === 'dark'
                          ? 'bg-[#E50914] text-white'
                          : 'text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      Dark Dossier
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewTheme('print-preview')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        viewTheme === 'print-preview'
                          ? 'bg-white text-[#0B0B0D]'
                          : 'text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      A4 Sheet View
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyPlainText}
                    className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1F1F24] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/30 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied Text</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#E50914]" />
                        <span>Copy ATS Text</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex items-center gap-2 rounded-lg bg-[#E50914] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(229,9,20,0.45)] transition-colors hover:bg-[#F40612] cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / Save PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close resume modal"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#1F1F24] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Dossier Content Area */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-8">
                {viewTheme === 'dark' ? (
                  <div className="mx-auto max-w-4xl space-y-6 rounded-xl border border-white/10 bg-[#18181C] p-6 sm:p-8">
                    {/* Header Block */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                      <div>
                        <p className="text-xs font-bold tracking-[0.25em] text-[#E50914] uppercase">
                          EXECUTIVE SCREENPLAY DOSSIER
                        </p>
                        <h1 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
                          {CONTACT_INFO.name.toUpperCase()}
                        </h1>
                        <p className="mt-1 text-sm font-semibold text-[#E5E5E5]">
                          {CONTACT_INFO.roles}
                        </p>
                        <p className="mt-1 text-xs text-[#9CA3AF]">
                          {CONTACT_INFO.location}
                        </p>
                      </div>

                      <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs text-[#E5E5E5]">
                        <a
                          href={CONTACT_INFO.emailHref}
                          className="hover:text-[#E50914] transition-colors"
                        >
                          {CONTACT_INFO.email}
                        </a>
                        <a
                          href={CONTACT_INFO.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#E50914] transition-colors"
                        >
                          <span>LinkedIn Profile</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={CONTACT_INFO.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#E50914] transition-colors"
                        >
                          <span>github.com/Bhavya-p03</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    {/* Summary */}
                    <div>
                      <h4 className="font-display text-xl tracking-[0.08em] text-[#E50914]">
                        EXECUTIVE SUMMARY
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#E5E5E5]">
                        {CONTACT_INFO.heroSummary}
                      </p>
                    </div>

                    {/* Professional Experience */}
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                        <h4 className="font-display text-xl tracking-[0.08em] text-[#E50914]">
                          PROFESSIONAL EXPERIENCE
                        </h4>
                        <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                          {CONTACT_INFO.experiencePeriod}
                        </span>
                      </div>
                      <p className="mt-3 text-base font-bold text-white">
                        {CONTACT_INFO.currentRole} | {CONTACT_INFO.currentCompany}
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E5E5E5]">
                        {EXPERIENCE_BULLETS.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E50914]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Education */}
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                        <h4 className="font-display text-xl tracking-[0.08em] text-[#E50914]">
                          EDUCATION
                        </h4>
                        <span className="text-xs font-semibold text-white tabular-nums">
                          {CONTACT_INFO.collegeYears} · CGPA: {CONTACT_INFO.cgpa}
                        </span>
                      </div>
                      <p className="mt-3 text-base font-bold text-white">
                        {CONTACT_INFO.college}
                      </p>
                      <p className="mt-0.5 text-sm text-[#E5E5E5]">
                        {CONTACT_INFO.degree} —{' '}
                        <strong className="text-white">
                          CGPA: {CONTACT_INFO.cgpa}
                        </strong>
                      </p>
                    </div>

                    {/* Technical Skills */}
                    <div>
                      <h4 className="border-b border-white/10 pb-2 font-display text-xl tracking-[0.08em] text-[#E50914]">
                        TECHNICAL SKILL UNIVERSE (6 GENRES)
                      </h4>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                        {SKILL_GENRES.map((g) => (
                          <div
                            key={g.id}
                            className="rounded-lg border border-white/10 bg-[#1F1F24] p-3.5"
                          >
                            <p className="font-bold text-white">{g.name}</p>
                            <p className="mt-1 text-xs leading-relaxed text-[#E5E5E5]/85">
                              {g.skills.map((s) => s.name).join(' · ')}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Featured Projects */}
                    <div>
                      <h4 className="border-b border-white/10 pb-2 font-display text-xl tracking-[0.08em] text-[#E50914]">
                        FEATURED PROJECTS (B ORIGINALS)
                      </h4>
                      <div className="mt-3 space-y-4">
                        {ORIGINALS_PROJECTS.map((proj) => (
                          <div
                            key={proj.id}
                            className="rounded-lg border border-white/10 bg-[#1F1F24] p-4"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <p className="text-sm font-bold text-white">
                                {proj.episode} — {proj.title}
                              </p>
                              <span className="text-xs text-[#9CA3AF]">
                                {proj.stack.join(' · ')}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#E5E5E5]">
                              {proj.summary}
                            </p>
                            <p className="mt-1.5 text-xs font-semibold text-white">
                              Impact: {proj.impact}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Certifications & Awards */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="border-b border-white/10 pb-2 font-display text-xl tracking-[0.08em] text-[#E50914]">
                          CERTIFICATIONS (8)
                        </h4>
                        <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#E5E5E5]">
                          {CERTIFICATIONS.map((c) => (
                            <li key={c.id}>
                              <strong className="text-white">{c.title}</strong>{' '}
                              ({c.issuer}) —{' '}
                              <span className="text-[#9CA3AF]">
                                {c.highlight}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="border-b border-white/10 pb-2 font-display text-xl tracking-[0.08em] text-[#F5C518]">
                          AWARDS &amp; LEADERSHIP (3)
                        </h4>
                        <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-[#E5E5E5]">
                          {AWARDS_AND_LEADERSHIP.map((a) => (
                            <li key={a.id}>
                              <strong className="text-white">{a.title}:</strong>{' '}
                              {a.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* High-Contrast A4/Letter Sheet View Inside Modal */
                  <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 sm:p-10 text-gray-900 shadow-2xl">
                    <div className="border-b-2 border-gray-900 pb-4">
                      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 uppercase">
                        {CONTACT_INFO.name}
                      </h1>
                      <p className="mt-0.5 text-sm font-semibold text-gray-700">
                        {CONTACT_INFO.roles}
                      </p>
                      <p className="mt-1.5 text-xs text-gray-600">
                        {CONTACT_INFO.location} · {CONTACT_INFO.email} ·{' '}
                        <a
                          href={CONTACT_INFO.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          LinkedIn
                        </a>{' '}
                        ·{' '}
                        <a
                          href={CONTACT_INFO.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          github.com/Bhavya-p03
                        </a>
                      </p>
                    </div>

                    <div className="mt-4">
                      <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900 uppercase">
                        Professional Summary
                      </h2>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-800">
                        {CONTACT_INFO.heroSummary}
                      </p>
                    </div>

                    <div className="mt-4">
                      <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900 uppercase">
                        Professional Experience
                      </h2>
                      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-gray-900">
                          {CONTACT_INFO.currentRole} |{' '}
                          {CONTACT_INFO.currentCompany}
                        </p>
                        <span className="text-xs font-semibold text-gray-700">
                          {CONTACT_INFO.experiencePeriod}
                        </span>
                      </div>
                      <ul className="mt-2 list-disc pl-5 space-y-1.5 text-xs sm:text-sm leading-snug text-gray-800">
                        {EXPERIENCE_BULLETS.map((bullet, i) => (
                          <li key={i}>{bullet}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4">
                      <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900 uppercase">
                        Education
                      </h2>
                      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            {CONTACT_INFO.college}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-800">
                            {CONTACT_INFO.degree}
                          </p>
                        </div>
                        <div className="text-right text-xs sm:text-sm font-bold text-gray-900">
                          <p>{CONTACT_INFO.collegeYears}</p>
                          <p>CGPA: {CONTACT_INFO.cgpa}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900 uppercase">
                        Technical Skills
                      </h2>
                      <div className="mt-2 space-y-1 text-xs sm:text-sm text-gray-800">
                        {SKILL_GENRES.map((g) => (
                          <p key={g.id}>
                            <strong className="text-gray-900">{g.name}:</strong>{' '}
                            {g.skills.map((s) => s.name).join(', ')}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900 uppercase">
                        Featured Projects
                      </h2>
                      <div className="mt-2 space-y-2.5 text-xs sm:text-sm text-gray-800">
                        {ORIGINALS_PROJECTS.map((proj) => (
                          <div key={proj.id}>
                            <p className="font-bold text-gray-900">
                              {proj.title}{' '}
                              <span className="font-normal text-gray-600">
                                ({proj.stack.join(' · ')})
                              </span>
                            </p>
                            <p className="mt-0.5 leading-snug">{proj.summary}</p>
                            <p className="mt-0.5 font-semibold text-gray-900">
                              Impact: {proj.impact}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900 uppercase">
                          Certifications (8)
                        </h2>
                        <ul className="mt-2 list-disc pl-5 space-y-1 text-xs text-gray-800">
                          {CERTIFICATIONS.map((c) => (
                            <li key={c.id}>
                              <strong>{c.title}</strong> ({c.issuer}) —{' '}
                              {c.highlight}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h2 className="border-b border-gray-300 pb-1 text-xs font-bold tracking-wider text-gray-900 uppercase">
                          Awards &amp; Leadership
                        </h2>
                        <ul className="mt-2 list-disc pl-5 space-y-1 text-xs text-gray-800">
                          {AWARDS_AND_LEADERSHIP.map((a) => (
                            <li key={a.id}>
                              <strong>{a.title}:</strong> {a.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#18181C] px-5 py-3.5 sm:px-7 text-xs text-[#9CA3AF]">
                <div className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>
                    Formatted for A4 / US Letter PDF printing via browser print dialog
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="font-semibold text-white hover:text-[#E50914] transition-colors cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
