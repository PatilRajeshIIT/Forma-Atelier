# Forma Atelier (`FL-D01-HF01`) — Hardening Walkthrough

# Security Summary

During commercial hardening of **Forma Atelier (`FL-D01`)**, we reviewed and strengthened every client-side trust boundary so the demonstration can run safely as a standalone static site with zero external data leakage:

- **Strict Contact & External Link Verification**: Centralized the official NOETILUX AI email (`noetiluxai@gmail.com`) and WhatsApp channel (`https://wa.me/919067111988`) in `src/config/brand.ts` and enforced an allowlist check (`isSafeApprovedBusinessContactUrl`) on every outbound link. Email links reject extra recipients, unauthorized headers (`cc`, `bcc`, `to`, `reply-to`), and header line-break injection, while external links reject unsafe protocols, protocol-relative paths, backslashes, embedded credentials, localhost targets, and raw or encoded control characters.
- **Stateless Validation & Strict Routing**: Separated non-global validation patterns from global cleanup patterns in `src/lib/security.ts` so repeated checks never drift across calls, and tightened `isValidSlug()` / `normalizeRoutePath()` so malformed, uppercase, traversal, whitespace, or trailing-newline routes fall cleanly to the not-found page without silent coercion.
- **Zero Raw HTML Injection & Zero Hidden Network or Storage Calls**: Removed the last `.innerHTML` clearing call (`SpatialPavilion3D.tsx` now uses `replaceChildren()`), self-hosted all Cormorant Garamond and Manrope fonts so `index.html` makes zero third-party network requests, verified zero `fetch`/XHR/beacon or browser storage usage, pruned 7 unused packages (`bun audit`: 0 vulnerabilities across 135 packages), and added a strict production Content Security Policy and HTTP security header config in `/public/_headers`.

## PoC Verification

All 20 negative security checks and 5 domain checks were verified directly against the hardened codebase and compiled production bundle via `bun run test` (`vitest run`) and `bun audit`:

1. **Stateless Control-Character & URL Hardening (`src/tests/security.test.ts` #03–#07)**: Verified across 10 repeated iterations that `javascript:`, `data:`, `vbscript:`, `file:`, `http:`, protocol-relative (`//evil.example.com`), backslash-normalized, credential-bearing (`user:pass@wa.me`), and raw/percent-encoded control-character URLs (`%00`, `%0d%0a`, `%7f`) consistently return `false`.
2. **Email Recipient & Header Injection Defense (`src/tests/security.test.ts` #08–#09, #18)**: Verified that multi-recipient commas/semicolons, obsolete placeholder addresses, `cc`/`bcc`/`to`/`reply-to` parameters, and CRLF subject injection are rejected while the official `noetiluxai@gmail.com` link with a multiline body and `FL-D01 Forma Atelier` subject passes.
3. **Route & Slug Strictness (`src/tests/security.test.ts` #11–#13)**: Verified that traversal strings (`../etc/passwd`), uppercase slugs, extra segments, whitespace, and trailing newlines (`the-courtyard-residence\n`) resolve directly to `not-found`.
4. **Static Source, Bundle & Dependency Verification (`src/tests/security.test.ts` #01, #14–#20 & `bun audit`)**: Verified zero `dangerouslySetInnerHTML`, `.innerHTML =`, `document.write()`, `fetch()`, `localStorage.`, cookies, API keys, external font URLs, placeholder contacts, or private/raw `.jpg` files in `src/` and `dist/`, plus `0 vulnerabilities` across 135 audited packages in `bun.lock`.
5. **Unverified Runtime Scope**: Live browser E2E checks (`e2e/forma-atelier.spec.ts`), visual screenshots, Lighthouse audits, and live HTTP header enforcement could not execute inside this browserless sandbox and remain documented as `NOT RUN` pending local/CI Chromium execution and hosting verification.
