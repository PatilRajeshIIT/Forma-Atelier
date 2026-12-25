import { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { getProjectBySlug, PROJECTS, type ArchitecturalProject } from '../data/projects';
import { buildHref } from '../lib/router';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import {
  ProjectArchitecturalPlate,
  ProjectSpatialDiagram,
} from '../components/ArchitecturalDiagrams';
import { ProjectLightbox } from '../components/ProjectLightbox';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
}

export function ProjectDetailPage({
  slug,
  onNavigate,
  reducedMotion,
}: ProjectDetailPageProps) {
  const project = getProjectBySlug(slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
        <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">Project Not Found</p>
        <h1 className="mt-3 font-serif text-4xl text-[#252522]">
          This architectural study could not be located.
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/projects')}
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-[#252522] px-6 py-3 text-sm font-medium text-[#F9F7F2]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Selected Works</span>
        </button>
      </div>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const relatedProjects = project.relatedSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is ArchitecturalProject => Boolean(p));

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Breadcrumb & Monograph Title */}
      <section className="border-b border-[#252522]/12 bg-[#F9F7F2] py-12 lg:py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#57534B]">
            <a
              href={buildHref('/projects')}
              onClick={(e) => handleLink(e, '/projects')}
              className="inline-flex items-center gap-1.5 font-medium text-[#252522] hover:text-[#6E5841]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Projects</span>
            </a>
            <div className="tabular-nums">
              <span>Study {project.index} of 06</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.04] text-[#252522]">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534B] sm:text-lg">
                {project.conceptSummary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs font-medium text-[#6E5841]">Fictional Demonstration Study</p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534B]">
                {BRAND.disclosureShort} Dimensions and structural descriptions are illustrative concepts only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Large Cinematic Project Cover */}
      <section className="bg-[#EDE8DF]/45 py-10 lg:py-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="relative">
            <ArchitecturalImage
              src={project.coverImage}
              srcSet={project.coverSrcSet}
              sizes="(max-width: 768px) 100vw, 1280px"
              width={project.coverWidth}
              height={project.coverHeight}
              alt={project.coverAlt}
              priority
              aspectClassName="aspect-[16/9]"
              fallbackTitle={project.name}
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full-screen view of ${project.name}`}
              className="absolute bottom-4 right-4 inline-flex min-h-[44px] items-center gap-2 bg-[#252522]/85 px-4 py-2 text-xs font-medium text-[#F9F7F2] transition-colors hover:bg-[#6E5841]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Full-Screen Plate</span>
            </button>
          </div>

          {/* Illustrative Fictional Specifications Strip */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#252522]/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs text-[#6E5841]">Illustrative Footprint</p>
              <p className="mt-1 text-sm font-medium text-[#252522] tabular-nums">
                {project.fictionalSpecification.illustrativeFootprint}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E5841]">Conceptual Structural System</p>
              <p className="mt-1 text-sm font-medium text-[#252522]">
                {project.fictionalSpecification.structuralSystem}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E5841]">Daylight Strategy</p>
              <p className="mt-1 text-sm font-medium text-[#252522]">
                {project.fictionalSpecification.daylightOrientation}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E5841]">Typology</p>
              <p className="mt-1 text-sm font-medium text-[#252522]">
                {project.fictionalSpecification.conceptualTypology}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Design Narrative, Inspiration & Material Palette */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                  01. Design Philosophy
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#252522]">
                  Architectural Narrative
                </h2>
                <p className="mt-4 text-base leading-[1.8] text-[#57534B]">
                  {project.designPhilosophy}
                </p>
              </div>

              <div className="border-t border-[#252522]/12 pt-8">
                <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                  02. Architectural Inspiration
                </p>
                <p className="mt-3 text-base leading-[1.8] text-[#57534B]">
                  {project.architecturalInspiration}
                </p>
              </div>
            </div>

            {/* Material Palette Sidebar */}
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="border border-[#252522]/12 bg-[#EDE8DF]/45 p-6 sm:p-8">
                <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                  Material Palette
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#252522]">
                  Tactile Finish Schedule
                </h3>
                <div className="mt-6 space-y-4">
                  {project.materialHexSwatches.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="flex items-center justify-between gap-4 border-b border-[#252522]/10 pb-3 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-8 w-8 shrink-0 border border-[#252522]/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-sm font-medium text-[#252522]">{swatch.name}</span>
                      </div>
                      <span className="text-xs text-[#57534B] tabular-nums">{swatch.hex}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={buildHref('/materials')}
                  onClick={(e) => handleLink(e, '/materials')}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#252522] underline decoration-[#8B7257] underline-offset-4 hover:text-[#6E5841]"
                >
                  <span>Test Materials in Interactive Studio</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Challenges & Proposed Solutions */}
      <section className="border-y border-[#252522]/12 bg-[#EDE8DF]/45 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                03. Conceptual Design Challenges
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#252522]">Site &amp; Program Constraints</h2>
              <ul className="mt-6 space-y-4">
                {project.challenges.map((item, i) => (
                  <li key={item} className="flex gap-4 border-t border-[#252522]/10 pt-4 text-sm leading-relaxed text-[#57534B]">
                    <span className="font-medium text-[#6E5841] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                04. Proposed Architectural Solutions
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#252522]">Spatial Resolution</h2>
              <ul className="mt-6 space-y-4">
                {project.solutions.map((item, i) => (
                  <li key={item} className="flex gap-4 border-t border-[#252522]/10 pt-4 text-sm leading-relaxed text-[#57534B]">
                    <span className="font-medium text-[#6E5841] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Drawings Gallery & Conceptual Spatial Diagram */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
              05. Architectural Plates &amp; Spatial Diagram
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#252522] sm:text-4xl">
              Elevations, daylight section, and zoning study.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ProjectArchitecturalPlate
              project={project}
              variant="elevation"
              reducedMotion={reducedMotion}
            />
            <ProjectArchitecturalPlate
              project={project}
              variant="section"
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="mt-8">
            <ProjectSpatialDiagram project={project} />
          </div>
        </div>
      </section>

      {/* Key Design Decisions */}
      <section className="border-t border-[#252522]/12 bg-[#EDE8DF]/40 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
            06. Key Architectural Decisions
          </p>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {project.designDecisions.map((decision, idx) => (
              <div key={decision.title} className="border-t border-[#252522]/18 pt-5">
                <span className="text-xs text-[#6E5841] tabular-nums">0{idx + 1}</span>
                <h3 className="mt-2 font-serif text-2xl text-[#252522]">{decision.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534B]">{decision.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects & Prev/Next Monograph Navigation */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border border-[#252522]/12 bg-[#252522] p-8 text-[#F9F7F2] sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.08em] text-[#A89A86]">
                Consultation Brief Studio
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#F9F7F2]">
                Inspired by {project.name}?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#EDE8DF]/80">
                Use the interactive consultation brief demonstration to organize spatial zones, materials,
                and indicative targets—or inquire with NOETILUX AI about a custom studio website.
              </p>
            </div>
            <a
              href={buildHref('/contact')}
              onClick={(e) => handleLink(e, '/contact')}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 bg-[#F9F7F2] px-6 py-3 text-sm font-medium text-[#252522] whitespace-nowrap transition-colors hover:bg-[#EDE8DF]"
            >
              <span>Open Consultation Brief</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Related Studies */}
          <div className="mt-16">
            <h2 className="font-serif text-3xl text-[#252522]">Related Studies</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedProjects.map((rel) => (
                <a
                  key={rel.slug}
                  href={buildHref(`/projects/${rel.slug}`)}
                  onClick={(e) => handleLink(e, `/projects/${rel.slug}`)}
                  className="group block border border-[#252522]/12 bg-[#F9F7F2] p-5 transition-colors hover:border-[#8B7257]"
                >
                  <ArchitecturalImage
                    src={rel.coverImage}
                    srcSet={rel.coverSrcSet}
                    sizes={rel.coverSizes}
                    width={rel.coverWidth}
                    height={rel.coverHeight}
                    alt={rel.coverAlt}
                    aspectClassName="aspect-[16/10]"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={rel.name}
                  />
                  <div className="mt-4 text-xs text-[#57534B] tabular-nums">
                    {rel.index} · {rel.categoryLabel}
                  </div>
                  <h3 className="mt-1 font-serif text-2xl text-[#252522] group-hover:text-[#6E5841]">
                    {rel.name}
                  </h3>
                </a>
              ))}
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#252522]/12 pt-8 sm:grid-cols-2">
            <a
              href={buildHref(`/projects/${prevProject.slug}`)}
              onClick={(e) => handleLink(e, `/projects/${prevProject.slug}`)}
              className="group flex items-center gap-3 py-2 text-left"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#8B7257] transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-xs text-[#57534B]">Previous Study</p>
                <p className="font-serif text-xl text-[#252522] group-hover:text-[#6E5841]">
                  {prevProject.name}
                </p>
              </div>
            </a>

            <a
              href={buildHref(`/projects/${nextProject.slug}`)}
              onClick={(e) => handleLink(e, `/projects/${nextProject.slug}`)}
              className="group flex items-center justify-end gap-3 py-2 text-right"
            >
              <div>
                <p className="text-xs text-[#57534B]">Next Study</p>
                <p className="font-serif text-xl text-[#252522] group-hover:text-[#6E5841]">
                  {nextProject.name}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#8B7257] transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <ProjectLightbox
        projects={PROJECTS}
        activeIndex={lightboxOpen ? currentIdx : null}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={(nextIdx) => {
          const target = PROJECTS[nextIdx];
          if (target) onNavigate(`/projects/${target.slug}`);
        }}
        onOpenProject={(targetSlug) => onNavigate(`/projects/${targetSlug}`)}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
