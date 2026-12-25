import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../config/brand';
import { buildHref } from '../lib/router';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-24 lg:pt-32">
      <section className="border-b border-[#252522]/12 pb-12">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <a
            href={buildHref('/')}
            onClick={(e) => handleLink(e, '/')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#252522] hover:text-[#6E5841]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return Home</span>
          </a>
          <p className="mt-6 text-xs font-medium tracking-[0.08em] text-[#6E5841]">
            Privacy, Security &amp; Demonstration Notice
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] text-[#252522]">
            Privacy &amp; Disclosure
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#57534B]">
            {BRAND.disclosureShort} {BRAND.disclosureAttribution}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[920px] space-y-10 px-5 sm:px-8">
          <div className="border-t border-[#252522]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#252522]">
              1. Fictional Concept Demonstration Status
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#57534B]">
              {BRAND.disclosureFull} No projects, specifications, materials, or editorial articles on
              this site represent actual completed buildings, licensed architectural stamps, real
              client testimonials, or regulatory certifications.
            </p>
          </div>

          <div className="border-t border-[#252522]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#252522]">
              2. Zero Personal Information Collection, Storage, or Automatic Network Requests
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#57534B]">
              This demonstration operates strictly as an independent client-side application with no
              backend database, no user accounts, no analytics trackers, no third-party font CDN
              calls, and no cookies. All typography (Cormorant Garamond and Manrope) is self-hosted
              locally as bundled WOFF2 assets. Selections inside the Material Explorer, 3D Spatial
              Pavilion, and Consultation Brief Studio are held exclusively in temporary React
              component memory and cleared automatically upon closing or refreshing the browser tab.
            </p>
          </div>

          <div className="border-t border-[#252522]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#252522]">
              3. Input Validation &amp; Approved External Link Isolation
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#57534B]">
              All text inputs enforce strict length limits and control-character sanitization,
              paired with React&apos;s safe text escaping. Optional website-development inquiry links
              to NOETILUX AI (<code>{BRAND.noetiluxInquiry.email}</code> and WhatsApp{' '}
              <code>+{BRAND.noetiluxInquiry.whatsappNumber}</code>) are validated against explicitly
              approved destinations and open only on direct visitor click with{' '}
              <code>rel=&quot;noopener noreferrer&quot;</code> isolation.
            </p>
          </div>

          <div className="border-t border-[#252522]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#252522]">
              4. Search Engine Non-Indexing (Preview Mode)
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#57534B]">
              Development and portfolio preview builds include{' '}
              <code>&lt;meta name=&quot;robots&quot; content=&quot;noindex, nofollow&quot; /&gt;</code>{' '}
              so preview URLs remain non-indexable until formally reviewed and approved for public
              hosting.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
