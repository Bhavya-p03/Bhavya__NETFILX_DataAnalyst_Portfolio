import React, { useEffect, useState } from 'react';
import { Play, SkipForward } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_INFO, PORTRAIT_SRC } from '../data/portfolioData';

interface CinematicIntroSplashProps {
  onComplete: () => void;
}

export const CinematicIntroSplash: React.FC<CinematicIntroSplashProps> = ({
  onComplete,
}) => {
  const [phase, setPhase] = useState<1 | 2>(1);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase(2);
    }, 1350);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0B0D] text-white overflow-hidden select-none">
      {/* Ambient Dark Crimson Vignette & Stage Lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 60%, rgba(229, 9, 20, 0.24) 0%, rgba(20, 20, 20, 0.45) 45%, rgba(11, 11, 13, 0.98) 80%)',
        }}
      />

      {/* Top-Right Glassmorphic Skip Intro Button */}
      <div className="absolute top-6 right-6 z-30">
        <button
          type="button"
          onClick={onComplete}
          className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold tracking-[0.22em] text-white/90 backdrop-blur-md transition-all duration-200 hover:border-[#E50914] hover:bg-[#E50914]/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>SKIP INTRO</span>
          <SkipForward className="h-3.5 w-3.5 text-[#E50914] transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {phase === 1 ? (
          <motion.div
            key="phase-1"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 1.14 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="mb-4 flex items-center justify-center gap-2.5">
              <span className="inline-flex h-7 w-5 items-center justify-center rounded-sm bg-[#E50914] font-display text-lg font-bold tracking-wider text-white shadow-[0_0_20px_rgba(229,9,20,0.65)]">
                B
              </span>
              <span className="text-xs font-semibold tracking-[0.35em] text-[#9CA3AF] uppercase">
                SERIES PRESENTATION
              </span>
            </div>
            <h1 className="font-sans text-xl sm:text-3xl md:text-4xl font-bold tracking-[0.35em] text-white uppercase">
              A POLISETTY ORIGINAL
            </h1>
          </motion.div>
        ) : (
          <motion.div
            key="phase-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex h-full w-full max-w-5xl flex-col items-center justify-between px-6 pt-16 pb-10 text-center"
          >
            {/* Top Kicker & Title Block */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <span className="mb-2 text-[11px] sm:text-xs font-semibold tracking-[0.32em] text-[#9CA3AF] uppercase">
                A POLISETTY ORIGINAL
              </span>
              <h1 className="font-display text-7xl sm:text-8xl md:text-9xl leading-none tracking-[0.06em] text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
                BHAVYA
              </h1>
              <div className="mt-1 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#E50914]/70" />
                <span className="font-display text-2xl sm:text-3xl tracking-[0.28em] text-[#E50914]">
                  THE SERIES
                </span>
                <span className="h-[1px] w-8 bg-[#E50914]/70" />
              </div>
            </motion.div>

            {/* Center Cutout Portrait with Crimson Radial Backlight */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-1 items-end justify-center w-full max-h-[48vh] sm:max-h-[52vh] my-2"
            >
              {/* Crimson Radial Glow Behind Portrait */}
              <div
                className="pointer-events-none absolute bottom-4 h-64 w-64 sm:h-80 sm:w-80 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(229, 9, 20, 0.45) 0%, rgba(229, 9, 20, 0.12) 55%, transparent 75%)',
                }}
              />

              {!imageError ? (
                <img
                  src={PORTRAIT_SRC}
                  alt="Bhavya Polisetty — Data Analyst & Power BI Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="relative z-10 h-full w-auto max-h-[46vh] sm:max-h-[50vh] object-contain drop-shadow-[0_16px_40px_rgba(0,0,0,0.95)]"
                />
              ) : (
                <div className="relative z-10 flex h-56 w-56 items-center justify-center rounded-2xl border border-white/10 bg-[#18181C] font-display text-6xl text-[#E50914]">
                  BP
                </div>
              )}

              {/* Bottom Fade into #0B0B0D */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/80 to-transparent" />
            </motion.div>

            {/* Bottom Tagline & Play CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="relative z-30 flex flex-col items-center gap-5"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#E5E5E5] uppercase">
                {CONTACT_INFO.introTagline}
              </p>

              <button
                type="button"
                onClick={onComplete}
                className="group flex items-center gap-3 rounded-full bg-[#E50914] px-9 py-3.5 text-sm font-bold tracking-[0.2em] text-white uppercase shadow-[0_0_32px_rgba(229,9,20,0.55)] transition-all duration-200 hover:scale-105 hover:bg-[#F40612] hover:shadow-[0_0_45px_rgba(244,6,18,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-white text-white transition-transform duration-200 group-hover:scale-110" />
                <span>PLAY</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
