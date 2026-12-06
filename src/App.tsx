/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AboutMeSpotlightCard } from './components/AboutMeSpotlightCard';
import { CertificationsHonorsSection } from './components/CertificationsHonorsSection';
import { CinematicIntroSplash } from './components/CinematicIntroSplash';
import { ContinueExploringCarousel } from './components/ContinueExploringCarousel';
import { FullStoryResumeSection } from './components/FullStoryResumeSection';
import { HeroBanner } from './components/HeroBanner';
import { MyJourneyTimeline } from './components/MyJourneyTimeline';
import { NextEpisodeFooter } from './components/NextEpisodeFooter';
import { OriginalsProjectsShowcase } from './components/OriginalsProjectsShowcase';
import { ProfilePickerGate } from './components/ProfilePickerGate';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ResumeDossierModal } from './components/ResumeDossierModal';
import { SkillUniverseExplorer } from './components/SkillUniverseExplorer';
import { StickyTopNavbar } from './components/StickyTopNavbar';
import { TopFivePicksSection } from './components/TopFivePicksSection';
import {
  PROFILES,
  ProfileId,
  ProjectOriginal,
  SectionId,
} from './data/portfolioData';

type ViewMode = 'intro' | 'profiles' | 'portfolio';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('intro');
  const [activeProfile, setActiveProfile] = useState<ProfileId>('bhavya');
  const [selectedProject, setSelectedProject] =
    useState<ProjectOriginal | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const handleSelectProfile = (profileId: ProfileId) => {
    setActiveProfile(profileId);
    setViewMode('portfolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: SectionId | 'home') => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      const yOffset = -72;
      const y =
        targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const currentProfileObj =
    PROFILES.find((p) => p.id === activeProfile) || PROFILES[0];

  const renderSectionById = (sectionId: SectionId) => {
    switch (sectionId) {
      case 'full-story':
        return (
          <FullStoryResumeSection
            key="full-story"
            onOpenResumeModal={() => setIsResumeModalOpen(true)}
          />
        );
      case 'certifications':
        return <CertificationsHonorsSection key="certifications" />;
      case 'skills':
        return <SkillUniverseExplorer key="skills" />;
      case 'projects':
        return (
          <OriginalsProjectsShowcase
            key="projects"
            onSelectProject={(project) => setSelectedProject(project)}
          />
        );
      case 'about':
        return <AboutMeSpotlightCard key="about" />;
      case 'journey':
        return <MyJourneyTimeline key="journey" />;
      case 'top-picks':
        return (
          <TopFivePicksSection
            key="top-picks"
            onNavigateSection={handleNavigateSection}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#E5E5E5]">
      {/* 1. Cinematic Intro Splash (Skippable 2-Phase Reveal) */}
      {viewMode === 'intro' && (
        <CinematicIntroSplash onComplete={() => setViewMode('profiles')} />
      )}

      {/* 2. "Who's watching?" Profile Picker Gate */}
      {viewMode === 'profiles' && (
        <ProfilePickerGate
          onSelectProfile={handleSelectProfile}
          onReplayIntro={() => setViewMode('intro')}
        />
      )}

      {/* 3. Main Portfolio Experience */}
      {viewMode === 'portfolio' && (
        <>
          <StickyTopNavbar
            activeProfile={activeProfile}
            onSwitchProfile={() => setViewMode('profiles')}
            onNavigateSection={handleNavigateSection}
          />

          <main className="no-print">
            {/* Hero Banner */}
            <HeroBanner
              activeProfile={activeProfile}
              onPlayIntro={() => setViewMode('intro')}
              onOpenResumeModal={() => setIsResumeModalOpen(true)}
            />

            {/* "Continue Exploring" Horizontal Episode Carousel */}
            <ContinueExploringCarousel
              activeProfile={activeProfile}
              onNavigateSection={handleNavigateSection}
              onSelectProfile={(profId) => setActiveProfile(profId)}
            />

            {/* Dynamic Profile-Prioritized Sections */}
            {currentProfileObj.sectionOrder.map((sectionId) =>
              renderSectionById(sectionId)
            )}
          </main>

          {/* Footer CTA */}
          <NextEpisodeFooter
            onSwitchProfile={() => setViewMode('profiles')}
            onReplayIntro={() => setViewMode('intro')}
          />
        </>
      )}

      {/* Project Case Study Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Resume Dossier & A4 Print Modal */}
      <ResumeDossierModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
