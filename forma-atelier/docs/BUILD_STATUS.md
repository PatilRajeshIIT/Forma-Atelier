# Build Status & Baseline Reconciliation — FL-D01 Forma Atelier (`FL-D01-HF01`)

**Date**: 2026-12-11  
**Account**: Account 03 — NOETILUX AI  
**Project**: `FL-D01` — Forma Atelier  
**Work Package**: `FL-D01-HF01` (Accelerated Commercial Hardening and Portfolio Integration Readiness)  
**Additional Recurring Expenditure**: **INR 0**

---

## 1. Source Fingerprints & Rollback Point

- **Reference Reviewed Archive (External Audit Input)**: `forma-atelier-architecture-interior-design-dec-12-2026-12-23-30-am.zip`  
  SHA-256: `a80e3413c07b5c80b8c9c0ab11f94fd3512f4786d8b70fb75716d8493ce83124` (identifies the reviewed archive prior to workspace inspection)
- **Baseline Source Fingerprint** (`find src index.html package.json vite.config.ts -type f ! -path 'src/assets/*' ! -path 'src/media/*' | sort | xargs sha256sum | sha256sum`):  
  `45b9b4f6f5b5b3fff5f72e36e0e915e7d1b51b89de37b7af929ac8e4cbc40d83`
- **Final Source Fingerprint** (exact same file-set scope):  
  `d1550765b2e466a4262da8b933b01b0ee17d373fb3708564c9bf0d2a7555f602`
- **Extended Final Config Fingerprint** (including `vitest.config.ts` and `public/_headers`):  
  `658b2d824ad304b63ea46de764eead82ec63772414dd1bbb29889102d2972a64`
- **Exportable Rollback Backup Archive**:
  - Path: `/backups/fl-d01-baseline-rollback.tar.gz` (ignored by `.gitignore`, verified absent from `dist/`)
  - SHA-256: `a8c8715353427ba8e7584c1357e1f99d63b1aa0df1a620272c54994b7a2d597b`
  - **Rollback Procedure**:
    ```bash
    # Verify archive integrity before restoring
    sha256sum backups/fl-d01-baseline-rollback.tar.gz
    # Restore baseline files into workspace root
    tar -xzf backups/fl-d01-baseline-rollback.tar.gz -C .
    # Re-sync dependencies and verify baseline build
    bun install && bun run build
    ```

---

## 2. Dependency & Build Summary

- **Package Manager & Lockfile**: `bun 1.4.5` (`bun.lock`)
- **Unused Packages Removed**: `@google/genai`, `express`, `dotenv`, `@types/express`, `autoprefixer`, `esbuild`, `tsx`
- **Fonts Added**: `@fontsource/cormorant-garamond` (`^5.3.1`), `@fontsource/manrope` (`^5.3.2`)
- **Audit**: `bun audit` → **0 vulnerabilities found (checked 135 packages)** (down from 285 baseline packages)
- **Type Check (`bun run lint`)**: **PASS**
- **Tests (`bun run test`)**: **PASS — 25/25** (5 domain unit tests + 20 negative security tests)
- **Production Build (`bun run build`)**: **PASS** (`dist/` = `2.7 MB`, relative `base: './'`)

---

## 3. Deployment & Remaining Release Blockers

**Deployment Status**: `NOT_DEPLOYED_LOCAL_PREVIEW_ONLY` (no public hosting activated, no billing enabled, flagship NOETILUX AI application untouched).

### Remaining Public-Release Blockers
1. **Commercial-Use Verification for 6 Generated Images (`FA-F06`)**: Owner must confirm commercial-use terms for the 6 platform-generated architectural photographs (archived in `/originals/images/`, display WebPs in `/src/media/images/`) or replace them with owner-licensed photography prior to public hosting.
2. **Real Browser / Responsive / Lighthouse Verification (`FA-F13`)**: Run `npx playwright test` (`e2e/forma-atelier.spec.ts`) and capture real desktop/mobile screenshots plus Lighthouse scores on a Chromium-equipped machine or CI runner.
3. **Live HTTP Header Verification (`FA-F12`)**: Confirm that the target static host serves all headers configured in `/public/_headers` (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and appropriate `X-Robots-Tag`) via `curl -I` and browser DevTools.
