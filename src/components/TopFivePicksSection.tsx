import React from 'react';
import { motion } from 'motion/react';
import { SectionId, TOP_FIVE_PICKS } from '../data/portfolioData';

interface TopFivePicksSectionProps {
  onNavigateSection: (sectionId: SectionId) => void;
}

export const TopFivePicksSection: React.FC<TopFivePicksSectionProps> = ({
  onNavigateSection,
}) => {
  return (
    <section
      id="top-picks"
      className="relative border-b border-white/10 bg-[#0B0B0D] py-16 sm:py-20"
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
              EPISODE 07 · TOP PICKS
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
              TOP 5 — BHAVYA&apos;S TOP PICKS FOR RECRUITERS
            </h2>
          </div>

          <p className="text-xs text-[#9CA3AF]">
            Click any card to jump directly to its proof section
          </p>
        </motion.div>

        {/* Top 5 Outlined Numerals + Vertical Gradient Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {TOP_FIVE_PICKS.map((item, idx) => (
            <motion.button
              key={item.rank}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onClick={() => onNavigateSection(item.targetId)}
              className="group relative flex items-end pt-4 pl-7 text-left focus-visible:outline-none cursor-pointer"
            >
              {/* Giant Outlined Bebas Neue Numeral Overlapping Left Edge */}
              <span
                aria-hidden="true"
                className="top-pick-numeral pointer-events-none absolute -left-1 bottom-2 z-20 text-[125px] sm:text-[140px] transition-transform duration-200 group-hover:scale-105"
              >
                {item.rank}
              </span>

              {/* Vertical Gradient Poster Card */}
              <div
                className={`relative z-10 flex min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${item.gradient} p-5 pl-9 shadow-xl transition-all duration-200 group-hover:scale-[1.04] group-hover:border-[#E50914] group-hover:shadow-[0_16px_40px_-10px_rgba(229,9,20,0.45)]`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold tracking-[0.22em] text-[#E50914] uppercase">
                      {item.category}
                    </span>
                    <span className="inline-flex h-5 w-4 items-center justify-center rounded-xs bg-[#E50914] font-display text-xs font-bold text-white">
                      B
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-[#E5E5E5]/90">
                    {item.subtitle}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#9CA3AF] group-hover:text-[#E5E5E5]">
                  {item.detail}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
