import React from 'react';
import { ArrowUpRight, Eye, Film } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ORIGINALS_PROJECTS,
  ProjectOriginal,
} from '../data/portfolioData';

interface OriginalsProjectsShowcaseProps {
  onSelectProject: (project: ProjectOriginal) => void;
}

export const OriginalsProjectsShowcase: React.FC<
  OriginalsProjectsShowcaseProps
> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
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
              EPISODE 04 · ORIGINALS
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
              B ORIGINALS — FEATURED CASE STUDIES
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#9CA3AF]">
            <Film className="h-4 w-4 text-[#E50914]" />
            <span>3 Flagship Data, BI &amp; Automation Productions</span>
          </div>
        </motion.div>

        {/* 3 Netflix Originals Poster-Style Project Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {ORIGINALS_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#18181C] transition-all duration-200 hover:scale-[1.03] hover:border-[#E50914]/80 hover:shadow-[0_18px_45px_-12px_rgba(229,9,20,0.4)]"
            >
              <div>
                {/* Poster Header Cover */}
                <div
                  className={`relative overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.gradient} p-6 sm:p-7`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-5 items-center justify-center rounded-xs bg-[#E50914] font-display text-sm font-bold text-white">
                        B
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.24em] text-white/90 uppercase">
                        ORIGINAL
                      </span>
                    </div>

                    <span className="font-display text-2xl tracking-[0.12em] text-[#E50914]">
                      {project.episode}
                    </span>
                  </div>

                  <h3 className="mt-5 font-sans text-xl sm:text-2xl font-bold leading-snug text-white">
                    {project.title}
                  </h3>

                  {/* Unboxed Tech Stack Line */}
                  <p className="mt-3 text-xs font-semibold text-[#E5E5E5]/90">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                {/* Card Body: Summary & Impact Callout */}
                <div className="p-6 sm:p-7 space-y-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9CA3AF] uppercase">
                      SYNOPSIS
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E5E5E5]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#1F1F24] p-4">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[#E50914] uppercase">
                      BUSINESS IMPACT
                    </p>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-white">
                      {project.impact}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex items-center gap-3 border-t border-white/10 bg-[#141418] px-6 py-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#0B0B0D] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View Details</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#1F1F24] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E50914]" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
