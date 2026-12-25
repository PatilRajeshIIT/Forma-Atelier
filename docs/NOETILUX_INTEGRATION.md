# NOETILUX AI Portfolio Integration Guide — FL-D01 Forma Atelier (`FA-F14`)

This document describes how the flagship **NOETILUX AI** portfolio links to, embeds, or stages **`FL-D01` — Forma Atelier** without modifying the flagship runtime or introducing shared runtime coupling.

---

## 1. Integration Contract

- **Manifest File**: `/noetilux-integration.manifest.json`
- **Project ID**: `FL-D01`
- **Work Package**: `FL-D01-HF01`
- **Runtime Independence**: 100% standalone static bundle (`dist/`). No API server, database, or shared runtime dependency on the flagship NOETILUX AI app.
- **Additional Recurring Cost**: **INR 0**

---

## 2. Routing & Subdirectory Hosting Compatibility

Forma Atelier uses **hash-based routing** (`#/...`) combined with Vite relative asset paths (`base: './'`):

- Works identically when deployed at root (`/`) **or** under a portfolio subpath such as `/demos/forma-atelier/`.
- Requires **zero server-side SPA rewrite rules** for subroutes (`#/studio`, `#/projects`, `#/projects/the-courtyard-residence`, `#/materials`, `#/contact`, etc.).
- Note for parent portfolio links: always point deep links using hash notation (e.g., `<demo-base-url>/#/materials` or `<demo-base-url>/#/projects/the-courtyard-residence`).

---

## 3. Official NOETILUX AI Inquiry Channels

All business inquiry CTAs inside Forma Atelier are centralized in `src/config/brand.ts` and strictly validated via `isSafeApprovedBusinessContactUrl()`:

- **Email**: `noetiluxai@gmail.com` (subject: `Website Development Inquiry — FL-D01 Forma Atelier`)
- **WhatsApp**: `https://wa.me/919067111988` (pre-encoded website-development inquiry message)

Forma Atelier never accepts or submits real architectural commissions; its consultation brief studio runs strictly in local browser memory.

---

## 4. Local Preview & CI Commands (Bun)

```bash
bun install
bun run lint
bun run test
bun audit
bun run build
bun run preview
```

---

## 5. Pre-Hosting Checklist Before Setting `verifiedDemoUrl`

1. Obtain owner commercial-use sign-off (or licensed replacements) for the 6 architectural photographs (`docs/ASSET_LICENSES.md`).
2. Execute `npx playwright test` in a browser-capable environment and attach verified desktop/mobile screenshots to `noetilux-integration.manifest.json`.
3. Deploy `dist/` to an approved zero-cost static host and verify live HTTP security headers from `/public/_headers` (`docs/HOSTING_SECURITY_HEADERS.md`).
4. Update `verifiedDemoUrl` and `deploymentStatus` in `noetilux-integration.manifest.json` only after live verification passes.
