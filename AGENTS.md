# AGENTS.md

## Overview & Architecture
- Single-page Next.js app (Next.js 16.5 App Router, React 19.3, Tailwind CSS 3, Lucide React).
- Local-first data: state, submissions, and dynamic pages are persisted in `localStorage`. When `NEXT_PUBLIC_SUPABASE_URL` is set, the API routes under `src/app/api` sync the same data to Supabase via `src/lib/services/*`.
- The interactive tree is mounted on the client through `src/components/AppShell.jsx` so prerendering stays deterministic with `localStorage`-initialized state.
- Routing structure (`src/app`):
  - Public routes: `/`, `/berita`, `/berita/[id]`, `/profil/[slug]`, `/ppid/[slug]`, `/kegiatan/[slug]`, `/buku-tamu`, `/layanan-publik/*`.
  - Admin routes: `/admin-website-pupr-ppu/*` (login at `/admin-website-pupr-ppu`).
  - Redirect pages exist for `/ppid`, `/ppid/pengajuan`, `/ppid/permohonan`, `/ppid/pengaduan`, and `/layanan-publik/form`.

## Developer Commands
- Dev Server: `npm run dev` (http://localhost:3000)
- Production Build: `npm run build`
- Start Production: `npm run start`
- Lint: `npm run lint`

## Codebase Conventions & Storage Keys
- **Important:** page components live in `src/views`, not `src/pages`. A `src/pages` directory would be interpreted as the Next.js Pages Router.
- **Path alias:** `@/*` maps to `./src/*` via `jsconfig.json`.
- **Routing:** use `next/link` (`href`) and `next/navigation` (`useRouter`, `usePathname`, `useParams`). Never import `react-router-dom`.
- **Dynamic Content:** initialized via `<ContentInitializer />` in `src/components/Providers.jsx`.
- **Primary `localStorage` keys:**
  - `kontenPages`: Stores page contents for dynamic categories (e.g., `kegiatan`).
  - `newsData`: Stores array of news items for `/berita`, `/berita/[id]`, the home feed, and admin management.
  - `adminUser`: Holds auth session state managed by `AuthContext`.
  - Submission keys: category-specific keys used by public forms (e.g., `FormBinaMarga`, `FormPSDA`) and tracked via `TrackingLayananPublik` and `TrackingPengaduan`.
- **Design tokens:** brand navy/gold and the Plus Jakarta Sans font are configured in `tailwind.config.js`; legacy `dpupr-*` aliases remain for older screens.

## Gotchas & Verification
- **Linting:** ESLint 9 flat config in `eslint.config.mjs`. `react-hooks/set-state-in-effect` is disabled because the localStorage architecture intentionally gates rendering and syncs state in effects.
- **No Test Framework:** currently no automated test runner (`vitest`/`jest`). Verify changes with `npm run lint` and `npm run build`.
- **Fonts:** Plus Jakarta Sans is loaded through `next/font/google` in `src/app/layout.jsx`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
