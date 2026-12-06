import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import {
  EPISODE_CAROUSEL,
  PROFILES,
  ProfileId,
  SectionId,
} from '../data/portfolioData';

interface ContinueExploringCarouselProps {
  activeProfile: ProfileId;
  onNavigateSection: (sectionId: SectionId) => void;
  onSelectProfile: (profileId: ProfileId) => void;
}

export const ContinueExploringCarousel: React.FC<
  ContinueExploringCarouselProps
> = ({ activeProfile, onNavigateSection, onSelectProfile }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 340;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const currentProfile =
    PROFILES.find((p) => p.id === activeProfile) || PROFILES[0];

  return (
    <section
      aria-label="Continue Exploring Episodes"
      className="no-print relative border-b border-white/5 bg-[#141414] py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Carousel Header + Profile Focus Indicator */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.25em] text-[#E50914] uppercase">
              CONTINUE EXPLORING · 7 EPISODES
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl tracking-[0.06em] text-white">
              EPISODE GUIDE &amp; QUICK JUMP
            </h2>
            <p className="mt-0.5 text-xs text-[#9CA3AF]">
              Active Profile: <strong className="text-white">{currentProfile.name}</strong> — {currentProfile.focusDescription}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Profile Mode Pill Switcher */}
            <div className="hidden md:flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B0B0D] p-1">
              {PROFILES.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => onSelectProfile(prof.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeProfile === prof.id
                      ? 'bg-[#E50914] text-white'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {prof.name}
                </button>
              ))}
            </div>

            {/* Carousel Left / Right Scroll Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                aria-label="Scroll episodes left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#18181C] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]/20 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                aria-label="Scroll episodes right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#18181C] text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914]/20 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Episode Cards Strip */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory"
        >
          {EPISODE_CAROUSEL.map((item) => {
            const priorityIndex =
              currentProfile.sectionOrder.indexOf(item.targetId) + 1;

            return (
              <button
                key={item.episode}
                type="button"
                onClick={() => onNavigateSection(item.targetId)}
                className={`group relative flex min-w-[260px] sm:min-w-[290px] snap-start flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${item.gradient} p-5 text-left transition-all duration-200 hover:scale-[1.04] hover:border-[#E50914]/80 hover:shadow-[0_14px_35px_-10px_rgba(229,9,20,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] cursor-pointer`}
              >
                {/* Top Row: Episode Number + Hover Play Badge */}
                <div className="flex w-full items-center justify-between">
                  <span className="text-[11px] font-bold tracking-[0.24em] text-[#E50914] uppercase">
                    {item.episode}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-[#9CA3AF] tabular-nums">
                      Up #{priorityIndex}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 group-hover:bg-[#E50914] group-hover:scale-110">
                      <Play className="h-3.5 w-3.5 fill-white text-white" />
                    </span>
                  </div>
                </div>

                {/* Middle Title & Subtitle */}
                <div className="my-5">
                  <h3 className="font-display text-2xl tracking-[0.05em] text-white group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#E5E5E5]/85">
                    {item.subtitle}
                  </p>
                </div>

                {/* Bottom Metadata Line */}
                <div className="mb-2 flex items-center justify-between text-[11px] text-[#9CA3AF]">
                  <span>{item.durationTag}</span>
                  <span className="tabular-nums">{item.progress}% Match</span>
                </div>

                {/* Crimson Progress Bar Along Bottom Edge */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
                  <div
                    className="h-full bg-[#E50914] transition-all duration-300 group-hover:bg-[#F40612]"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
