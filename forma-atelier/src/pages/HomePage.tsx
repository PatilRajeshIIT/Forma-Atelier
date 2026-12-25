import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { BRAND } from '../config/brand';
import {
  filterProjects,
  PROJECT_FILTER_CATEGORIES,
  PROJECTS,
  type ProjectFilterCategory,
} from '../data/projects';
import { getMaterialById, MATERIALS } from '../data/materials';
import { JOURNAL_ARTICLES, PROCESS_STAGES } from '../data/studioContent';
import { buildHref } from '../lib/router';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ProjectLightbox } from '../components/ProjectLightbox';

interface HomePageProps {
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
}

const HERO_SLIDES = [PROJECTS[0], PROJECTS[3], PROJECTS[1]];

const RIBBON_ITEMS = [
  'Residential Architecture',
  'Spatial Massing & Proportion',
  'Hospitality Sanctuaries',
  'Natural Daylight Studies',
  'Tactile Stone & Timber',
  'Interior Monographs',
];

export function HomePage({ onNavigate, reducedMotion }: HomePageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);
  const [activeCategory, setActiveCategory] = useState<ProjectFilterCategory>('All');
  const [activeMaterialId, setActiveMaterialId] = useState<string>(MATERIALS[1].id);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = useMemo(() => filterProjects(activeCategory), [activeCategory]);
  const activeHeroProject = HERO_SLIDES[heroSlideIdx] ?? PROJECTS[0];
  const inspectedMaterial = useMemo(
    () => getMaterialById(activeMaterialId),
    [activeMaterialId],
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  useEffect(() => {
    if (reducedMotion || !reelPlaying) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [reducedMotion, reelPlaying]);

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * -12, y: ny * -9 });
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Full-Screen Cinematic HD Architectural Hero Reel */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#181816] text-[#F9F7F2]"
      >
        <motion.div
          style={reducedMotion ? undefined : { y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { x: pointerOffset.x, y: pointerOffset.y }
            }
            transition={{ type: 'spring', stiffness: 70, damping: 24, mass: 0.6 }}
            className="h-full w-full"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHeroProject.id}
                initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: reducedMotion ? 1 : 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                <ArchitecturalImage
                  src={activeHeroProject.coverImage}
                  srcSet={activeHeroProject.coverSrcSet}
                  sizes="100vw"
                  width={activeHeroProject.coverWidth}
                  height={activeHeroProject.coverHeight}
                  alt={activeHeroProject.coverAlt}
                  priority
                  aspectClassName="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center"
                  fallbackTitle={`Forma Atelier — ${activeHeroProject.name}`}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Measured multi-stop editorial contrast scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141412]/92 via-[#181816]/42 to-[#181816]/35"
        />

        {/* Subtle vertical architectural elevation hairlines (desktop framing) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-12 hidden w-px bg-[#F9F7F2]/10 xl:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-12 hidden w-px bg-[#F9F7F2]/10 xl:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-10 pt-32 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            {/* Primary Hero Editorial Column */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-medium tracking-[0.14em] text-[#D8C5AE]"
              >
                Forma Atelier · Architecture &amp; Interior Design Concept
              </motion.p>

              <motion.h1
                initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 max-w-3xl font-serif text-[clamp(2.85rem,6.4vw,5.6rem)] font-normal leading-[1.01] tracking-[-0.02em] text-[#F9F7F2]"
              >
                Architecture beyond the ordinary.
              </motion.h1>

              <motion.p
                initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#EDE8DF]/88 sm:text-lg"
              >
                Thoughtfully conceived spaces where architecture, materiality and human experience come together.
              </motion.p>

              <motion.div
                initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href={buildHref('/projects')}
                  onClick={(e) => handleLink(e, '/projects')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#F9F7F2] px-7 py-3 text-sm font-medium text-[#181816] whitespace-nowrap transition-colors hover:bg-[#EDE8DF]"
                >
                  <span>Explore Our Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildHref('/materials')}
                  onClick={(e) => handleLink(e, '/materials')}
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#F9F7F2]/45 bg-[#181816]/35 px-7 py-3 text-sm font-medium text-[#F9F7F2] whitespace-nowrap backdrop-blur-sm transition-colors hover:border-[#F9F7F2] hover:bg-[#F9F7F2]/14"
                >
                  <span>Launch 3D Material Lab</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>

            {/* Modern Frosted Architectural Reel Switcher */}
            <div className="lg:col-span-5">
              <div className="border border-[#F9F7F2]/16 bg-[#181816]/58 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4 border-b border-[#F9F7F2]/14 pb-3.5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.1em] text-[#C4AC90]">
                      Featured Plate · {activeHeroProject.index}
                    </p>
                    <a
                      href={buildHref(`/projects/${activeHeroProject.slug}`)}
                      onClick={(e) => handleLink(e, `/projects/${activeHeroProject.slug}`)}
                      className="mt-1 inline-flex items-center gap-1.5 font-serif text-xl text-[#F9F7F2] transition-colors hover:text-[#D8C5AE]"
                    >
                      <span>{activeHeroProject.name}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                  </div>

                  {!reducedMotion && (
                    <button
                      type="button"
                      onClick={() => setReelPlaying((prev) => !prev)}
                      aria-label={reelPlaying ? 'Pause hero showcase rotation' : 'Resume hero showcase rotation'}
                      aria-pressed={!reelPlaying}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F9F7F2]/22 text-[#F9F7F2] transition-colors hover:bg-[#F9F7F2] hover:text-[#181816]"
                    >
                      {reelPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                  )}
                </div>

                <div className="mt-3.5 grid grid-cols-3 gap-2" role="tablist" aria-label="Hero showcase plates">
                  {HERO_SLIDES.map((slide, idx) => {
                    const selected = idx === heroSlideIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => {
                          setHeroSlideIdx(idx);
                          setReelPlaying(false);
                        }}
                        className={`group flex flex-col border px-2.5 py-2 text-left transition-colors ${
                          selected
                            ? 'border-[#C4AC90] bg-[#F9F7F2]/12 text-[#F9F7F2]'
                            : 'border-[#F9F7F2]/12 bg-transparent text-[#EDE8DF]/70 hover:border-[#F9F7F2]/35 hover:text-[#F9F7F2]'
                        }`}
                      >
                        <span className="text-[10px] font-medium tabular-nums text-[#C4AC90]">
                          {slide.index}
                        </span>
                        <span className="mt-0.5 truncate text-xs font-medium">
                          {slide.name.replace(/^The\s+/i, '')}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#EDE8DF]/68">
                  <span className="font-serif text-sm italic text-[#EDE8DF]/90">{BRAND.tagline}</span>
                  <span>{BRAND.disclosureShort}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Modern Editorial Discipline Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#F9F7F2]/10 bg-[#181816] py-3.5 text-[#D8C5AE]"
      >
        <div className="arch-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {RIBBON_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="mx-7 flex items-center gap-7 whitespace-nowrap text-xs font-medium tracking-[0.14em]"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 rotate-45 bg-[#8B7257]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Section 01: Editorial Studio Thesis Band */}
      <section className="border-b border-[#252522]/10 bg-[#F9F7F2] py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.1em] text-[#6E5841]">
                01. Architectural Philosophy
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.12] text-[#252522] sm:text-5xl">
                Quiet permanence through light, mass, and proportion.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-[1.8] text-[#57534B] sm:text-lg">
                Forma Atelier explores residential architecture, boutique hospitality, commercial sanctuaries,
                and tactile interior environments united by honest natural materials. Each spatial study pairs
                disciplined geometry with gentle daylight gradients so rooms age with grace rather than chasing trends.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#252522]/12 pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-4xl text-[#252522] tabular-nums">06</p>
                  <p className="mt-1.5 text-xs text-[#57534B]">Conceptual Architectural Studies</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-[#252522] tabular-nums">08</p>
                  <p className="mt-1.5 text-xs text-[#57534B]">Interactive Tactile Material Finishes</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-[#252522] tabular-nums">3D</p>
                  <p className="mt-1.5 text-xs text-[#57534B]">Rotatable Spatial Massing Explorer</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-7 text-sm font-medium">
                <a
                  href={buildHref('/studio')}
                  onClick={(e) => handleLink(e, '/studio')}
                  className="inline-flex items-center gap-1.5 text-[#252522] underline decoration-[#8B7257] underline-offset-4 transition-colors hover:text-[#6E5841]"
                >
                  <span>About Forma Atelier</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={buildHref('/process')}
                  onClick={(e) => handleLink(e, '/process')}
                  className="inline-flex items-center gap-1.5 text-[#252522] underline decoration-[#8B7257] underline-offset-4 transition-colors hover:text-[#6E5841]"
                >
                  <span>Explore Design Process</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Featured Project Collection with Live Typology Filter */}
      <section className="bg-[#EDE8DF]/55 py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 border-b border-[#252522]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.1em] text-[#6E5841]">
                02. Featured Collection
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#252522] sm:text-5xl">
                Selected Architectural Studies
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div
                role="tablist"
                aria-label="Filter featured architectural studies"
                className="flex flex-wrap items-center gap-1.5"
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
                      className={`min-h-[40px] whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-[#252522] text-[#F9F7F2]'
                          : 'border border-[#252522]/15 bg-[#F9F7F2] text-[#252522] hover:border-[#8B7257] hover:bg-[#EDE8DF]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
              <a
                href={buildHref('/projects')}
                onClick={(e) => handleLink(e, '/projects')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#252522] underline decoration-[#8B7257] underline-offset-4 hover:text-[#6E5841]"
              >
                <span>Open Full Portfolio Archive</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => {
                const spanClass =
                  visibleProjects.length === 1
                    ? 'lg:col-span-10 lg:col-start-2'
                    : idx === 0
                      ? 'lg:col-span-7'
                      : idx === 1
                        ? 'lg:col-span-5 lg:mt-16'
                        : idx === 2
                          ? 'lg:col-span-5'
                          : idx === 3
                            ? 'lg:col-span-7 lg:mt-12'
                            : idx === 4
                              ? 'lg:col-span-6'
                              : 'lg:col-span-6 lg:mt-12';

                return (
                  <motion.article
                    key={project.id}
                    layout={!reducedMotion}
                    initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.98 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className={`group flex flex-col ${spanClass}`}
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
                          aspectClassName={idx === 0 || idx === 3 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                          imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          fallbackTitle={project.name}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181816]/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Open full-screen preview of ${project.name}`}
                        className="absolute bottom-3.5 right-3.5 inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 bg-[#181816]/82 text-[#F9F7F2] backdrop-blur-xs transition-all hover:bg-[#F9F7F2] hover:text-[#181816] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#252522]/10 pb-3">
                      <div className="text-xs text-[#57534B] tabular-nums">
                        <span className="font-medium text-[#6E5841]">{project.index}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                      </div>
                      <span className="text-xs text-[#57534B] tabular-nums">
                        {project.fictionalSpecification.illustrativeFootprint}
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <a
                        href={buildHref(`/projects/${project.slug}`)}
                        onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                        className="font-serif text-2xl text-[#252522] transition-colors group-hover:text-[#6E5841] sm:text-3xl"
                      >
                        {project.name}
                      </a>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#8B7257] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>

                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#57534B]">
                      {project.conceptSummary}
                    </p>

                    <p className="mt-3 text-xs text-[#6E5841]">
                      {project.materials.join(' / ')}
                    </p>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Section 03: Flagship Obsidian Interactive Materiality & 3D Studio */}
      <section className="border-y border-[#F9F7F2]/10 bg-[#181816] py-20 text-[#F9F7F2] lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Intro & Live Specimen Dossier */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.1em] text-[#C4AC90]">
                03. Interactive Spatial Lab
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.1] text-[#F9F7F2] sm:text-5xl">
                Materiality &amp; three-dimensional massing.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#EDE8DF]/78">
                Inspect tactile finishes below to preview chromatic tone, patina, and light response—then
                step into our full Material &amp; 3D Studio to rotate and explode the procedural
                architectural pavilion.
              </p>

              {/* Live Specimen Inspector Card */}
              <div className="mt-8 border border-[#F9F7F2]/14 bg-[#22221F] p-6">
                <div className="flex items-center justify-between gap-3 text-xs text-[#C4AC90]">
                  <span>Selected Finish Specimen</span>
                  <span>{inspectedMaterial.defaultSlot}</span>
                </div>

                <div
                  className="mt-4 h-24 w-full border border-[#F9F7F2]/14 transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${inspectedMaterial.baseHex} 0%, ${inspectedMaterial.secondaryHex} 60%, ${inspectedMaterial.veinHex} 100%)`,
                  }}
                />

                <h3 className="mt-4 font-serif text-2xl text-[#F9F7F2]">
                  {inspectedMaterial.name}
                </h3>
                <p className="mt-1 text-xs text-[#EDE8DF]/65">
                  {inspectedMaterial.originNote} · {inspectedMaterial.finish}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE8DF]/80">
                  {inspectedMaterial.description}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#F9F7F2]/12 pt-4">
                  {inspectedMaterial.palette.map((tone) => (
                    <div key={tone.label}>
                      <div
                        className="h-5 w-full border border-[#F9F7F2]/16"
                        style={{ backgroundColor: tone.hex }}
                      />
                      <p className="mt-1 text-[11px] text-[#EDE8DF]/82">{tone.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={buildHref('/materials')}
                  onClick={(e) => handleLink(e, '/materials')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#F9F7F2] px-6 py-3 text-sm font-medium text-[#181816] transition-colors hover:bg-[#EDE8DF]"
                >
                  <span>Open Full Material &amp; 3D Studio</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Interactive 8-Material Swatch Matrix */}
            <div className="lg:col-span-7 lg:pt-8">
              <p className="mb-4 text-xs font-medium tracking-[0.08em] text-[#C4AC90]">
                Select any architectural finish to inspect live properties
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {MATERIALS.map((mat) => {
                  const active = mat.id === inspectedMaterial.id;
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setActiveMaterialId(mat.id)}
                      aria-pressed={active}
                      className={`group flex flex-col border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#C4AC90] bg-[#282723]'
                          : 'border-[#F9F7F2]/12 bg-[#20201D] hover:border-[#C4AC90]/60 hover:bg-[#262521]'
                      }`}
                    >
                      <div
                        className="h-24 w-full border border-[#F9F7F2]/14 transition-transform duration-300 group-hover:scale-[1.02]"
                        style={{
                          background: `linear-gradient(135deg, ${mat.baseHex} 0%, ${mat.secondaryHex} 62%, ${mat.veinHex} 100%)`,
                        }}
                      />
                      <p className="mt-3 font-serif text-lg text-[#F9F7F2]">
                        {mat.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#EDE8DF]/62">{mat.defaultSlot}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border border-[#F9F7F2]/12 bg-[#20201D] p-5 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#C4AC90]">
                    Tactile Profile
                  </p>
                  <p className="mt-1 text-sm text-[#EDE8DF]/85">{inspectedMaterial.tactileProfile}</p>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#C4AC90]">
                    Daylight Response
                  </p>
                  <p className="mt-1 text-sm text-[#EDE8DF]/85">{inspectedMaterial.lightResponse}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04 & 05: Process Preview & Editorial Journal Strip */}
      <section className="bg-[#EDE8DF]/45 py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Design Process overview */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.1em] text-[#6E5841]">
                04. Design Methodology
              </p>
              <h2 className="mt-3 font-serif text-3xl text-[#252522] sm:text-4xl">
                Six disciplined stages from inquiry to documentation.
              </h2>
              <ol className="mt-8 divide-y divide-[#252522]/12 border-y border-[#252522]/12">
                {PROCESS_STAGES.map((stage) => (
                  <li key={stage.step} className="flex items-baseline justify-between gap-4 py-4">
                    <span className="font-serif text-xl text-[#252522]">
                      <span className="mr-3 font-sans text-xs font-medium text-[#6E5841] tabular-nums">
                        {stage.step}
                      </span>
                      {stage.title}
                    </span>
                  </li>
                ))}
              </ol>
              <a
                href={buildHref('/process')}
                onClick={(e) => handleLink(e, '/process')}
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#252522] underline decoration-[#8B7257] underline-offset-4 hover:text-[#6E5841]"
              >
                <span>View Animated Design Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Editorial Journal preview */}
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-xs font-medium tracking-[0.1em] text-[#6E5841]">
                05. Editorial Journal
              </p>
              <h2 className="mt-3 font-serif text-3xl text-[#252522] sm:text-4xl">
                Notes on light, material patina, and spatial restraint.
              </h2>
              <div className="mt-8 divide-y divide-[#252522]/12 border-y border-[#252522]/12">
                {JOURNAL_ARTICLES.map((article) => (
                  <article key={article.slug} className="group py-5">
                    <div className="text-xs text-[#57534B] tabular-nums">
                      <span className="font-medium text-[#6E5841]">{article.index}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{article.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <a
                      href={buildHref(`/journal/${article.slug}`)}
                      onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                      className="mt-1.5 flex items-baseline justify-between gap-4 font-serif text-2xl text-[#252522] transition-colors group-hover:text-[#6E5841]"
                    >
                      <span>{article.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8B7257] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534B]">
                      {article.excerpt}
                    </p>
                  </article>
                ))}
              </div>
              <a
                href={buildHref('/journal')}
                onClick={(e) => handleLink(e, '/journal')}
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#252522] underline decoration-[#8B7257] underline-offset-4 hover:text-[#6E5841]"
              >
                <span>Read Editorial Journal</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Brief Demonstration Callout */}
      <section className="bg-[#F9F7F2] py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 border border-[#252522]/14 bg-[#EDE8DF]/55 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.1em] text-[#6E5841]">
                Interactive Brief Demonstration
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#252522] sm:text-4xl">
                Compose a structured architectural consultation brief.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#57534B]">
                Explore our client-side brief studio to assemble typology, spatial zones, materials, and
                indicative schedule preferences into an exportable text summary—or connect with NOETILUX AI
                for custom website development.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={buildHref('/contact')}
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#252522] px-7 py-3 text-sm font-medium text-[#F9F7F2] whitespace-nowrap transition-colors hover:bg-[#6E5841]"
              >
                <span>Open Consultation Brief</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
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
