import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_GENRES } from '../data/portfolioData';

export const SkillUniverseExplorer: React.FC = () => {
  const [activeGenreId, setActiveGenreId] = useState<string>(
    SKILL_GENRES[0].id
  );

  const activeGenre =
    SKILL_GENRES.find((g) => g.id === activeGenreId) || SKILL_GENRES[0];

  const totalSkillsCount = SKILL_GENRES.reduce(
    (sum, g) => sum + g.skills.length,
    0
  );

  return (
    <section
      id="skills"
      className="relative border-b border-white/10 bg-[#0B0B0D] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-[#E50914] uppercase">
              EPISODE 03 · GENRES
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
              MY SKILL UNIVERSE
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#9CA3AF] tabular-nums">
            <Layers className="h-4 w-4 text-[#E50914]" />
            <span>6 Genres · {totalSkillsCount} Verified Technical Skills</span>
          </div>
        </motion.div>

        {/* Split-Panel Layout: Left Category Selector + Right Animated Skill Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Clickable Category List (4 cols) */}
          <div className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="Skill Genres"
              className="flex flex-col gap-2.5"
            >
              {SKILL_GENRES.map((genre) => {
                const isActive = genre.id === activeGenreId;
                return (
                  <button
                    key={genre.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGenreId(genre.id)}
                    className={`group relative flex w-full items-center justify-between overflow-hidden rounded-xl border px-5 py-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] cursor-pointer ${
                      isActive
                        ? 'border-[#E50914]/70 bg-[#1F1F24] text-white shadow-[0_8px_25px_rgba(229,9,20,0.2)]'
                        : 'border-white/10 bg-[#18181C] text-[#E5E5E5] hover:border-white/25 hover:bg-[#1F1F24]'
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <span
                        className={`block text-[10px] font-bold tracking-[0.24em] uppercase ${
                          isActive ? 'text-[#E50914]' : 'text-[#9CA3AF]'
                        }`}
                      >
                        {genre.code}
                      </span>
                      <span className="mt-0.5 block font-sans text-base font-bold text-white truncate">
                        {genre.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isActive ? 'text-[#E50914]' : 'text-[#9CA3AF]'
                        }`}
                      >
                        {genre.skills.length} skills
                      </span>
                    </div>

                    {/* Active Bottom Indicator Bar */}
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E50914]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Animated Skill Cards for Selected Genre (8 cols) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGenre.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-white/10 bg-[#18181C] p-6 sm:p-8"
              >
                {/* Active Genre Header */}
                <div className="border-b border-white/10 pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-[0.25em] text-[#E50914] uppercase">
                      {activeGenre.code} · {activeGenre.skills.length} VERIFIED CAPABILITIES
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-3xl sm:text-4xl tracking-[0.05em] text-white">
                    {activeGenre.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9CA3AF]">
                    {activeGenre.description}
                  </p>
                </div>

                {/* Skill Cards Grid */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {activeGenre.skills.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#1F1F24] p-5 transition-all duration-150 hover:scale-[1.03] hover:border-[#E50914]/60 hover:shadow-[0_10px_28px_-8px_rgba(229,9,20,0.3)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold tracking-[0.2em] text-[#9CA3AF] uppercase tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] font-medium text-[#E50914]">
                            {activeGenre.name}
                          </span>
                        </div>

                        <h4 className="mt-2 font-sans text-base sm:text-lg font-bold text-white">
                          {skill.name}
                        </h4>

                        <p className="mt-2 text-xs leading-relaxed text-[#E5E5E5]/85">
                          {skill.context}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
