# Architecture Overview — FL-D01 Forma Atelier (`FL-D01-HF01`)

## 1. Independent Static Architecture

Forma Atelier (`FL-D01`) is a self-contained static React 19 + TypeScript + Vite 8 application designed to run independently of the flagship NOETILUX AI runtime with **INR 0** recurring cost:

- **Zero backend, database, auth, or paid APIs**
- **Zero external runtime network requests** (fonts self-hosted via `@fontsource/*`; WebP images ES-imported and bundled by Vite)
- **Zero browser storage or tracking** (`localStorage`, `sessionStorage`, cookies, and `IndexedDB` unused)
- **Subdirectory hosting ready**: Vite compiles with `base: './'` and hash-based client routing (`#/projects`, `#/materials`, etc.), allowing static deployment at `/` or any subpath (e.g., `/demos/forma-atelier/`) without server rewrite rules.

---

## 2. Directory Structure

```text
├── public/
│   └── _headers                    # Cloudflare Pages / Netlify HTTP security & cache headers
├── originals/
│   └── images/                     # 6 untouched high-res JPEG originals (4.7 MB, excluded from dist/)
├── src/
│   ├── config/brand.ts             # Centralized brand metadata & approved NOETILUX AI contacts
│   ├── data/                       # Typed fictional projects, services, process, materials, journal, WebP asset imports
│   ├── media/images/               # 12 responsive WebP display variants (920 KB total)
│   ├── hooks/
│   │   └── useAccessibleDialog.ts  # Focus trap, Escape close, scroll lock, landmark inert/aria-hidden
│   ├── lib/
│   │   ├── router.ts               # Strict hash router + scroll restoration + route metadata
│   │   └── security.ts             # Stateless regex validators, strict mailto/URL allowlists, brief sanitizer
│   ├── components/
│   │   ├── ArchitecturalDiagrams.tsx
│   │   ├── ArchitecturalImage.tsx  # Responsive srcSet/sizes WebP image component with intrinsic dimensions
│   │   ├── Layout.tsx              # Header, accessible mobile drawer, footer, skip link, reduced-motion toggle
│   │   ├── ProjectLightbox.tsx     # Focus-trapped full-screen architectural image lightbox
│   │   └── SpatialPavilion3D.tsx   # Procedural Three.js 3D pavilion with 2D fallback & tab/offscreen pause
│   ├── pages/                      # HomePage (eager) + 9 route-level React.lazy() secondary pages
│   └── tests/                      # Vitest domain (5) + negative security (20) test suites
├── e2e/forma-atelier.spec.ts       # Runnable Playwright desktop/mobile E2E & accessibility suite
├── playwright.config.ts            # Playwright configuration (preview server on port 4173)
├── vitest.config.ts                # Vitest runner scoped strictly to src/tests/**/*.test.ts
└── noetilux-integration.manifest.json
```

---

## 3. Code Splitting & Bundle Strategy

- **Eager Route**: `HomePage` loads immediately for instant first paint.
- **Lazy Routes (`React.lazy` + `Suspense`)**: `StudioPage`, `ProjectsPage`, `ProjectDetailPage`, `ServicesPage`, `ProcessPage`, `MaterialsPage`, `JournalPage`, `ContactBriefPage`, and `PrivacyPage` load on demand.
- **Manual Vendor Chunks (`vite.config.ts`)**:
  - `react-vendor`: React + ReactDOM (`404.35 kB` raw / `123.00 kB` gzip)
  - `motion-vendor`: Motion runtime (`162.65 kB` raw / `53.14 kB` gzip)
  - `three-vendor`: Three.js + OrbitControls + RoomEnvironment (`573.67 kB` raw / `141.64 kB` gzip — **strictly deferred to `/materials`**)
- **Asset Isolation**: Original high-resolution JPEGs reside in `/originals/images/` so Vite's `copy-unbundled-src-assets` plugin never copies multi-megabyte raw files into `dist/`.

---

## 4. Spatial 3D Runtime (`SpatialPavilion3D.tsx`)

- Procedural geometry and `CanvasTexture` PBR materials (zero external `.glb`/HDR downloads).
- Uses `mount.replaceChildren()` (no `.innerHTML`) for safe canvas mounting.
- **Performance & Resilience Guards**:
  - Detects software WebGL renderers (SwiftShader / llvmpipe) and drops pixel ratio/shadows or offers clean 2D axonometric SVG fallback.
  - Suspends animation loop via `IntersectionObserver` when scrolled offscreen **and** via `document.visibilitychange` when the browser tab is hidden.
  - Honors global reduced-motion preference and exposes a 1-click 2D fallback toggle plus full GPU geometry/material/texture/renderer disposal on unmount.

---

## 5. Security & Accessibility Architecture

- **Stateless Validation (`src/lib/security.ts`)**: Separate non-global regexes for `.test()` validation and global regexes strictly for `.replace()` sanitization, preventing JavaScript `RegExp.lastIndex` state bugs.
- **Strict Contact Allowlisting**: `isSafeApprovedBusinessContactUrl()` enforces exact approved NOETILUX AI email (`noetiluxai@gmail.com`, rejecting extra recipients, `cc`/`bcc`/`to`/`reply-to`, and header CRLF) and official WhatsApp (`https://wa.me/919067111988`).
- **Accessible Dialog Hook (`src/hooks/useAccessibleDialog.ts`)**: Shared by both the mobile navigation drawer (`Layout.tsx`) and full-screen project lightbox (`ProjectLightbox.tsx`) to enforce initial focus, `Tab`/`Shift+Tab` focus trapping, `Escape` dismissal, previous-focus restoration, body scroll locking, and `inert` + `aria-hidden="true"` isolation on background page landmarks (`header`, `#main-content`, `footer`).
