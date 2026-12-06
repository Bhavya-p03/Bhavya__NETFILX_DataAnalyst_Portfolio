import React, { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { PROFILES, ProfileId, SectionId } from '../data/portfolioData';

interface StickyTopNavbarProps {
  activeProfile: ProfileId;
  onSwitchProfile: () => void;
  onNavigateSection: (sectionId: SectionId | 'home') => void;
}

const NAV_ITEMS: { label: string; target: SectionId | 'home' }[] = [
  { label: 'Home', target: 'home' },
  { label: 'Full Story', target: 'full-story' },
  { label: 'Certifications', target: 'certifications' },
  { label: 'Skills', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'About', target: 'about' },
  { label: 'Journey', target: 'journey' },
  { label: 'Top Picks', target: 'top-picks' },
];

export const StickyTopNavbar: React.FC<StickyTopNavbarProps> = ({
  activeProfile,
  onSwitchProfile,
  onNavigateSection,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentProfileObj =
    PROFILES.find((p) => p.id === activeProfile) || PROFILES[0];

  return (
    <header
      className={`no-print sticky top-0 z-30 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0B0B0D]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.7)]'
          : 'border-b border-white/5 bg-gradient-to-b from-[#0B0B0D]/90 to-[#0B0B0D]/40 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigateSection('home')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="inline-flex h-7 w-5 items-center justify-center rounded-xs bg-[#E50914] font-display text-lg font-bold text-white shadow-[0_0_12px_rgba(229,9,20,0.5)]">
            B
          </span>
          <span className="font-display text-2xl tracking-[0.14em] text-white">
            BHAVYA
          </span>
        </button>

        {/* Zone 2: Smooth-Scroll Navigation Links */}
        <nav
          aria-label="Primary Portfolio Sections"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#E5E5E5]"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => onNavigateSection(item.target)}
              className="relative py-1 text-xs font-medium tracking-wide text-[#E5E5E5]/85 transition-colors duration-150 hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#E50914] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Active Profile Switcher Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSwitchProfile}
            title={`Viewing as ${currentProfileObj.name} — Click to switch profile`}
            className="flex items-center gap-2 rounded-md border border-white/15 bg-[#18181C] px-3.5 py-2 text-xs font-medium text-white transition-all duration-150 hover:border-[#E50914] hover:bg-[#1F1F24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Users className="h-3.5 w-3.5 text-[#E50914]" />
            <span>{currentProfileObj.name} · Switch Profile</span>
          </button>
        </div>
      </div>

      {/* Compact Horizontal Nav Bar for Mobile / Tablet */}
      <div className="flex lg:hidden items-center gap-5 overflow-x-auto border-t border-white/5 px-4 py-2 text-xs font-medium text-[#9CA3AF]">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.target}
            type="button"
            onClick={() => onNavigateSection(item.target)}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
};
