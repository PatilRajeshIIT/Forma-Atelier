# FORMA ATELIER — FL-D01

**Original Concept Demonstration — Not a Client Commission.**  
*Designed and developed by NOETILUX AI.*

Forma Atelier (`FL-D01`) is an independently functional luxury architecture and interior design demonstration website built for the NOETILUX AI industry portfolio. Hardened under work package **`FL-D01-HF01`**, it operates with zero external runtime network requests, zero backend/database dependencies, zero recurring expenditure (**INR 0**), self-hosted typography, responsive WebP display imagery, route-level code splitting, strict client-side security validation, and accessible modal focus management.

---

## Core Features

- **Editorial Brand Identity**: Original geometric `FA` architectural monogram, warm ivory (`#EDE8DF`) & architectural charcoal (`#252522`) palette, self-hosted **Cormorant Garamond** and **Manrope** WOFF2 fonts (`@fontsource/*`).
- **Six Fictional Architectural Projects**: Individual monograph pages (`/projects/:slug`) with architectural elevation/section diagrams, spatial zoning layouts, material schedules, and high-resolution responsive WebP imagery.
- **Interactive Gallery & Accessible Lightbox**: Filterable by Residential, Commercial, Hospitality, and Interior Design, paired with a focus-trapped, keyboard-accessible (`Escape`, `Tab`, arrow keys) full-screen lightbox.
- **Material Studio & Procedural Three.js Pavilion (`/materials`)**: 8-material tactile explorer driving a live multi-surface composition, daylight modes, and an interactive procedural Three.js architectural pavilion with exploded structural layers, damped camera presets, hidden-tab & offscreen suspension, software-WebGL guard, reduced-motion support, and 2D axonometric fallback.
- **Services, Design Process & Journal**: Six conceptual architectural services with honest non-licensure disclosure, scroll-linked 6-stage design process timeline, and three original architectural essays with custom SVG diagrams.
- **Local-Only Consultation Brief Studio (`/contact`)**: Validated in-memory brief generator (preview, edit, copy, `.txt` export) with zero storage or transmission, paired with separate official **NOETILUX AI** website-development inquiry links.

---

## Official NOETILUX AI Business Inquiry Channels

Contact links on this demonstration are exclusively for **NOETILUX AI website development and digital solution inquiries** (Forma Atelier is fictional and does not accept architectural commissions):

- **Email**: `noetiluxai@gmail.com` (subject prefilled with `Website Development Inquiry — FL-D01 Forma Atelier`)
- **WhatsApp**: `https://wa.me/919067111988`

---

## Commands (Bun / Lockfile-Backed)

This workspace uses `bun.lock` (`bun 1.4.5`).

```bash
# Install dependencies
bun install

# Start local development server (port 3000)
bun run dev

# Type-check with TypeScript
bun run lint

# Run unit & 20-point security test suite (Vitest)
bun run test

# Dependency security audit against bun.lock
bun audit

# Build production static bundle (relative base './' for root or subpath hosting)
bun run build

# Preview production build locally
bun run preview
```

### Browser End-to-End Verification (Playwright)

A complete Playwright E2E and responsive verification suite is included at `e2e/forma-atelier.spec.ts` with `playwright.config.ts`. Because headless Chromium is not present inside the sandbox container, run it on a local workstation or CI runner with browser support:

```bash
npx playwright install chromium
npx playwright test
```

---

## Documentation Index

- `docs/ARCHITECTURE.md` — Application structure, code splitting, routing, and 3D architecture
- `docs/DESIGN_SYSTEM.md` — Brand palette, self-hosted typography, motion, and accessible dialog system
- `docs/ASSET_LICENSES.md` — Provenance, WebP conversion, preserved originals, and commercial-use release blocker
- `docs/SECURITY_REVIEW.md` — Security controls, 20-point negative test suite, and audit summary
- `docs/HOSTING_SECURITY_HEADERS.md` — Production CSP and HTTP security header config (`/public/_headers`)
- `docs/TEST_REPORT.md` — Exact build, test, bundle, and image metrics + unexecuted browser scope
- `docs/BUILD_STATUS.md` — Baseline reconciliation, rollback backup hash, and release readiness
- `docs/NOETILUX_INTEGRATION.md` — Integration contract, hash-routing notes, and subpath compatibility
- `docs/DEMO_ENGINEERING_STANDARD.md` — Reusable engineering standard for `FL-D02` through `FL-D15`
- `noetilux-integration.manifest.json` — Machine-readable portfolio integration manifest
