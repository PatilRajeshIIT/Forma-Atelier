import { ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SERVICES } from '../data/studioContent';
import { buildHref } from '../lib/router';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-24 lg:pt-32">
      {/* Header */}
      <section className="border-b border-[#252522]/12 pb-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                Conceptual Service Disciplines
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] text-[#252522]">
                Architectural &amp; Interior Capabilities
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534B] sm:text-lg">
                Six distinct spatial disciplines illustrating how a contemporary architecture and
                interior design practice structures conceptual scope, design deliverables, and client
                alignment.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs font-medium text-[#6E5841]">Illustrative Practice Scope</p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534B]">
                Forma Atelier is a fictional concept brand—not a licensed architectural firm, structural
                engineering practice, or construction contractor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Services Detailed Editorial Presentations */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-[#252522]/14 border-b border-[#252522]/14">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:py-16"
              >
                <div className="lg:col-span-4">
                  <span className="text-xs font-medium text-[#6E5841] tabular-nums">
                    Discipline {service.index}
                  </span>
                  <h2 className="mt-2 font-serif text-3xl text-[#252522] sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 font-serif text-lg italic text-[#57534B]">
                    {service.subtitle}
                  </p>
                </div>

                <div className="space-y-6 lg:col-span-4">
                  <div>
                    <h3 className="font-sans text-xs font-semibold tracking-[0.05em] text-[#252522]">
                      Homeowner or Business Need
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534B]">
                      {service.clientNeed}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-sans text-xs font-semibold tracking-[0.05em] text-[#252522]">
                      Conceptual Scope
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534B]">
                      {service.conceptualScope}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-[#252522]/10 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div>
                    <h3 className="font-sans text-xs font-semibold tracking-[0.05em] text-[#252522]">
                      Illustrative Design Deliverables
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#57534B]">
                      {service.deliverables.map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <a
                      href={buildHref('/contact')}
                      onClick={(e) => handleLink(e, '/contact')}
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#252522] underline decoration-[#8B7257] underline-offset-4 transition-colors hover:text-[#6E5841]"
                    >
                      <span>Draft a Brief for {service.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Link & Disclosure */}
      <section className="bg-[#EDE8DF]/45 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                Methodology &amp; Transparency
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#252522]">
                Explore how every conceptual project unfolds across six stages.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#57534B]">
                {BRAND.disclosureShort} Real construction or regulatory filings always require
                locally licensed architects and engineers of record.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildHref('/process')}
                onClick={(e) => handleLink(e, '/process')}
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#252522] px-6 py-3 text-sm font-medium text-[#F9F7F2] whitespace-nowrap transition-colors hover:bg-[#6E5841]"
              >
                <span>View Design Process</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildHref('/materials')}
                onClick={(e) => handleLink(e, '/materials')}
                className="inline-flex min-h-[46px] items-center border border-[#252522]/25 bg-[#F9F7F2] px-6 py-3 text-sm font-medium text-[#252522] whitespace-nowrap transition-colors hover:bg-[#EDE8DF]"
              >
                <span>Explore Materials</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
