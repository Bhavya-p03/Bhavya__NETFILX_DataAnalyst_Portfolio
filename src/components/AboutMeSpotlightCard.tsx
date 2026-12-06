import React, { useState } from 'react';
import { Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO, PORTRAIT_SRC } from '../data/portfolioData';

export const AboutMeSpotlightCard: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="relative border-b border-white/10 bg-[#0B0B0D] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 border-b border-white/10 pb-6"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-[#E50914] uppercase">
            EPISODE 05 · ABOUT ME
          </p>
          <h2 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
            THE ANALYST BEHIND THE DATA
          </h2>
        </motion.div>

        {/* Wide Editorial Split Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#18181C]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Portrait Column over Subtle Crimson Spotlight Gradient (5 cols) */}
            <div className="relative flex min-h-[320px] sm:min-h-[380px] items-end justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#2B080D] via-[#151519] to-[#0B0B0D] lg:col-span-5 lg:border-b-0 lg:border-r">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 65%, rgba(229, 9, 20, 0.35) 0%, transparent 70%)',
                }}
              />

              {!imageError ? (
                <img
                  src={PORTRAIT_SRC}
                  alt="Bhavya Polisetty"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="relative z-10 h-full max-h-[380px] w-auto object-contain object-bottom pt-6 drop-shadow-[0_14px_35px_rgba(0,0,0,0.9)]"
                />
              ) : (
                <div className="relative z-10 flex h-full w-full items-center justify-center font-display text-6xl text-[#E50914]">
                  BP
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#0B0B0D]/90 to-transparent" />
            </div>

            {/* Right Editorial Bio & 2x2 Quick-Facts Grid (7 cols) */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
                  <Quote className="h-4 w-4" />
                  <span>ANALYST SPOTLIGHT</span>
                </div>

                {/* Pull-Quote Bio */}
                <blockquote className="mt-4 font-sans text-lg sm:text-2xl font-semibold leading-relaxed text-white">
                  &ldquo;{CONTACT_INFO.aboutPullQuote}&rdquo;
                </blockquote>
              </div>

              {/* Clean 2x2 Quick-Facts Grid */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#1F1F24] p-4">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#9CA3AF] uppercase">
                    EDUCATION
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {CONTACT_INFO.degreeShort}, {CONTACT_INFO.college}
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#E50914] tabular-nums">
                    CGPA {CONTACT_INFO.cgpa} ({CONTACT_INFO.collegeYears})
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#1F1F24] p-4">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#9CA3AF] uppercase">
                    CURRENT ROLE
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {CONTACT_INFO.currentRole}, {CONTACT_INFO.currentCompany}
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-400 tabular-nums">
                    {CONTACT_INFO.experiencePeriod}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#1F1F24] p-4">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#9CA3AF] uppercase">
                    LOCATION
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {CONTACT_INFO.location}
                  </p>
                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    Open to On-Site, Hybrid &amp; Remote Opportunities
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#1F1F24] p-4">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#9CA3AF] uppercase">
                    TARGET ROLES
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {CONTACT_INFO.roles}
                  </p>
                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    Power BI · DAX · SQL Server · Python · UiPath
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
