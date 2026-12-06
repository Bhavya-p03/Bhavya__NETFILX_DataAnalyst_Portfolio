import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectOriginal } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: ProjectOriginal | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#18181C] text-white shadow-[0_25px_70px_rgba(0,0,0,0.9)]"
          >
            {/* Header Banner */}
            <div
              className={`relative border-b border-white/10 bg-gradient-to-br ${project.gradient} p-6 sm:p-8`}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:border-[#E50914] hover:bg-[#E50914] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-5 items-center justify-center rounded-xs bg-[#E50914] font-display text-sm font-bold text-white">
                  B
                </span>
                <span className="text-xs font-bold tracking-[0.25em] text-white/90 uppercase">
                  ORIGINAL · {project.episode}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 pr-10 font-display text-3xl sm:text-4xl tracking-[0.04em] text-white"
              >
                {project.title}
              </h3>

              <p className="mt-1 text-sm font-medium text-[#E5E5E5]/85">
                {project.subtitle}
              </p>

              <p className="mt-4 text-xs font-semibold text-white/90">
                Stack: {project.stack.join(' · ')}
              </p>
            </div>

            {/* Body */}
            <div className="max-h-[65vh] overflow-y-auto p-6 sm:p-8 space-y-6">
              {/* Executive Impact Callout */}
              <div className="rounded-xl border border-[#E50914]/40 bg-[#1F1F24] p-5">
                <p className="text-xs font-bold tracking-[0.22em] text-[#E50914] uppercase">
                  EXECUTIVE IMPACT
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-white">
                  {project.impact}
                </p>
              </div>

              {/* Technical Execution Breakdown */}
              <div>
                <h4 className="font-display text-2xl tracking-[0.06em] text-white">
                  TECHNICAL EXECUTION &amp; ARCHITECTURE
                </h4>
                <ul className="mt-3.5 space-y-3 text-sm leading-relaxed text-[#E5E5E5]">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Deliverables */}
              <div>
                <h4 className="font-display text-xl tracking-[0.06em] text-white">
                  KEY DELIVERABLES
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.keyDeliverables.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-white/10 bg-[#1F1F24] px-4 py-3 text-xs font-semibold text-[#E5E5E5]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#141418] px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/15 bg-[#1F1F24] px-5 py-2.5 text-xs font-semibold text-[#E5E5E5] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                Close
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#E50914] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#F40612]"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
