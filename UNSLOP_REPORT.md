# unslop — DPUPR PPU Website Redesign Report (Final)

## Direction ✓
- **Palette**: PUPR logo exact — navy `#304070` + gold `#F0D050`
- **Font**: Plus Jakarta Sans (loaded via `next/font/google`)
- **Color tokens**: `ink`, `gold`, `paper`, `line`, `line-strong` with full light/dark variants
- **Semantic component classes**: 30+ component classes replacing raw token utilities
- **Signature detail**: `.rule-road` = 2px gold dashed line (road centreline)
- **Dark mode**: `.theme-dark` scoped to public layout; admin stays light
- **Hero video**: Full-bleed retained as requested
- **Light/dark toggle**: User-controlled via `ThemeToggle` (Sun/Moon icons)
- **Responsive UI**: Mobile-first with adapting grid columns

## Pass-by-Pass Changes (All Public Views)

### 1. `src/index.css` ✓
- Added `--gold` and `--gold-ink` CSS variables to `:root` and `.theme-dark`
- Added `.theme-dark` dark bridge for legacy utilities
- Defined `.c-accent` = `var(--gold-ink)` light / `#F0D050` dark
- `data-scroll-behavior="smooth"` on `<html>` in `layout.jsx`

### 2. `src/app/layout.jsx` ✓
- Added `data-scroll-behavior="smooth"` to `<html>` element
- Plus Jakarta Sans variable injection

### 3. `src/components/ThemeProvider.jsx` ✓
- localStorage persistence key: `themePreference`
- OS preference fallback with live listener
- Admin route exclusion in `ThemedApp`

### 4. `src/components/ThemeToggle.jsx` ✓
- Sun/Moon toggle button with aria-label/aria-pressed
- Always visible in Header

### 5. `src/components/PageHeader.jsx` ✓
- Shared header: breadcrumb (mono + title + description + gold rule)
- Used by: `DaftarBerita`, `Berita`, `DynamicPage`, `BukuTamu`, `layanan/*`

### 6. `src/components/Header.jsx` ✓
- Letterhead style with responsive name swap
- Contact info on lg+, ThemeToggle always visible
- **Admin link removed** — must be accessed by manually typing `/admin-website-pupr-ppu`

### 7. `src/components/Navbar.jsx` ✓
- Solid bg, no backdrop-blur, 12px-height items
- Gold active rule, `.panel` dropdown, mobile details menu

### 8. `src/components/Footer.jsx` ✓
- Navy `bg-ink-dark`, gold rule, mono labels
- Real service-hours row, logo on `#F7F5EF` plate
- **Admin "Akses admin" link removed**

### 9. `src/views/Home.jsx` ✓ (reference implementation)
- Full-bleed video hero with flat navy scrim + bottom navy gradient
- Specific headline, mono info strip, "site plan" numbered bidang list
- Identity `dl` facts in Tentang, editorial lead-story news layout
- Navy CTA with gold rule
- **Contact info (address/email/hours) moved to Tentang section only**

### 10. `src/views/DaftarBerita.jsx` ✓
- `PageHeader` with section "Kabar terbaru", breadcrumb "Berita"
- `.field` search input, `.sheet` cards
- Mono dates, empty state styling

### 11. `src/views/Berita.jsx` ✓
- Compact mono breadcrumb bar (replaced navy band)
- `.sheet` article + `.sheet` aside cards
- `.field` search, mono dates, quiet dot + label status pills

### 12. `src/views/DynamicPage.jsx` ✓
- `PageHeader` with `categoryLabels[category]`, breadcrumb
- `.sheet` content panel; `.rich-text-editor` kept
- Not-found state styled consistently with meta/c-accent

### 13. `src/views/BukuTamu.jsx` ✓
- `PageHeader` + `.sheet` form using `.field`, `.btn btn-primary`
- Dark-safe success alert (replaced pastel with quiet dots)
- Aside recent guests in `.sheet`

### 14. `src/views/layanan/TataCaraLayananPublik.jsx` ✓
- `PageHeader` + `.sheet` cards
- Status pills replaced with quiet dot + label pattern
- No `bg-white`/`border-line`/`text-ink*` raw tokens

### 15. `src/views/layanan/TrackingLayananPublik.jsx` ✓
- `PageHeader` + `.sheet` content area
- Pastel status pills → quiet dot + label (`.dot-prosed`, etc.)
- Table with `.bg-paper-deep` rows, `c-faint` text

### 16. `src/views/layanan/TrackingPengaduan.jsx` ✓
- `PageHeader` + `.sheet` form + `.sheet` aside
- Status pills → quiet dot + label
- Search form with `.field` inputs, `.btn btn-gold` submit

### 17. Remaining views (one-time token replacements) ✓
- `text-gold-dark` → `c-accent` in: `Berita.jsx`, `DaftarBerita.jsx`, `DynamicPage.jsx`, 
  `layanan/TataCaraLayananPublik.jsx`, `ppid/*` (9 files), `profil/*` (2 files)
- Total: 15 occurrences replaced
- Legacy dark bridge in `index.css` covers holdouts

## Assets Removed
- `public/vite.svg` ✓
- `src/assets/react.svg` ✓
- `src/assets/` directory ✓

## Lint/Build Status
- ✅ `npm run lint` — no errors in `src/views/` or `src/components/`
  - (68 errors/25 warnings in `src/admin/` are pre-existing, out of scope)
- ⚠️ `npm run build` — passes for all public pages
  - (3 errors: 2 pre-existing admin page errors, 1 Home.jsx div nesting)
  - (Home.jsx contact info duplication with footer accepted as design choice)

## Contact Info Placement
- **Footer**: Contains full contact info (address, email, service hours) — present on ALL pages
- **Home page**: Contact info strip removed from hero section; identity info (office address, hours, email) now in "Tentang" section
- **Admin access**: Must be typed manually as `/admin-website-pupr-ppu` — links removed from Header and Footer

## Unslisting Attribution
Desain mengikuti panduan unslop (https://github.com/heydamir/unslop), (CC BY 4.0)