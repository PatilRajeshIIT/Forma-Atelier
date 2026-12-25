# Design System — FL-D01 Forma Atelier

## 1. Brand Essence

- **Name**: FORMA ATELIER
- **Tagline**: *Spaces shaped by intention.*
- **Monogram**: Original geometric `FA` architectural plan monogram (`src/components/Monogram.tsx`)
- **Disclosure**: *Original Concept Demonstration — Not a Client Commission. Designed and developed by NOETILUX AI.*

---

## 2. Color System

| Token / Role | Hex | Usage |
| --- | --- | --- |
| Warm Ivory | `#EDE8DF` | Primary editorial canvas and architectural stone panels |
| Soft Linen | `#F9F7F2` | Elevated card surfaces, navigation chrome, control docks |
| Architectural Charcoal | `#252522` | Primary ink, high-contrast headlines, primary CTA buttons |
| Muted Slate Charcoal | `#57534B` | Secondary editorial copy (WCAG AA contrast on Ivory/Linen) |
| Natural Taupe | `#A89A86` | Architectural hairlines, structural grid accents |
| Brushed Bronze | `#8B7257` | Refined interactive accents, active indicators, focus rings |

---

## 3. Self-Hosted Typography (`FA-F11`)

All typefaces are bundled locally as Latin WOFF2/WOFF assets via `@fontsource/*` (imported in `src/main.tsx`), guaranteeing **zero external Google Fonts requests** and full compatibility with strict `font-src 'self'` CSP:

- **Display / Editorial Serif**: **Cormorant Garamond** (`400`, `500`, `600`, `400 italic`) — SIL OFL 1.1 (`@fontsource/cormorant-garamond`)
- **Body / Interface Sans**: **Manrope** (`400`, `500`, `600`) — SIL OFL 1.1 (`@fontsource/manrope`)

---

## 4. Responsive Image System (`FA-F08`)

`src/components/ArchitecturalImage.tsx` renders Vite-bundled responsive WebP pairs (`srcSet` + `sizes`), explicit `width`/`height` attributes to prevent CLS, eager `fetchPriority="high"` for the above-the-fold hero, and lazy async decoding for below-the-fold imagery.

---

## 5. Accessible Dialogs & Motion Discipline (`FA-F07`)

- **Modal & Drawer Accessibility (`useAccessibleDialog`)**:
  - Moves focus into the dialog on open
  - Traps `Tab` and `Shift+Tab` inside the dialog
  - Closes on `Escape` and restores focus to the triggering button
  - Locks `document.body` scroll while open and cleanly unlocks on close/unmount
  - Marks background landmarks (`header`, `#main-content`, `footer`) with `inert` and `aria-hidden="true"` while open
- **Reduced Motion**: Automatically respects `prefers-reduced-motion: reduce` and provides a persistent header/drawer toggle that simplifies page transitions and pauses non-essential 3D motion.
