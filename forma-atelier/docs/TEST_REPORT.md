# Test & Performance Verification Report — FL-D01 Forma Atelier (`FL-D01-HF01`)

**Execution Environment**: Containerized Linux workspace (`bun 1.4.5`, `node v22.23.5`, `vitest 5.1.2`, `vite 8.4.2`, `typescript 7.0.2`). No Chromium/Playwright browser binary is installed in this sandbox.

---

## 1. Automated Verification Summary

| Check | Command | Result | Scope / Notes |
| --- | --- | --- | --- |
| Production Build | `bun run build` (`vite build`) | **PASS** | `1.34s`, 2,114 modules transformed, `dist/` = `2.7 MB` |
| TypeScript Check | `bun run lint` (`tsc --noEmit`) | **PASS** | Zero errors across application and unit/security test files |
| Domain Unit Tests | `bun run test` (`src/tests/domain.test.ts`) | **PASS (5/5)** | Projects, slugs, WebP media imports, services, process, materials, journal |
| Security Test Suite | `bun run test` (`src/tests/security.test.ts`) | **PASS (20/20)** | 20 negative unit & static/bundle security tests (see `docs/SECURITY_REVIEW.md`) |
| Dependency Audit | `bun audit` | **PASS (0 vulnerabilities)** | Checked 135 packages against `bun.lock` (down from 285 packages) |
| Browser E2E Tests | `npx playwright test` | **NOT RUN** | Runnable suite authored in `e2e/forma-atelier.spec.ts` + `playwright.config.ts`; no browser binary in container |
| Responsive / Visual Screenshots | Playwright desktop & mobile | **NOT RUN** | Requires headless Chromium outside this container |
| Lighthouse Performance / A11y | Lighthouse CLI / DevTools | **NOT RUN** | Requires headless Chromium outside this container |
| Live HTTP Security Headers | `curl -I <hosted-url>` | **NOT RUN** | Config authored in `/public/_headers` & `docs/HOSTING_SECURITY_HEADERS.md`; verify on target host |

---

## 2. Image Optimization Before & After (`FA-F08`)

| Metric | Before (`FL-D01` Baseline) | After (`FL-D01-HF01`) | Delta |
| --- | --- | --- | --- |
| Raw JPEG Originals in `dist/` | `4.7 MB` (`4,793 KB`, 6 JPEGs) | `0 B` (archived safely in `/originals/images/`) | **-100%** raw JPEGs in `dist/` |
| Optimized WebP Variants (`src/media/images/`) | `0` | `920 KB` total across 12 responsive WebP files | Responsive `srcSet` + `sizes` |
| Desktop Display Image Set (6 WebPs: 1600px hero + 1200px cards) | `4,793 KB` | `673.88 kB` | **-85.9%** |
| Mobile Display Image Set (6 WebPs: 800px hero + 720px cards) | `4,793 KB` | `264.46 kB` | **-94.5%** |
| Hero Image (`courtyard_residence_hero`) | `742 KB` JPEG | `97.37 kB` (1600w) / `37.68 kB` (800w) WebP | **-86.9% desktop / -94.9% mobile** |

---

## 3. JavaScript & CSS Bundle Size Before & After (`FA-F09`)

| Chunk / Bundle | Before (`FL-D01` Baseline) | After (`FL-D01-HF01`) | Delta |
| --- | --- | --- | --- |
| Entry Application Chunk (`index.js`) | `1,195.9 kB` raw / `254.9 kB` gzip | `115.18 kB` raw / `31.77 kB` gzip | **-90.4% raw / -87.5% gzip** |
| Initial Home Route Total JS (`index` + `react-vendor` + `motion-vendor` + `rolldown-runtime`) | `1,195.9 kB` raw / `254.9 kB` gzip | `683.23 kB` raw / `208.48 kB` gzip | **-42.9% raw / -18.2% gzip** |
| Lazy 3D Studio Total (`MaterialsPage` + `three-vendor`) | `1,409.0 kB` raw / `282.6 kB` gzip | `622.84 kB` raw / `153.51 kB` gzip | **-55.8% raw / -45.7% gzip** |
| Secondary Lazy Page Chunks (9 routes) | Bundled into monolithic `index.js` | `5.52 kB` – `27.32 kB` raw each | Loaded strictly on navigation |
| Production Stylesheet (`index.css`) | `51.9 kB` raw / `8.5 kB` gzip | `42.32 kB` raw / `8.11 kB` gzip | **-18.5% raw / -4.6% gzip** |
| Total `dist/` Directory Size | `~7.3 MB` | `2.7 MB` (includes self-hosted WOFF2/WOFF fonts + 12 WebPs + JS/CSS) | **-63.0%** |

---

## 4. Running the Authored Playwright E2E Suite Locally (`FA-F13`)

`e2e/forma-atelier.spec.ts` verifies:
- Zero console errors, uncaught page errors, and zero external network requests across all routes
- Official NOETILUX AI email (`noetiluxai@gmail.com`) & WhatsApp (`https://wa.me/919067111988`) links
- Mobile drawer and project lightbox keyboard focus trapping, `Escape` closing, and focus restoration
- Category filtering, consultation brief validation/preview/copy/export, and 3D pavilion / 2D fallback controls
- Desktop (`1440×900`) and mobile (`390×844`) zero horizontal overflow checks and screenshot capture

Run on a browser-capable machine or CI runner:
```bash
bun install
bun run build
npx playwright install chromium
npx playwright test
```
