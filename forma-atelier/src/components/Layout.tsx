import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { BRAND, FULL_NAV_ITEMS, PRIMARY_NAV_ITEMS } from '../config/brand';
import { buildHref } from '../lib/router';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { FormaMonogram } from './FormaMonogram';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  children: React.ReactNode;
}

export function Layout({
  currentPath,
  onNavigate,
  reducedMotion,
  onToggleReducedMotion,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const isHomeTop = currentPath === '/' && !scrolled;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useAccessibleDialog({
    isOpen: mobileMenuOpen,
    onClose: closeMobileMenu,
    dialogRef: drawerRef,
    initialFocusRef: closeButtonRef,
    returnFocusRef: menuButtonRef,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F7F2] text-[#252522]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#252522] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F9F7F2]"
      >
        Skip to main content
      </a>

      {/* Strict 3-Zone Top Bar Contract with Modern Glassmorphic Transition */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isHomeTop
            ? 'bg-gradient-to-b from-[#181816]/75 via-[#181816]/30 to-transparent text-[#F9F7F2]'
            : 'border-b border-[#252522]/10 bg-[#F9F7F2]/88 text-[#252522] backdrop-blur-md'
        }`}
      >
        {/* Reading Progress Hairline */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[#8B7257]"
          />
        )}

        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-[76px] lg:px-12">
          {/* Zone 1: Single-line brand mark */}
          <a
            href={buildHref('/')}
            onClick={(e) => handleNavClick(e, '/')}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap"
          >
            <FormaMonogram className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-serif text-xl font-medium tracking-[0.06em] whitespace-nowrap">
              Forma Atelier
            </span>
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active =
                currentPath === item.path ||
                (item.path === '/projects' && currentPath.startsWith('/projects/')) ||
                (item.path === '/journal' && currentPath.startsWith('/journal/'));

              return (
                <a
                  key={item.path}
                  href={buildHref(item.path)}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isHomeTop
                      ? active
                        ? 'text-[#F9F7F2]'
                        : 'text-[#F9F7F2]/80 hover:text-[#F9F7F2]'
                      : active
                        ? 'text-[#252522]'
                        : 'text-[#57534B] hover:text-[#252522]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-300 ${
                      isHomeTop ? 'bg-[#F9F7F2]' : 'bg-[#8B7257]'
                    } ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu trigger on small screens) */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={buildHref('/contact')}
              onClick={(e) => handleNavClick(e, '/contact')}
              className={`hidden whitespace-nowrap shrink-0 items-center gap-1.5 px-5 py-2.5 text-xs font-medium tracking-[0.04em] transition-colors lg:inline-flex ${
                isHomeTop
                  ? 'border border-[#F9F7F2]/45 bg-[#181816]/40 text-[#F9F7F2] backdrop-blur-sm hover:border-[#F9F7F2] hover:bg-[#F9F7F2] hover:text-[#181816]'
                  : 'bg-[#252522] text-[#F9F7F2] hover:bg-[#6E5841]'
              }`}
            >
              <span>Plan Your Space</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 bg-[#181816]/65 backdrop-blur-xs lg:hidden"
            onClick={closeMobileMenu}
          >
            <motion.aside
              id="mobile-navigation-drawer"
              ref={drawerRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-nav-heading"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto bg-[#F9F7F2] px-6 py-5 text-[#252522]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#252522]/12 pb-4">
                  <div className="flex items-center gap-2.5">
                    <FormaMonogram className="h-6 w-6" />
                    <span id="mobile-nav-heading" className="font-serif text-xl tracking-[0.05em]">
                      Forma Atelier
                    </span>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 items-center justify-center text-[#252522]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Full site navigation" className="mt-6 flex flex-col">
                  {FULL_NAV_ITEMS.map((item) => {
                    const active = currentPath === item.path;
                    return (
                      <a
                        key={item.path}
                        href={buildHref(item.path)}
                        onClick={(e) => handleNavClick(e, item.path)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-[44px] items-center justify-between border-b border-[#252522]/8 py-3 font-serif text-2xl transition-colors ${
                          active ? 'text-[#6E5841]' : 'text-[#252522] hover:text-[#6E5841]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <span className="font-sans text-xs text-[#6E5841]">Active</span>}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[#252522]/12 pt-5">
                <button
                  type="button"
                  onClick={onToggleReducedMotion}
                  aria-pressed={reducedMotion}
                  className="flex min-h-[44px] w-full items-center justify-between border border-[#252522]/15 bg-[#EDE8DF]/70 px-4 py-2 text-xs font-medium text-[#252522]"
                >
                  <span>Reduced Motion Mode</span>
                  <span>{reducedMotion ? 'Enabled' : 'Standard'}</span>
                </button>
                <p className="text-xs leading-relaxed text-[#57534B]">
                  {BRAND.disclosureShort} {BRAND.disclosureAttribution}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Flagship Obsidian Architectural Footer */}
      <footer className="border-t border-[#F9F7F2]/10 bg-[#181816] text-[#EDE8DF]">
        <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[#F9F7F2]">
                <FormaMonogram className="h-7 w-7 text-[#C4AC90]" />
                <span className="font-serif text-2xl tracking-[0.06em]">Forma Atelier</span>
              </div>
              <p className="mt-4 max-w-md font-serif text-2xl italic leading-snug text-[#F9F7F2]/92">
                {BRAND.tagline}
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#EDE8DF]/72">
                {BRAND.disclosureFull}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#C4AC90]">
                  Portfolio
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={buildHref('/')}
                      onClick={(e) => handleNavClick(e, '/')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/projects')}
                      onClick={(e) => handleNavClick(e, '/projects')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Projects
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/materials')}
                      onClick={(e) => handleNavClick(e, '/materials')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Materials &amp; Finishes
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/studio')}
                      onClick={(e) => handleNavClick(e, '/studio')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Studio
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#C4AC90]">
                  Practice
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={buildHref('/services')}
                      onClick={(e) => handleNavClick(e, '/services')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/process')}
                      onClick={(e) => handleNavClick(e, '/process')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Design Process
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/journal')}
                      onClick={(e) => handleNavClick(e, '/journal')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Journal
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/contact')}
                      onClick={(e) => handleNavClick(e, '/contact')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Consultation Brief
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#C4AC90]">
                  Accessibility &amp; Notice
                </h2>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href={buildHref('/privacy')}
                      onClick={(e) => handleNavClick(e, '/privacy')}
                      className="text-[#EDE8DF]/82 transition-colors hover:text-[#F9F7F2]"
                    >
                      Privacy &amp; Disclosure
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onToggleReducedMotion}
                      aria-pressed={reducedMotion}
                      className="text-left text-sm text-[#EDE8DF]/82 underline decoration-[#8B7257] underline-offset-4 transition-colors hover:text-[#F9F7F2]"
                    >
                      {reducedMotion ? 'Reduced Motion: On' : 'Reduce Motion'}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-[#EDE8DF]/12 pt-8 text-xs text-[#EDE8DF]/68 sm:flex-row sm:items-center sm:justify-between">
            <p>{BRAND.disclosureShort}</p>
            <p>{BRAND.disclosureAttribution}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
