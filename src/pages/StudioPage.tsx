import { ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { buildHref } from '../lib/router';
import { FormaMonogram } from '../components/FormaMonogram';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { PROJECTS } from '../data/projects';

interface StudioPageProps {
  onNavigate: (path: string) => void;
}

const STUDIO_PRINCIPLES = [
  {
    index: '01',
    title: 'Proportion Before Ornament',
    body: 'Every room begins with disciplined height-to-width ratios, structural datums, and clear circulation. When architectural geometry is resolved, surfaces require minimal decoration.',
  },
  {
    index: '02',
    title: 'Daylight Choreography',
    body: 'Overhangs, courtyards, clerestories, and louvered thresholds shape solar intensity across seasons—turning shifting natural light and soft shadow into living interior atmosphere.',
  },
  {
    index: '03',
    title: 'Honest Material Patina',
    body: 'We favor vein-cut travertine, board-formed concrete, oiled European oak, dark walnut, unbleached linen, and unlacquered bronze that deepen gracefully with touch and time.',
  },
  {
    index: '04',
    title: 'Human Stillness',
    body: 'Acoustic calm, tactile ergonomics, and integrated concealed storage work invisibly beneath serene surfaces so residential and commercial spaces support daily ritual without visual friction.',
  },
];

export function StudioPage({ onNavigate }: StudioPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-24 lg:pt-32">
      {/* Studio Editorial Header */}
      <section className="border-b border-[#252522]/12 pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                Studio Profile · Fictional Concept Practice
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] text-[#252522]">
                Spaces shaped by intention.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#57534B] sm:text-lg">
                Forma Atelier is conceived as a quiet multidisciplinary architecture and interior design
                studio exploring residential residences, boutique hospitality sanctuaries, and composed
                commercial environments rooted in material clarity.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs leading-relaxed text-[#57534B]">
                {BRAND.disclosureShort}
                <br />
                {BRAND.disclosureAttribution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Monogram & Visual Ethos Split */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between border border-[#252522]/12 bg-[#EDE8DF]/55 p-8 sm:p-10 lg:col-span-5">
              <div>
                <FormaMonogram className="h-16 w-16 text-[#252522]" strokeWidth={1.3} />
                <h2 className="mt-8 font-serif text-3xl text-[#252522]">
                  The Architectural Monogram
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#57534B]">
                  The geometric FA emblem is derived directly from architectural floor-plan drafting—combining
                  an enclosing perimeter wall, a threshold opening, a cantilevered lintel, and a warm brushed
                  bronze datum tie.
                </p>
              </div>

              <div className="mt-10 border-t border-[#252522]/12 pt-6">
                <p className="text-xs font-medium text-[#252522]">Color System</p>
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {[
                    { name: 'Linen', hex: '#F9F7F2' },
                    { name: 'Ivory', hex: '#EDE8DF' },
                    { name: 'Taupe', hex: '#A89A86' },
                    { name: 'Bronze', hex: '#8B7257' },
                    { name: 'Charcoal', hex: '#252522' },
                  ].map((swatch) => (
                    <div key={swatch.name}>
                      <div
                        className="h-10 w-full border border-[#252522]/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="mt-1.5 text-[11px] text-[#57534B]">{swatch.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ArchitecturalImage
                src={PROJECTS[5].coverImage}
                srcSet={PROJECTS[5].coverSrcSet}
                sizes={PROJECTS[5].coverSizes}
                width={PROJECTS[5].coverWidth}
                height={PROJECTS[5].coverHeight}
                alt={PROJECTS[5].coverAlt}
                aspectClassName="h-full min-h-[340px]"
                imgClassName="h-full w-full object-cover"
                fallbackTitle="The Ivory Residence — Living Salon Study"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Architectural Pillars */}
      <section className="border-y border-[#252522]/12 bg-[#EDE8DF]/40 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
              Studio Tenets
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#252522] sm:text-4xl">
              Four disciplines guiding every spatial study.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {STUDIO_PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="border-t border-[#252522]/18 pt-6"
              >
                <span className="text-xs font-medium text-[#6E5841] tabular-nums">
                  {principle.index}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[#252522]">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534B]">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency & Concept Demonstration Statement */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border border-[#252522]/12 bg-[#F9F7F2] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                Portfolio Transparency Disclosure
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#252522]">
                {BRAND.disclosureShort}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#57534B]">
                {BRAND.disclosureFull} Forma Atelier does not claim architectural licensure, completed
                physical constructions, real client testimonials, or commercial office locations. Every
                interactive feature—from the 3D spatial pavilion and real-time material studio to the local
                consultation brief—demonstrates bespoke digital engineering by NOETILUX AI.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={buildHref('/projects')}
                onClick={(e) => handleLink(e, '/projects')}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#252522] px-5 py-2.5 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#6E5841]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildHref('/contact')}
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex min-h-[44px] items-center border border-[#252522]/25 px-5 py-2.5 text-sm font-medium text-[#252522] transition-colors hover:bg-[#EDE8DF]"
              >
                <span>Contact NOETILUX AI</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
