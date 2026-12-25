import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ArchitecturalProject } from '../data/projects';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';

interface ProjectLightboxProps {
  projects: ArchitecturalProject[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onOpenProject: (slug: string) => void;
  reducedMotion: boolean;
}

export function ProjectLightbox({
  projects,
  activeIndex,
  onClose,
  onChangeIndex,
  onOpenProject,
  reducedMotion,
}: ProjectLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < projects.length;
  const activeProject = isOpen ? projects[activeIndex] : null;

  useAccessibleDialog({
    isOpen,
    onClose,
    dialogRef,
    initialFocusRef: closeBtnRef,
  });

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleArrows = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % projects.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [isOpen, activeIndex, projects.length, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeProject && activeIndex !== null && (
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#121210]/96 p-4 text-[#F9F7F2] backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 border-b border-[#F9F7F2]/12 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#EDE8DF]/82 tabular-nums">
              <span className="font-medium text-[#C4AC90]">
                {activeProject.index} / {String(projects.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeProject.categoryLabel}</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span className="hidden text-[#EDE8DF]/65 sm:inline">
                {activeProject.fictionalSpecification.illustrativeFootprint}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-[11px] text-[#EDE8DF]/55 md:inline">
                Use Arrow Keys or Esc
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox preview"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] transition-colors hover:bg-[#F9F7F2] hover:text-[#181816]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center HD architectural plate */}
          <div
            className="relative mx-auto my-4 flex w-full max-w-[1240px] flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + projects.length) % projects.length)}
              aria-label="Previous project"
              className="mr-4 hidden h-12 w-12 shrink-0 items-center justify-center border border-[#F9F7F2]/22 text-[#F9F7F2] transition-colors hover:border-[#F9F7F2] hover:bg-[#F9F7F2] hover:text-[#181816] sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex max-h-[68vh] w-full flex-col items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeProject.id}
                  src={activeProject.coverImage}
                  srcSet={activeProject.coverSrcSet}
                  sizes="90vw"
                  alt={activeProject.coverAlt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 1.01 }}
                  transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[66vh] w-auto max-w-full border border-[#F9F7F2]/12 object-contain shadow-2xl"
                />
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % projects.length)}
              aria-label="Next project"
              className="ml-4 hidden h-12 w-12 shrink-0 items-center justify-center border border-[#F9F7F2]/22 text-[#F9F7F2] transition-colors hover:border-[#F9F7F2] hover:bg-[#F9F7F2] hover:text-[#181816] sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom caption & controls */}
          <div
            className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 border-t border-[#F9F7F2]/12 pt-4 sm:flex-row sm:items-end sm:justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h2 id="lightbox-project-title" className="font-serif text-2xl text-[#F9F7F2] sm:text-3xl">
                {activeProject.name}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#EDE8DF]/75">
                {activeProject.conceptSummary}
              </p>
              <p className="mt-2 text-xs text-[#C4AC90]">
                {activeProject.materials.join(' / ')}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + projects.length) % projects.length)}
                aria-label="Previous project"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] sm:hidden"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % projects.length)}
                aria-label="Next project"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] sm:hidden"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenProject(activeProject.slug);
                }}
                className="inline-flex items-center gap-2 whitespace-nowrap bg-[#F9F7F2] px-5 py-3 text-xs font-medium tracking-[0.04em] text-[#181816] transition-colors hover:bg-[#EDE8DF]"
              >
                <span>Open Project Monograph</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
