/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout';
import { useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';

// Route-level code splitting for all secondary views + Three.js spatial pavilion
const StudioPage = lazy(() =>
  import('./pages/StudioPage').then((mod) => ({ default: mod.StudioPage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((mod) => ({ default: mod.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((mod) => ({ default: mod.ProjectDetailPage })),
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((mod) => ({ default: mod.ServicesPage })),
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((mod) => ({ default: mod.ProcessPage })),
);
const MaterialsPage = lazy(() =>
  import('./pages/MaterialsPage').then((mod) => ({ default: mod.MaterialsPage })),
);
const JournalPage = lazy(() =>
  import('./pages/JournalPage').then((mod) => ({ default: mod.JournalPage })),
);
const ContactBriefPage = lazy(() =>
  import('./pages/ContactBriefPage').then((mod) => ({ default: mod.ContactBriefPage })),
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((mod) => ({ default: mod.PrivacyPage })),
);

function detectPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function RouteLoadingFallback({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
      <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">Forma Atelier</p>
      <p className="mt-2 font-serif text-3xl text-[#252522]">{label}</p>
    </div>
  );
}

export default function App() {
  const { currentPath, route, navigate } = useRouter();
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => detectPrefersReducedMotion());

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <Layout
        currentPath={currentPath}
        onNavigate={navigate}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
      >
        {route.page === 'home' && (
          <HomePage onNavigate={navigate} reducedMotion={reducedMotion} />
        )}
        {route.page !== 'home' && route.page !== 'not-found' && (
          <Suspense
            fallback={
              <RouteLoadingFallback
                label={
                  route.page === 'materials'
                    ? 'Loading Material Explorer & 3D Pavilion...'
                    : 'Loading Architectural Section...'
                }
              />
            }
          >
            {route.page === 'studio' && <StudioPage onNavigate={navigate} />}
            {route.page === 'projects' && (
              <ProjectsPage onNavigate={navigate} reducedMotion={reducedMotion} />
            )}
            {route.page === 'project-detail' && (
              <ProjectDetailPage
                slug={route.slug}
                onNavigate={navigate}
                reducedMotion={reducedMotion}
              />
            )}
            {route.page === 'services' && <ServicesPage onNavigate={navigate} />}
            {route.page === 'process' && (
              <ProcessPage onNavigate={navigate} reducedMotion={reducedMotion} />
            )}
            {route.page === 'materials' && (
              <MaterialsPage onNavigate={navigate} reducedMotion={reducedMotion} />
            )}
            {route.page === 'journal' && <JournalPage onNavigate={navigate} />}
            {route.page === 'journal-detail' && (
              <JournalPage activeSlug={route.slug} onNavigate={navigate} />
            )}
            {route.page === 'contact' && <ContactBriefPage />}
            {route.page === 'privacy' && <PrivacyPage onNavigate={navigate} />}
          </Suspense>
        )}
        {route.page === 'not-found' && (
          <section className="mx-auto max-w-[1360px] px-5 pb-28 pt-36 sm:px-8 lg:px-12">
            <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
              Route Not Found · 404
            </p>
            <h1 className="mt-3 font-serif text-4xl text-[#252522] sm:text-5xl">
              The requested space does not exist.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534B]">
              The route you entered is invalid or outside the Forma Atelier concept demonstration.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#252522] px-6 py-3 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#6E5841]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return Home</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex min-h-[44px] items-center border border-[#252522]/25 px-6 py-3 text-sm font-medium text-[#252522] transition-colors hover:bg-[#EDE8DF]"
              >
                <span>Browse Selected Works</span>
              </button>
            </div>
          </section>
        )}
      </Layout>
    </MotionConfig>
  );
}
