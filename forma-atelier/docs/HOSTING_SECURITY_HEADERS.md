# Hosting Security Headers & Static Deployment Configuration (FL-D01 — Forma Atelier)

**Status**: Configuration authored in `/public/_headers` and documented below for Nginx, Caddy, Cloudflare Pages, Netlify, and Vercel.  
**Verification Note**: Live HTTP response header enforcement is **NOT VERIFIED** in this sandbox and **must be verified** with `curl -I` / browser DevTools on the actual hosting provider before public release.

---

## 1. Content Security Policy (CSP) Rationale

Because Forma Atelier (`FL-D01-HF01`) self-hosts all Cormorant Garamond and Manrope WOFF2 fonts via `@fontsource/*`, bundles all WebP display imagery locally, and makes zero runtime API or analytics requests, the site enforces a strict zero-third-party-origin CSP:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-ancestors 'self'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests
```

Directive breakdown:
- `default-src 'self'`: Restricts all unlisted resource types to same-origin.
- `script-src 'self'`: Only bundled Vite ES modules execute; zero inline scripts or `eval`.
- `style-src 'self' 'unsafe-inline'`: Permits the compiled Tailwind CSS stylesheet plus React/Motion runtime inline transform/opacity styles.
- `img-src 'self' data: blob:`: Allows local WebP assets, procedural Three.js `CanvasTexture` / SVG data URIs, and local `.txt` export blob handling.
- `font-src 'self'`: Serves self-hosted `@fontsource` WOFF2/WOFF font files with zero external Google Fonts requests.
- `connect-src 'none'`: Enforces zero runtime `fetch`/`XHR`/WebSocket network calls.
- `object-src 'none'`, `media-src 'none'`, `form-action 'none'`: Disables plugins, remote media, and form exfiltration.
- `frame-ancestors 'self'`: Prevents clickjacking while permitting same-origin portfolio preview embedding (change to `'none'` if standalone-only hosting is desired, or add the approved parent NOETILUX AI origin if embedded cross-origin).
- `upgrade-insecure-requests`: Ensures HTTPS transport in production.

---

## 2. Standard Security & Preview Headers

| Header | Value | Purpose |
| --- | --- | --- |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage on external NOETILUX AI inquiry links |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` | Disables unused sensitive browser APIs |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Enforces HTTPS for 1 year on TLS hosts |
| `X-Robots-Tag` | `noindex, nofollow` | Prevents search engine indexing during preview / staging review (remove only upon approved public SEO launch) |

---

## 3. Caching Directives

- `/assets/*`: `Cache-Control: public, max-age=31536000, immutable` (Vite content-hashed JS, CSS, WebP, and WOFF2 assets)
- `/index.html`: `Cache-Control: no-cache, no-store, must-revalidate` (ensures fresh asset manifest pointers)

---

## 4. Platform-Specific Examples

### Cloudflare Pages / Netlify
Automatically applied from `/public/_headers` (copied into `dist/_headers` during `bun run build`).

### Nginx
```nginx
location / {
    try_files $uri $uri/ /index.html;
    add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-ancestors 'self'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Robots-Tag "noindex, nofollow" always;
}

location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable" always;
}
```

### Caddy
```caddyfile
header {
    Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-ancestors 'self'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests"
    X-Content-Type-Options "nosniff"
    Referrer-Policy "strict-origin-when-cross-origin"
    Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
    Strict-Transport-Security "max-age=31536000; includeSubDomains"
    X-Robots-Tag "noindex, nofollow"
}
```

### Subdirectory Hosting Note (`base: './'` + Hash Routing)
Vite builds with `base: './'` and Forma Atelier uses hash-based routes (`#/projects`, `#/materials`, etc.), allowing the compiled `dist/` directory to be hosted cleanly at either `/` or any subpath such as `/demos/forma-atelier/` without server-side URL rewrite rules.
