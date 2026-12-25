# Asset Provenance, Optimization & Licensing Ledger — FL-D01 Forma Atelier (`FA-F06` & `FA-F08`)

**Last Updated**: 2026-12-11 (`FL-D01-HF01`)

---

## 1. Commercial-Use Release Blocker Status

> **RELEASE BLOCKER (PENDING OWNER SIGN-OFF):**  
> The 6 original architectural photographs were generated via the AI Studio platform image generation tool during initial `FL-D01` creation (`2026-12-11`). Their commercial-use and redistribution terms **have NOT been independently cleared** in this workspace. **Do NOT publish or host this demonstration publicly until the owner verifies commercial-use terms or replaces the 6 images with owner-licensed photography.**

---

## 2. Photographic Assets — Preserved Originals vs. Optimized WebP Display Variants

High-resolution original JPEG files (`4.7 MB` total) were moved out of `src/assets/` into `/originals/images/` so they are preserved untouched for archival reference while **never being copied into `dist/`**. Twelve responsive WebP variants (`920 KB` total on disk; `673.9 kB` desktop set / `264.5 kB` mobile set) were encoded via ImageMagick (`libwebp 1.2.2`, metadata stripped `-strip`, quality `82`/`80`, `-define webp:method=6`) into `/src/media/images/`.

| Project / Asset | Preserved Original (`/originals/images/`) | Desktop WebP (`/src/media/images/`) | Mobile WebP (`/src/media/images/`) | Provenance | Commercial Status |
| --- | --- | --- | --- | --- | --- |
| The Courtyard Residence (Hero) | `courtyard_residence_hero_1797014456751.jpg` | `courtyard_residence_hero-1600.webp` (`97.37 kB`) | `courtyard_residence_hero-800.webp` (`37.68 kB`) | Platform Image Generator (`2026-12-11`) | **Pending Owner Verification** |
| Terra House | `terra_house_villa_1797014456869.jpg` | `terra_house_villa-1200.webp` (`224.68 kB`) | `terra_house_villa-720.webp` (`83.59 kB`) | Platform Image Generator (`2026-12-11`) | **Pending Owner Verification** |
| The Urban Loft | `urban_loft_interior_1797014458388.jpg` | `urban_loft_interior-1200.webp` (`85.56 kB`) | `urban_loft_interior-720.webp` (`36.16 kB`) | Platform Image Generator (`2026-12-11`) | **Pending Owner Verification** |
| Stillwater Retreat | `stillwater_retreat_pavilion_1797014459099.jpg` | `stillwater_retreat_pavilion-1200.webp` (`85.08 kB`) | `stillwater_retreat_pavilion-720.webp` (`35.24 kB`) | Platform Image Generator (`2026-12-11`) | **Pending Owner Verification** |
| Meridian Workspace | `meridian_workspace_atrium_1797014459405.jpg` | `meridian_workspace_atrium-1200.webp` (`64.79 kB`) | `meridian_workspace_atrium-720.webp` (`27.50 kB`) | Platform Image Generator (`2026-12-11`) | **Pending Owner Verification** |
| The Ivory Residence | `ivory_residence_salon_1797014460766.jpg` | `ivory_residence_salon-1200.webp` (`116.40 kB`) | `ivory_residence_salon-720.webp` (`44.29 kB`) | Platform Image Generator (`2026-12-11`) | **Pending Owner Verification** |

- **Image Payload Reduction**:
  - Before (`FL-D01`): `4.7 MB` (`4,793 KB`) raw JPEGs shipped directly in `dist/`
  - After (`FL-D01-HF01`): `920 KB` total for all 12 WebP variants (`673.9 kB` desktop display set — **85.9% reduction**; `264.5 kB` mobile display set — **94.5% reduction**).

---

## 3. Fonts (Self-Hosted)

| Package | Typeface | License | Commercial Use | Hosting |
| --- | --- | --- | --- | --- |
| `@fontsource/cormorant-garamond` (`^5.3.1`) | Cormorant Garamond | SIL Open Font License 1.1 | Permitted | Self-hosted WOFF2/WOFF in `dist/assets/` |
| `@fontsource/manrope` (`^5.3.2`) | Manrope | SIL Open Font License 1.1 | Permitted | Self-hosted WOFF2/WOFF in `dist/assets/` |

---

## 4. Original Authored Vector & Procedural Assets

- `src/components/Monogram.tsx` (`FA` geometric monogram): 100% original SVG authored for `FL-D01` — Cleared for NOETILUX AI commercial portfolio use.
- `src/components/ArchitecturalDiagrams.tsx` (elevation, section, spatial zoning, daylight & material diagrams): 100% original SVG authored for `FL-D01` — Cleared.
- `src/components/SpatialPavilion3D.tsx` (Three.js procedural pavilion geometry & Canvas2D stone/wood textures): 100% original procedural code — Cleared.

---

## 5. Third-Party Runtime & Dev Libraries

All remaining dependencies in `package.json` use permissive open-source licenses (`MIT`, `ISC`, or `SIL OFL 1.1`): `react`, `react-dom`, `three`, `motion`, `lucide-react`, `@fontsource/cormorant-garamond`, `@fontsource/manrope`, `tailwindcss`, `@tailwindcss/vite`, `vite`, `@vitejs/plugin-react`, `typescript`, `vitest`.
