import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import {
  getJournalArticleBySlug,
  JOURNAL_ARTICLES,
} from '../data/studioContent';
import { buildHref } from '../lib/router';
import { JournalDiagram } from '../components/ArchitecturalDiagrams';

interface JournalPageProps {
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function JournalPage({ activeSlug, onNavigate }: JournalPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (activeSlug) {
    const article = getJournalArticleBySlug(activeSlug);
    if (!article) {
      return (
        <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
          <p className="text-xs font-medium text-[#6E5841]">Article Not Found</p>
          <h1 className="mt-2 font-serif text-4xl text-[#252522]">
            This editorial essay could not be located.
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/journal')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-[#252522] px-6 py-3 text-sm text-[#F9F7F2]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Journal</span>
          </button>
        </div>
      );
    }

    const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

    return (
      <article className="pt-24 lg:pt-32">
        <header className="border-b border-[#252522]/12 pb-12">
          <div className="mx-auto max-w-[920px] px-5 sm:px-8">
            <a
              href={buildHref('/journal')}
              onClick={(e) => handleLink(e, '/journal')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#252522] hover:text-[#6E5841]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Editorial Essays</span>
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#57534B] tabular-nums">
              <span>Essay {article.index}</span>
              <span aria-hidden="true">·</span>
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedLabel}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] text-[#252522]">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#57534B] sm:text-lg">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-[920px] px-5 py-14 sm:px-8 lg:py-20">
          <JournalDiagram type={article.diagramKey} />

          <div className="mt-10 border-y border-[#252522]/12 py-6">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#6E5841]">
              Key Architectural Reflections
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#252522]">
              {article.keyTakeaways.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-12 space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-3xl text-[#252522]">{section.heading}</h2>
                <div className="mt-4 space-y-5 text-base leading-[1.82] text-[#57534B]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 border border-[#252522]/12 bg-[#EDE8DF]/45 p-6 text-xs leading-relaxed text-[#57534B]">
            <p className="font-medium text-[#252522]">Educational Content Notice</p>
            <p className="mt-1">
              This original essay is provided for conceptual architectural appreciation as part of
              the Forma Atelier demonstration ({BRAND.disclosureAttribution}). It does not constitute
              structural engineering, building-code compliance, or safety-critical construction advice.
            </p>
          </div>

          {/* Continue Reading */}
          <div className="mt-16 border-t border-[#252522]/12 pt-10">
            <h2 className="font-serif text-2xl text-[#252522]">Further Reading</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {otherArticles.map((other) => (
                <a
                  key={other.slug}
                  href={buildHref(`/journal/${other.slug}`)}
                  onClick={(e) => handleLink(e, `/journal/${other.slug}`)}
                  className="group block border border-[#252522]/12 bg-[#F9F7F2] p-6 transition-colors hover:border-[#8B7257]"
                >
                  <p className="text-xs text-[#57534B] tabular-nums">
                    {other.index} · {other.category} · {other.readTime}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#252522] group-hover:text-[#6E5841]">
                    {other.title}
                  </h3>
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="pt-24 lg:pt-32">
      <section className="border-b border-[#252522]/12 pb-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                Editorial Publications · Original Essays
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] text-[#252522]">
                Architectural Journal
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#57534B] sm:text-lg">
                Three original essays examining natural illumination, honest material aging, and the
                disciplined equilibrium between everyday practicality and quiet form.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs text-[#57534B]">{BRAND.disclosureShort}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border border-[#252522]/12 bg-[#F9F7F2] p-6 sm:p-8"
              >
                <div>
                  <JournalDiagram type={article.diagramKey} />
                  <div className="mt-6 flex items-center gap-2 text-xs text-[#57534B] tabular-nums">
                    <span>{article.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <a
                    href={buildHref(`/journal/${article.slug}`)}
                    onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                    className="mt-3 block font-serif text-3xl leading-snug text-[#252522] transition-colors hover:text-[#6E5841]"
                  >
                    {article.title}
                  </a>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534B]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#252522]/10 pt-5">
                  <a
                    href={buildHref(`/journal/${article.slug}`)}
                    onClick={(e) => handleLink(e, `/journal/${article.slug}`)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#252522] underline decoration-[#8B7257] underline-offset-4 hover:text-[#6E5841]"
                  >
                    <span>Read Full Essay</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
