import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { JOURNEY_SEASONS } from '../data/portfolioData';

export const MyJourneyTimeline: React.FC = () => {
  const [activeSeasonId, setActiveSeasonId] = useState<string>(
    JOURNEY_SEASONS[0].id
  );

  const activeSeason =
    JOURNEY_SEASONS.find((s) => s.id === activeSeasonId) || JOURNEY_SEASONS[0];

  return (
    <section
      id="journey"
      className="relative border-b border-white/10 bg-[#141414] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#E50914] uppercase">
              EPISODE 06 · SEASONS &amp; EPISODES
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
              MY JOURNEY — 4 SEASONS OF GROWTH
            </h2>
          </div>

          {/* Interactive Season Tabs (Season 01 to Season 04) */}
          <div
            role="tablist"
            aria-label="Journey Seasons"
            className="flex flex-wrap items-center gap-2"
          >
            {JOURNEY_SEASONS.map((season) => {
              const isSelected = season.id === activeSeasonId;
              return (
                <button
                  key={season.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSeasonId(season.id)}
                  className={`rounded-lg border px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-[#E50914] bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]'
                      : 'border-white/15 bg-[#18181C] text-[#E5E5E5] hover:border-white/30 hover:bg-[#1F1F24]'
                  }`}
                >
                  <span>{season.seasonCode}</span>
                  <span className="ml-1.5 font-normal opacity-80 tabular-nums">
                    ({season.years})
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active Season Overview Banner + Episode Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Season Synopsis Card */}
            <div className="rounded-2xl border border-white/10 bg-[#18181C] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-[0.24em] text-[#E50914] uppercase">
                  {activeSeason.seasonCode.toUpperCase()} · {activeSeason.years}
                </span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF]">
                  <Calendar className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>{activeSeason.theme}</span>
                </span>
              </div>

              <h3 className="mt-2 font-display text-3xl sm:text-4xl tracking-[0.05em] text-white">
                {activeSeason.seasonCode.toUpperCase()} — {activeSeason.title.toUpperCase()} ({activeSeason.years})
              </h3>
              <p className="mt-2 max-w-4xl text-sm sm:text-base leading-relaxed text-[#E5E5E5]">
                {activeSeason.summary}
              </p>
            </div>

            {/* Season Episodes Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {activeSeason.episodes.map((ep, idx) => (
                <div
                  key={ep.epCode}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1F1F24] p-6 sm:p-7 transition-all duration-200 hover:border-[#E50914]/60 hover:shadow-[0_12px_32px_-10px_rgba(229,9,20,0.3)]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold tracking-[0.2em] text-[#E50914] uppercase tabular-nums">
                      <span>{ep.epCode}</span>
                      <span className="text-[#9CA3AF]">{ep.period}</span>
                    </div>

                    <h4 className="mt-3 font-sans text-lg sm:text-xl font-bold text-white">
                      0{idx + 1}. {ep.title}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#E5E5E5]/90">
                      {ep.description}
                    </p>
                  </div>

                  {/* Unboxed Highlights Row with Separators */}
                  <div className="mt-5 border-t border-white/10 pt-3.5 text-xs font-medium text-[#9CA3AF]">
                    {ep.highlights.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
