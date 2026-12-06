import React from 'react';
import {
  Briefcase,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Printer,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO, EXPERIENCE_BULLETS } from '../data/portfolioData';

interface FullStoryResumeSectionProps {
  onOpenResumeModal: () => void;
}

export const FullStoryResumeSection: React.FC<FullStoryResumeSectionProps> = ({
  onOpenResumeModal,
}) => {
  return (
    <section
      id="full-story"
      className="relative border-b border-white/10 bg-[#0B0B0D] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#E50914] uppercase">
              EPISODE 01 · THE SCREENPLAY
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
              THE FULL STORY — EXECUTIVE DOSSIER
            </h2>
            <p className="mt-1 text-xs font-semibold tracking-[0.22em] text-[#9CA3AF] uppercase">
              STARRING: BHAVYA POLISETTY
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenResumeModal}
            className="flex items-center gap-2.5 rounded-md bg-[#E50914] px-5 py-2.5 text-xs font-bold tracking-[0.15em] text-white uppercase shadow-[0_0_25px_rgba(229,9,20,0.4)] transition-all duration-150 hover:bg-[#F40612] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save Resume</span>
          </button>
        </motion.div>

        {/* Quick KPI Stat Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          <div className="rounded-xl border border-white/10 bg-[#18181C] p-5">
            <p className="font-display text-4xl sm:text-5xl text-white tabular-nums">
              {CONTACT_INFO.cgpa}
            </p>
            <p className="mt-1 text-xs font-medium tracking-wider text-[#9CA3AF] uppercase">
              B.Tech CGPA (CSE AI &amp; ML)
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#18181C] p-5">
            <p className="font-display text-4xl sm:text-5xl text-white tabular-nums">
              8
            </p>
            <p className="mt-1 text-xs font-medium tracking-wider text-[#9CA3AF] uppercase">
              Verified Certifications
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#18181C] p-5">
            <p className="font-display text-4xl sm:text-5xl text-white tabular-nums">
              3
            </p>
            <p className="mt-1 text-xs font-medium tracking-wider text-[#9CA3AF] uppercase">
              Featured Originals
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#18181C] p-5">
            <p className="font-display text-2xl sm:text-3xl text-[#E50914] tabular-nums leading-tight">
              {CONTACT_INFO.experienceShort}
            </p>
            <p className="mt-2 text-xs font-medium tracking-wider text-[#9CA3AF] uppercase">
              Industry Experience · Xchange Techs
            </p>
          </div>
        </motion.div>

        {/* 2-Column Executive Dossier Layout */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Experience & Education (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="space-y-6 lg:col-span-8"
          >
            {/* Professional Experience Card */}
            <div className="rounded-2xl border border-white/10 bg-[#18181C] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-[#E50914]" />
                  <h3 className="font-display text-2xl tracking-[0.06em] text-white">
                    PROFESSIONAL EXPERIENCE
                  </h3>
                </div>
                <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                  {CONTACT_INFO.experiencePeriod}
                </span>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    {CONTACT_INFO.currentRole} | {CONTACT_INFO.currentCompany}
                  </h4>
                  <span className="text-xs font-medium text-[#9CA3AF]">
                    Power BI · SQL Server · UiPath REFramework · Excel
                  </span>
                </div>

                <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#E5E5E5]">
                  {EXPERIENCE_BULLETS.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E50914]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Education Card */}
            <div className="rounded-2xl border border-white/10 bg-[#18181C] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-[#E50914]" />
                  <h3 className="font-display text-2xl tracking-[0.06em] text-white">
                    EDUCATION
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#E5E5E5] tabular-nums">
                  {CONTACT_INFO.collegeYears}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {CONTACT_INFO.college}
                  </h4>
                  <p className="mt-1 text-sm text-[#E5E5E5]">
                    {CONTACT_INFO.degree}
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#1F1F24] px-4 py-2.5 text-right">
                  <span className="text-[11px] font-semibold tracking-wider text-[#9CA3AF] uppercase block">
                    Academic Standing
                  </span>
                  <span className="font-display text-2xl text-white tabular-nums">
                    CGPA: {CONTACT_INFO.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact, Core Focus & Quick Links (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="space-y-6 lg:col-span-4"
          >
            {/* Verified Contact & Links Card (Zero Phone Numbers) */}
            <div className="rounded-2xl border border-white/10 bg-[#18181C] p-6 sm:p-7">
              <h3 className="border-b border-white/10 pb-3.5 font-display text-2xl tracking-[0.06em] text-white">
                CONTACT &amp; VERIFIED LINKS
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                  <div>
                    <p className="text-xs font-medium text-[#9CA3AF] uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 font-medium text-white">
                      {CONTACT_INFO.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#9CA3AF] uppercase">
                      Email
                    </p>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="mt-0.5 block truncate font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#E50914]"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#9CA3AF] uppercase">
                      LinkedIn
                    </p>
                    <a
                      href={CONTACT_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#E50914]"
                    >
                      <span>linkedin.com/in/bhavya-polisetty</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Github className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#9CA3AF] uppercase">
                      GitHub
                    </p>
                    <a
                      href={CONTACT_INFO.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#E50914]"
                    >
                      <span>github.com/Bhavya-p03</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Focus & Target Roles Card */}
            <div className="rounded-2xl border border-white/10 bg-[#18181C] p-6 sm:p-7">
              <h3 className="border-b border-white/10 pb-3.5 font-display text-2xl tracking-[0.06em] text-white">
                CORE ANALYTICS FOCUS
              </h3>

              <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#E5E5E5]">
                <div>
                  <p className="text-xs font-semibold text-[#E50914] uppercase">
                    Target Roles
                  </p>
                  <p className="mt-1 font-medium text-white">
                    Data Analyst · BI Analyst · Power BI Developer
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase">
                    Primary Stack
                  </p>
                  <p className="mt-1 leading-relaxed text-[#E5E5E5]">
                    Power BI · DAX · SQL Server · Python (Pandas) · UiPath Studio &amp; REFramework · Microsoft Excel
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase">
                    Top Academic Credential
                  </p>
                  <p className="mt-1 leading-relaxed text-[#E5E5E5]">
                    NPTEL Data Mining &amp; DBMS (Elite · Top 5% of 10,000+ learners) · B.Tech CSE (AI &amp; ML) CGPA 7.8
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
