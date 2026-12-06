import React, { useState } from 'react';
import { Code2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTRAIT_SRC, PROFILES, ProfileId } from '../data/portfolioData';

interface ProfilePickerGateProps {
  onSelectProfile: (profileId: ProfileId) => void;
  onReplayIntro: () => void;
}

export const ProfilePickerGate: React.FC<ProfilePickerGateProps> = ({
  onSelectProfile,
  onReplayIntro,
}) => {
  const [imageError, setImageError] = useState(false);

  const renderAvatar = (id: ProfileId) => {
    switch (id) {
      case 'bhavya':
        return (
          <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#2A090D] via-[#18181C] to-[#0B0B0D]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 65%, rgba(229, 9, 20, 0.35), transparent 70%)',
              }}
            />
            {!imageError ? (
              <img
                src={PORTRAIT_SRC}
                alt="Bhavya Polisetty"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="relative z-10 h-full w-full object-contain object-bottom pt-2 transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-display text-5xl text-white">
                B
              </div>
            )}
            {/* Tiny Crimson B Badge */}
            <span className="absolute top-2.5 left-2.5 z-20 inline-flex h-6 w-5 items-center justify-center rounded-xs bg-[#E50914] font-display text-sm font-bold text-white shadow-md">
              B
            </span>
          </div>
        );

      case 'recruiter':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#0F172A]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.22),transparent_60%)]" />
            <span className="relative z-10 font-display text-6xl sm:text-7xl tracking-wider text-white drop-shadow-md">
              R
            </span>
          </div>
        );

      case 'hiring_manager':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#059669] via-[#047857] to-[#064E3B]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.22),transparent_60%)]" />
            <Code2 className="relative z-10 h-14 w-14 sm:h-16 sm:w-16 text-white drop-shadow-md stroke-[2.2]" />
          </div>
        );

      case 'story':
        return (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#D97706] via-[#B45309] to-[#451A03]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.24),transparent_60%)]" />
            <Sparkles className="relative z-10 h-14 w-14 sm:h-16 sm:w-16 text-white drop-shadow-md stroke-[2.1]" />
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-between bg-[#0B0B0D] px-6 py-8 text-white overflow-y-auto">
      {/* Top Brand Header */}
      <div className="flex w-full max-w-6xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-5 items-center justify-center rounded-xs bg-[#E50914] font-display text-lg font-bold text-white">
            B
          </span>
          <span className="font-display text-2xl tracking-[0.14em] text-white">
            BHAVYA
          </span>
        </div>

        <button
          type="button"
          onClick={onReplayIntro}
          className="text-xs font-medium tracking-[0.2em] text-[#9CA3AF] uppercase transition-colors hover:text-white cursor-pointer whitespace-nowrap shrink-0"
        >
          Replay Intro
        </button>
      </div>

      {/* Main Profile Picker Grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="my-auto flex w-full max-w-4xl flex-col items-center py-8 text-center"
      >
        <span className="mb-2 text-xs font-semibold tracking-[0.28em] text-[#E50914] uppercase">
          SELECT VIEWING EXPERIENCE
        </span>
        <h1
          className="mb-10 font-sans text-3xl sm:text-5xl font-semibold tracking-tight text-white"
          style={{ textWrap: 'balance' }}
        >
          Who&apos;s watching?
        </h1>

        <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          {PROFILES.map((profile, idx) => (
            <motion.button
              key={profile.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              onClick={() => onSelectProfile(profile.id)}
              className="group flex flex-col items-center text-center focus-visible:outline-none cursor-pointer"
            >
              <div className="relative aspect-square w-32 sm:w-40 overflow-hidden rounded-lg border-2 border-white/10 bg-[#18181C] shadow-lg transition-all duration-200 group-hover:-translate-y-1.5 group-hover:scale-[1.04] group-hover:border-white group-hover:shadow-[0_14px_35px_rgba(229,9,20,0.3)] group-focus-visible:ring-2 group-focus-visible:ring-white">
                {renderAvatar(profile.id)}
              </div>

              <span className="mt-3.5 text-base sm:text-lg font-semibold text-[#E5E5E5] transition-colors duration-200 group-hover:text-white">
                {profile.name}
              </span>
              <span className="mt-1 max-w-[180px] text-xs leading-relaxed text-[#9CA3AF] transition-colors duration-200 group-hover:text-[#E5E5E5]">
                {profile.subtitle}
              </span>
            </motion.button>
          ))}
        </div>

        <p className="mt-12 max-w-xl text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
          Every profile watches the same true story of Bhavya Polisetty — it only
          changes what plays first.
        </p>
      </motion.div>

      <div className="h-4" />
    </div>
  );
};
