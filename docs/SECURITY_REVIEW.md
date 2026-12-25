# Security Review — FL-D01 Forma Atelier (`FL-D01-HF01`)

**Review Scope**: Client-side input validation, external/email URL hardening, routing safety, XSS defense, zero-storage privacy verification, dependency hygiene, bundle cleanliness, and production HTTP security headers.

---

## 1. Remediations Completed in `FL-D01-HF01`

1. **Official Contact Centralization & Allowlisting (`FA-F01`, `FA-F02`)**:
   - Replaced obsolete placeholder details across source, tests, docs, and manifest with centralized official NOETILUX AI channels (`noetiluxai@gmail.com` and `https://wa.me/919067111988`).
   - Enforced `isSafeApprovedBusinessContactUrl()` on all external NOETILUX AI CTA links (`target="_blank" rel="noopener noreferrer"`).
2. **Stateless Security Validators (`FA-F03`)**:
   - Eliminated `RegExp.lastIndex` state drift by separating non-global regexes for `.test()` checks from global regexes used exclusively in `.replace()` sanitization (`src/lib/security.ts`).
   - Hardened `isSafeExternalUrl()` against non-HTTPS schemes, protocol-relative URLs (`//...`), backslashes, embedded URL credentials (`user:pass@host`), raw & percent-encoded control characters (`%00`–`%1F`, `%7F`), and private/localhost/malformed hostnames.
   - Added strict `isSafeMailtoUrl()` requiring the single approved recipient (`noetiluxai@gmail.com`), blocking commas/semicolons/encoded separators, blocking `cc`/`bcc`/`to`/`reply-to`/unexpected parameters, and blocking CRLF header injection in `subject` while preserving safe multiline `body` newlines.
   - Hardened `isValidSlug()` and `normalizeRoutePath()` (`src/lib/router.ts`) to reject trailing newlines, leading/trailing whitespace, uppercase coercion, encoded traversal, and extra path segments without silent normalization.
   - Replaced `mount.innerHTML = ''` in `SpatialPavilion3D.tsx` with `mount.replaceChildren()` so zero raw HTML sinks exist anywhere in `src/`.
3. **Zero External Network Calls (`FA-F11`)**:
   - Migrated fonts to self-hosted `@fontsource/*` WOFF2/WOFF assets and removed Google Fonts `<link>` tags from `index.html`.
4. **Dependency Pruning & Lockfile Audit (`FA-F05`, `FA-F10`)**:
   - Removed 7 unused template packages (`@google/genai`, `express`, `dotenv`, `@types/express`, `autoprefixer`, `esbuild`, `tsx`) and removed `GEMINI_API_KEY` from `.env.example`.
   - Verified `bun audit` against `bun.lock`: **0 vulnerabilities found (checked 135 packages)**.
5. **Production Security Headers (`FA-F12`)**:
   - Authored `/public/_headers` (copied into `dist/_headers`) and `/docs/HOSTING_SECURITY_HEADERS.md` with strict zero-third-party `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and preview `X-Robots-Tag: noindex, nofollow`.

---

## 2. 20-Point Security Test Verification Matrix (`src/tests/security.test.ts`)

| # | Security Test Case | Verification Type | Result |
| --- | --- | --- | --- |
| 01 | Script injection payloads contained & zero raw HTML sinks (`dangerouslySetInnerHTML`, `.innerHTML =`, `document.write`) | Unit + Static | **PASS** |
| 02 | HTML injection payloads rendered via safe React text escaping & plain-text export | Unit | **PASS** |
| 03 | Malicious URL protocols (`javascript:`, `data:`, `vbscript:`, `file:`, `ftp:`, `http:`, localhost/loopback) rejected | Unit | **PASS** |
| 04 | Protocol-relative URLs (`//...`) and backslash-normalized URLs rejected | Unit | **PASS** |
| 05 | Embedded URL credentials (`user:pass@host`, `wa.me@evil.com`) rejected | Unit | **PASS** |
| 06 | Repeated control-character `.test()` calls remain stateless across 10+ iterations | Unit | **PASS** |
| 07 | Raw and percent-encoded control characters (`%0d%0a`, `%00`, `%7f`) rejected | Unit | **PASS** |
| 08 | Email recipient injection (`,`, `;`, `%2C`, unauthorized recipients) rejected | Unit | **PASS** |
| 09 | Email header injection (`cc`, `bcc`, `to`, `reply-to`, CRLF) rejected; safe multiline body preserved | Unit | **PASS** |
| 10 | Oversized inquiry inputs truncated on sanitize & rejected by validation | Unit | **PASS** |
| 11 | Invalid/uppercase/traversal/extra-segment project slugs rejected without silent normalization | Unit | **PASS** |
| 12 | Trailing newline and whitespace slug bypasses rejected | Unit | **PASS** |
| 13 | Invalid/long/query-injected hash routes resolve cleanly to `not-found` | Unit | **PASS** |
| 14 | Zero `fetch()`, `XMLHttpRequest`, `sendBeacon()`, or external font links in `src/` and `index.html` | Static | **PASS** |
| 15 | Zero `localStorage.`, `sessionStorage.`, `document.cookie =`, or `indexedDB` in `src/` | Static | **PASS** |
| 16 | Zero API key patterns, `GEMINI_API_KEY`, or obsolete placeholder contacts in `src/` and `.env.example` | Static | **PASS** |
| 17 | Production `dist/` bundle contains zero secrets, placeholder contacts, or external font URLs | Static (Bundle) | **PASS** |
| 18 | Approved NOETILUX AI destinations and `rel="noopener noreferrer"` verified | Unit + Static | **PASS** |
| 19 | Production `dist/` contains zero `.env`, `.pem`/`.key`, `backups/`, `originals/`, or raw `.jpg` files | Static (Bundle) | **PASS** |
| 20 | Unused backend/AI packages absent from `package.json` and `bun.lock` present | Static | **PASS** |

---

## 3. Unverified Runtime Scope (Honest Disclosure)

- **Live Browser Execution & Live CSP Header Enforcement**: Because headless Chromium is unavailable in this container and no live hosting server is deployed, browser-level DOM/CSP verification and live `curl -I` HTTP header verification remain **NOT RUN** and must be executed prior to public hosting (run `npx playwright test` locally and verify headers on the target host).
