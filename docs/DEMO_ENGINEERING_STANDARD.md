# NOETILUX AI — Reusable Demo Engineering Standard (`FL-D02` – `FL-D15`)

Derived directly from `FL-D01` (Forma Atelier) and `FL-D01-HF01` hardening, this standard governs every remaining independent industry demonstration website in the NOETILUX AI portfolio.

---

## 1. Centralized Official Contact Configuration
- Store NOETILUX AI business contact channels in one typed config module (`src/config/brand.ts`).
- Use only verified official business details (`noetiluxai@gmail.com`, `https://wa.me/919067111988`) with project-specific email subjects (`Website Development Inquiry — FL-DXX <Brand>`).
- Never ship placeholder emails or phone numbers; validate all outbound business links against an explicit allowlist (`isSafeApprovedBusinessContactUrl()`).
- Keep demonstration forms local-only (in-memory preview/copy/export) with explicit fictional-brand disclosure.

## 2. Stateless Security Validators & Input Hygiene
- Never reuse a global regex (`/g`) with `.test()` — separate non-global validation regexes from global `.replace()` sanitization regexes.
- Reject unsafe URL protocols, protocol-relative URLs (`//`), backslashes, embedded credentials (`user:pass@`), localhost/private hosts, and raw or percent-encoded control characters (`%00`–`%1F`, `%7F`).
- For `mailto:` links, enforce a single approved recipient, block `,`/`;`/`%2C`, block `cc`/`bcc`/`to`/`reply-to`, and block CRLF in `subject` while allowing clean multiline `body`.
- Reject invalid, uppercase, traversal, whitespace, or trailing-newline route slugs without silent normalization.
- Rely on React text escaping for XSS defense; maintain zero `dangerouslySetInnerHTML`, `.innerHTML =`, or `document.write()` sinks.

## 3. Zero-External-Request Self-Hosted Typography
- Bundle display and body fonts locally via `@fontsource/*` (SIL OFL 1.1 or commercially cleared licenses).
- Never load fonts from Google Fonts CDN in `index.html`, enabling strict `font-src 'self'` and `connect-src 'none'` CSP policies.

## 4. Responsive Optimized Image Pipeline
- Archive untouched high-resolution source originals outside `src/` (e.g., `/originals/images/`) so they never bloat `dist/`.
- Convert display imagery to responsive WebP (and optionally AVIF) variants in `src/media/images/` (desktop `1200–1600w` + mobile `720–800w`) with stripped metadata, `srcSet`/`sizes`, explicit `width`/`height`, eager `fetchPriority="high"` for LCP hero, and lazy decoding below the fold.

## 5. Honest Asset Provenance & Licensing Ledger
- Maintain `docs/ASSET_LICENSES.md` listing every photographic, vector, font, and procedural asset with exact provenance, creation date, and license.
- Explicitly mark any unverified AI-generated or third-party assets as a public-release blocker until cleared by the owner.

## 6. Code Splitting & 3D Budget Discipline
- Eagerly load only the landing route (`HomePage`); wrap all secondary routes in `React.lazy()` + `Suspense`.
- Split heavy libraries (`three`, `motion`, `react`) via Vite `manualChunks` so WebGL/3D never downloads on non-3D routes.
- Every 3D viewport must pause offscreen (`IntersectionObserver`) **and** on hidden browser tabs (`document.visibilitychange`), detect software WebGL, respect reduced motion, expose a clean 2D fallback, and dispose all GPU resources on unmount.

## 7. Accessible Dialogs, Drawers & Keyboard Navigation
- Reuse a shared `useAccessibleDialog` hook for every modal, lightbox, and drawer: initial focus, `Tab`/`Shift+Tab` trap, `Escape` close, focus restoration, body scroll lock/unlock, and `inert` + `aria-hidden="true"` on background landmarks.
- Include a visible skip-to-content link, clear focus indicators, WCAG AA contrast, and a reduced-motion toggle.

## 8. Dependency Hygiene & Lockfile Auditing
- Remove unused template backend, AI SDK, or build packages immediately.
- Standardize on one lockfile (`bun.lock` or `package-lock.json` — never mixed) and require zero high/critical vulnerabilities via `bun audit` / `npm audit` before sign-off.
- Remove unused secret keys from `.env.example`.

## 9. Mandatory Negative Security & Domain Test Suites
- Ship automated Vitest unit + static + bundle security tests covering XSS sinks, URL/mailto/slug validation, stateless regex checks, zero external requests, zero browser storage/cookies, zero secrets/placeholders in `src/` and `dist/`, and clean `dist/` output.
- Ship a runnable Playwright E2E + responsive suite (`e2e/*.spec.ts` + `playwright.config.ts`) excluded from `tsconfig.json` and `vitest.config.ts`.

## 10. Production Security Headers & Subpath Hosting
- Configure `base: './'` with hash-based routing (`#/...`) for zero-config root or subdirectory hosting.
- Ship `/public/_headers` + `docs/HOSTING_SECURITY_HEADERS.md` with strict CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS, preview `X-Robots-Tag`, and immutable `/assets/*` caching.

## 11. Machine-Readable Integration Manifest & Evidence Honesty
- Maintain `/noetilux-integration.manifest.json` with accurate routes, features, build/preview commands, test statuses, exact bundle/asset metrics, commercial-use status, and `verifiedDemoUrl: null` until live deployment is verified.
- Never fabricate unexecuted browser tests, screenshots, Lighthouse scores, live header checks, or licensing approvals—report unexecuted items honestly as `NOT RUN`.
