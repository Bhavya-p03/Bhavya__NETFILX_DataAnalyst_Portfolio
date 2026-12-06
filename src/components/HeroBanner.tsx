import React, { useState } from 'react';
import { FileText, Github, Linkedin, Mail, Play } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CONTACT_INFO,
  PORTRAIT_SRC,
  PROFILES,
  ProfileId,
} from '../data/portfolioData';

interface HeroBannerProps {
  activeProfile: ProfileId;
  onPlayIntro: () => void;
  onOpenResumeModal: () => void;
  onResetOrder?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  activeProfile,
  onPlayIntro,
  onOpenResumeModal,
}) => {
  const [imageError, setImageError] = useState(false);
  const profileObj =
    PROFILES.find((p) => p.id === activeProfile) || PROFILES[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0B0D] pt-6 pb-12 lg:py-16"
    >
      {/* Subtle Crimson Radial Backlight & Ambient Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 45%, rgba(229, 9, 20, 0.22) 0%, rgba(20, 20, 24, 0.4) 45%, rgba(11, 11, 13, 1) 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            {/* B SERIES Kicker */}
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-flex h-6 w-5 items-center justify-center rounded-xs bg-[#E50914] font-display text-base font-bold text-white shadow-[0_0_15px_rgba(229,9,20,0.6)]">
                B
              </span>
              <span className="text-xs font-semibold tracking-[0.28em] text-[#E5E5E5] uppercase">
                SERIES
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="text-xs font-medium text-[#9CA3AF]">
                Viewing as <strong className="text-white">{profileObj.name}</strong> ({profileObj.badgeText})
              </span>
            </div>

            {/* Giant Condensed Title: BHAVYA + THE SERIES */}
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-[0.04em] text-white">
                BHAVYA
              </h1>
              <span className="font-display text-3xl sm:text-4xl tracking-[0.22em] text-[#E50914]">
                THE SERIES
              </span>
            </div>

            {/* Unboxed Metadata Row with Subtle Separators */}
            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-medium text-[#E5E5E5] tabular-nums">
              <span className="font-semibold text-emerald-400">
                2024 – Present
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>{CONTACT_INFO.degreeShort}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="font-semibold text-white">
                CGPA {CONTACT_INFO.cgpa}
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>3 Originals</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>8 Certifications</span>
            </div>

            {/* Uppercase Role Line */}
            <p className="mt-4 text-xs sm:text-sm font-bold tracking-[0.2em] text-[#E50914] uppercase">
              {CONTACT_INFO.roleLineUpper}
            </p>

            {/* Concise Verified Summary */}
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E5E5E5]/90">
              {CONTACT_INFO.heroSummary}
            </p>

            {/* Primary & Secondary Action Row + Social Icon Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {/* Primary White Button: Play Intro */}
              <button
                type="button"
                onClick={onPlayIntro}
                className="group flex items-center gap-2.5 rounded-md bg-white px-6 py-3 text-sm font-bold text-[#0B0B0D] shadow-md transition-all duration-150 hover:bg-white/90 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-[#0B0B0D] text-[#0B0B0D]" />
                <span>Play Intro</span>
              </button>

              {/* Secondary Dark Glass Button: View Resume */}
              <button
                type="button"
                onClick={onOpenResumeModal}
                className="flex items-center gap-2.5 rounded-md border border-white/20 bg-[#1F1F24]/90 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-150 hover:border-white/40 hover:bg-[#27272E] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="h-4 w-4 text-[#E50914]" />
                <span>View Resume</span>
              </button>

              {/* Compact Circular Icon Buttons for LinkedIn, GitHub, Email */}
              <div className="flex items-center gap-2.5 pl-1">
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bhavya Polisetty on LinkedIn"
                  title="LinkedIn Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#18181C] text-[#E5E5E5] transition-all duration-150 hover:border-[#E50914] hover:bg-[#E50914]/15 hover:text-white hover:scale-105"
                >
                  <Linkedin className="h-4 w-4" />
                </a>

                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bhavya Polisetty on GitHub"
                  title="GitHub Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#18181C] text-[#E5E5E5] transition-all duration-150 hover:border-[#E50914] hover:bg-[#E50914]/15 hover:text-white hover:scale-105"
                >
                  <Github className="h-4 w-4" />
                </a>

                <a
                  href={CONTACT_INFO.emailHref}
                  aria-label="Email Bhavya Polisetty"
                  title={CONTACT_INFO.email}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#18181C] text-[#E5E5E5] transition-all duration-150 hover:border-[#E50914] hover:bg-[#E50914]/15 hover:text-white hover:scale-105"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-end justify-center lg:col-span-5"
          >
            <div className="relative flex h-[340px] sm:h-[400px] lg:h-[440px] w-full max-w-md items-end justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#1A0D10] via-[#141418] to-[#0B0B0D]">
              {/* Soft Crimson Radial Glow Behind Her Shoulders */}
              <div
                className="pointer-events-none absolute bottom-8 h-72 w-72 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(229, 9, 20, 0.42) 0%, rgba(229, 9, 20, 0.12) 60%, transparent 80%)',
                }}
              />

              {!imageError ? (
                <img
                  src={PORTRAIT_SRC}
                  alt="Bhavya Polisetty — Data Analyst, BI Analyst, Power BI Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="relative z-10 h-full w-auto object-contain object-bottom pt-4 drop-shadow-[0_18px_38px_rgba(0,0,0,0.95)]"
                />
              ) : (
                <div className="relative z-10 flex h-full w-full items-center justify-center font-display text-6xl text-[#E50914]">
                  BHAVYA
                </div>
              )}

              {/* Bottom Linear Gradient Fade Into #0B0B0D */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/80 to-transparent" />

              {/* Subtle Bottom Location Caption */}
              <div className="absolute bottom-3.5 left-4 right-4 z-30 flex items-center justify-between text-xs text-[#9CA3AF]">
                <span>{CONTACT_INFO.currentRole} @ {CONTACT_INFO.currentCompany}</span>
                <span>Visakhapatnam, India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
