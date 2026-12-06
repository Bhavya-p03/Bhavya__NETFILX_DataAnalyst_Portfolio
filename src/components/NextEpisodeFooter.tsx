import React from 'react';
import { Github, Linkedin, Mail, Play, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO } from '../data/portfolioData';

interface NextEpisodeFooterProps {
  onSwitchProfile: () => void;
  onReplayIntro: () => void;
}

export const NextEpisodeFooter: React.FC<NextEpisodeFooterProps> = ({
  onSwitchProfile,
  onReplayIntro,
}) => {
  return (
    <footer className="no-print relative overflow-hidden bg-[#0B0B0D] py-20 text-center text-white">
      {/* Subtle Crimson Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(229, 9, 20, 0.2) 0%, rgba(11, 11, 13, 0.96) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center"
        >
          <span className="text-xs font-semibold tracking-[0.28em] text-[#E50914] uppercase">
            THE NEXT EPISODE
          </span>

          <h2 className="mt-2 font-display text-6xl sm:text-7xl md:text-8xl tracking-[0.06em] text-white">
            TO BE CONTINUED...
          </h2>

          <p className="mt-3 text-xs sm:text-sm font-bold tracking-[0.22em] text-[#E5E5E5] uppercase">
            BHAVYA POLISETTY • DATA ANALYST | BI ANALYST | POWER BI DEVELOPER
          </p>

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            {/* Primary Crimson Pill Button */}
            <a
              href={CONTACT_INFO.emailHref}
              className="flex items-center gap-2.5 rounded-full bg-[#E50914] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_30px_rgba(229,9,20,0.5)] transition-all duration-150 hover:scale-105 hover:bg-[#F40612] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" />
              <span>LET&apos;S CONNECT</span>
            </a>

            {/* Secondary Dark Pill Buttons */}
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#18181C] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase transition-all duration-150 hover:border-[#E50914] hover:bg-[#1F1F24] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#E50914]" />
              <span>LINKEDIN</span>
            </a>

            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#18181C] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase transition-all duration-150 hover:border-[#E50914] hover:bg-[#1F1F24] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5 text-[#E50914]" />
              <span>GITHUB</span>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#18181C] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase transition-all duration-150 hover:border-[#E50914] hover:bg-[#1F1F24] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0"
            >
              <Mail className="h-3.5 w-3.5 text-[#E50914]" />
              <span>EMAIL</span>
            </a>
          </div>

          {/* Utility Links Below */}
          <div className="mt-10 flex items-center justify-center gap-4 text-xs font-semibold tracking-[0.2em] text-[#9CA3AF] uppercase">
            <button
              type="button"
              onClick={onSwitchProfile}
              className="flex items-center gap-1.5 transition-colors hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <Users className="h-3.5 w-3.5 text-[#E50914]" />
              <span>SWITCH PROFILE</span>
            </button>

            <span aria-hidden="true" className="text-white/25">
              ·
            </span>

            <button
              type="button"
              onClick={onReplayIntro}
              className="flex items-center gap-1.5 transition-colors hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5 text-[#E50914]" />
              <span>REPLAY INTRO</span>
            </button>
          </div>

          {/* Minimal Copyright Footer */}
          <div className="mt-10 border-t border-white/10 pt-6 w-full max-w-md">
            <p className="text-xs text-[#9CA3AF]">
              © 2026 Bhavya Polisetty · Visakhapatnam, India
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
