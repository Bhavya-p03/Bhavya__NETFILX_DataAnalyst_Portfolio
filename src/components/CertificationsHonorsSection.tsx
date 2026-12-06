import React from 'react';
import { Award, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import {
  AWARDS_AND_LEADERSHIP,
  CERTIFICATIONS,
} from '../data/portfolioData';

export const CertificationsHonorsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative border-b border-white/10 bg-[#141414] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#E50914] uppercase">
              EPISODE 02 · CERTIFICATIONS &amp; HONORS
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
              CERTIFICATIONS &amp; TOP MOMENTS
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-medium text-[#9CA3AF] tabular-nums">
            <span>8 Verified Certifications</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F5C518]">3 Leadership &amp; Award Honors</span>
          </div>
        </motion.div>

        {/* PART A: 8 Certifications Grid */}
        <div className="mb-14">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#E50914]" />
              <h3 className="font-display text-2xl sm:text-3xl tracking-[0.06em] text-white">
                PART A — VERIFIED CERTIFICATIONS (8)
              </h3>
            </div>
            <span className="text-xs text-[#9CA3AF] hidden sm:inline">
              NPTEL · Microsoft &amp; LinkedIn · GDG · Talentio · AWS · Flipkart · SAWIT.AI
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${cert.gradient} p-6 transition-all duration-200 hover:scale-[1.04] ${cert.borderGlow}`}
              >
                <div>
                  {/* Top Kicker Row */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.18em] text-[#E5E5E5]/80 uppercase">
                    <span>0{index + 1} · CREDENTIAL</span>
                    <span className="text-white/90">{cert.badge}</span>
                  </div>

                  {/* Certification Title */}
                  <h4 className="mt-4 font-sans text-lg font-bold leading-snug text-white">
                    {cert.title}
                  </h4>

                  {/* Issuer */}
                  <p className="mt-1.5 text-xs font-semibold text-[#E5E5E5]/85">
                    {cert.issuer}
                  </p>
                </div>

                {/* Highlight / Percentile Proof */}
                <div className="mt-5 border-t border-white/10 pt-3.5">
                  <p className="text-xs leading-relaxed text-[#E5E5E5]/90 tabular-nums">
                    {cert.highlight}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* PART B: Top Moments — Awards & Leadership (3 Gold-Accented Prestige Cards) */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Trophy className="h-5 w-5 text-[#F5C518]" />
              <h3 className="font-display text-2xl sm:text-3xl tracking-[0.06em] text-white">
                PART B — TOP MOMENTS: AWARDS &amp; LEADERSHIP (3)
              </h3>
            </div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase hidden sm:inline">
              PRESTIGE HONORS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {AWARDS_AND_LEADERSHIP.map((award, idx) => (
              <motion.article
                key={award.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#29200B] via-[#1A1815] to-[#141418] p-6 sm:p-7 transition-all duration-200 hover:scale-[1.04] hover:border-[#F5C518] hover:shadow-[0_14px_38px_-10px_rgba(245,197,24,0.35)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#F5C518] uppercase">
                      {award.metricTag}
                    </span>
                    <Award className="h-5 w-5 text-[#D4AF37] transition-transform duration-200 group-hover:scale-110" />
                  </div>

                  <h4 className="mt-4 font-sans text-xl font-bold text-white">
                    {award.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-[#D4AF37]">
                    {award.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#E5E5E5]/90 tabular-nums">
                    {award.description}
                  </p>
                </div>

                <div className="mt-6 h-0.5 w-full bg-gradient-to-r from-[#F5C518]/70 via-[#D4AF37]/30 to-transparent" />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
