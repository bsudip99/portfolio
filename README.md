# Sudip Bhandari — portfolio

Next.js 16 (App Router) + TypeScript + Tailwind 4. All content lives in `lib/data.ts`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Before deploying

Set your production origin so canonical URLs, the sitemap, robots.txt, OG tags and JSON-LD point at it:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when this isn't set.

## Layout

- `lib/data.ts` — profile, experience, projects, skills, education (from the CV)
- `lib/route.ts`, `lib/telemetry.ts` — Kathmandu–Pokhara route geometry and the simulated trip clock shared by the 3D scene and the event feed
- `components/canvas` — R3F route scene (loaded on first interaction, only on capable devices) and its SVG fallback
- `components/sections` — page sections
- `components/ui` — command palette (⌘K / Ctrl K), magnetic buttons, cursor, reveal headings
- `public/sudip-bhandari-resume.pdf` — the downloadable résumé; replace it to update
