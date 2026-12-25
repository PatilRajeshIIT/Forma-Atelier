import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, LayoutGrid, List, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND } from '../config/brand';
import {
  filterProjects,
  PROJECT_FILTER_CATEGORIES,
  type ProjectFilterCategory,
} from '../data/projects';
import { buildHref } from '../lib/router';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ProjectLightbox } from '../components/ProjectLightbox';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
}

export function ProjectsPage({ onNavigate, reducedMotion }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectFilterCategory>('All');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = useMemo(() => filterProjects(activeCategory), [activeCategory]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-24 lg:pt-32">
      {/* Header & Interactive Category Filter Controls */}
      <section className="border-b border-[#252522]/12 pb-12">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.1em] text-[#6E5841]">
                Architectural Portfolio · Six Fictional Concept Studies
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.6rem,5.2vw,4.75rem)] leading-[1.04] text-[#252522]">
                Selected Works
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534B]">
                Filter conceptual architectural and interior studies by typology, toggle between
                editorial plates and architectural index view, or inspect full-screen studies in the
                keyboard-accessible lightbox.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-xs text-[#57534B]">{BRAND.disclosureShort}</p>
              <p className="mt-1 text-xs text-[#57534B] tabular-nums">
                Showing {visibleProjects.length} of 6 studies
              </p>
            </div>
          </div>

          {/* Interactive Filter Bar & Gallery/Index Mode Toggle */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter projects by architectural category"
              className="flex flex-wrap items-center gap-2"
            >
              {PROJECT_FILTER_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[42px] whitespace-nowrap px-4 py-2 text-xs font-medium tracking-[0.03em] transition-colors ${
                      selected
                        ? 'bg-[#252522] text-[#F9F7F2]'
                        : 'border border-[#252522]/15 bg-[#F9F7F2] text-[#252522] hover:border-[#8B7257] hover:bg-[#EDE8DF]/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center border border-[#252522]/15 bg-[#F9F7F2]" role="group" aria-label="Portfolio view layout">
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                aria-pressed={viewMode === 'gallery'}
                className={`inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'gallery'
                    ? 'bg-[#252522] text-[#F9F7F2]'
                    : 'text-[#57534B] hover:text-[#252522]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Editorial Plates</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-pressed={viewMode === 'index'}
                className={`inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#252522] text-[#F9F7F2]'
                    : 'text-[#57534B] hover:text-[#252522]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Index View</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Editorial Project Gallery OR Architectural Index View */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {viewMode === 'gallery' ? (
            <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    layout={!reducedMotion}
                    initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -12 }}
                    transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col border-b border-[#252522]/12 pb-10"
                  >
                    <div className="relative overflow-hidden">
                      <a
                        href={buildHref(`/projects/${project.slug}`)}
                        onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                        className="block"
                      >
                        <ArchitecturalImage
                          src={project.coverImage}
                          srcSet={project.coverSrcSet}
                          sizes={project.coverSizes}
                          width={project.coverWidth}
                          height={project.coverHeight}
                          alt={project.coverAlt}
                          aspectClassName="aspect-[4/3]"
                          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          fallbackTitle={project.name}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181816]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Preview ${project.name} full screen`}
                        className="absolute bottom-3.5 right-3.5 inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 bg-[#181816]/85 text-[#F9F7F2] backdrop-blur-xs transition-colors hover:bg-[#F9F7F2] hover:text-[#181816]"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#57534B] tabular-nums">
                      <div>
                        <span className="font-medium text-[#6E5841]">{project.index}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                      </div>
                      <span>{project.fictionalSpecification.illustrativeFootprint}</span>
                    </div>

                    <a
                      href={buildHref(`/projects/${project.slug}`)}
                      onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                      className="mt-2 font-serif text-3xl text-[#252522] transition-colors group-hover:text-[#6E5841]"
                    >
                      {project.name}
                    </a>

                    <p className="mt-3 text-sm leading-relaxed text-[#57534B]">
                      {project.conceptSummary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6E5841]">
                      {project.materials.map((mat, matIdx) => (
                        <span key={mat}>
                          {mat}
                          {matIdx < project.materials.length - 1 && (
                            <span className="ml-2 text-[#A89A86]" aria-hidden="true">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-2">
                      <a
                        href={buildHref(`/projects/${project.slug}`)}
                        onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#252522] underline decoration-[#8B7257] underline-offset-4 transition-colors hover:text-[#6E5841]"
                      >
                        <span>Open Project Monograph</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="text-xs font-medium text-[#57534B] transition-colors hover:text-[#252522]"
                      >
                        Quick Lightbox
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="divide-y divide-[#252522]/12 border-y border-[#252522]/12">
              {visibleProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className="group grid grid-cols-1 items-center gap-6 py-6 transition-colors hover:bg-[#EDE8DF]/45 sm:px-4 lg:grid-cols-12"
                >
                  <div className="lg:col-span-2">
                    <a
                      href={buildHref(`/projects/${project.slug}`)}
                      onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                      className="block"
                    >
                      <ArchitecturalImage
                        src={project.coverImage}
                        srcSet={project.coverSrcSet}
                        sizes="(max-width: 1024px) 100vw, 220px"
                        width={project.coverWidth}
                        height={project.coverHeight}
                        alt={project.coverAlt}
                        aspectClassName="aspect-[16/10]"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                        fallbackTitle={project.name}
                      />
                    </a>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-xs text-[#6E5841] tabular-nums">
                      {project.index} · {project.categoryLabel}
                    </p>
                    <a
                      href={buildHref(`/projects/${project.slug}`)}
                      onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                      className="mt-1 inline-flex items-center gap-2 font-serif text-2xl text-[#252522] transition-colors group-hover:text-[#6E5841]"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#8B7257]" />
                    </a>
                  </div>

                  <div className="text-xs leading-relaxed text-[#57534B] lg:col-span-3">
                    {project.materials.join(' / ')}
                  </div>

                  <div className="text-xs text-[#57534B] tabular-nums lg:col-span-2">
                    {project.fictionalSpecification.illustrativeFootprint}
                  </div>

                  <div className="flex justify-start lg:col-span-1 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Preview ${project.name} full screen`}
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#252522]/18 bg-[#F9F7F2] text-[#252522] transition-colors hover:bg-[#252522] hover:text-[#F9F7F2]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectLightbox
        projects={visibleProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onOpenProject={(slug) => onNavigate(`/projects/${slug}`)}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
