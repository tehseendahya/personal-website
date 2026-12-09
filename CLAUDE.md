# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start dev server (Next.js)
- `npm run build` — production build
- `npm run lint` — ESLint
- No test framework is configured

## Architecture

Next.js 15 App Router personal site for Tehseen Dahya, deployed to Vercel at tehseendahya.com. TypeScript and Tailwind CSS v4, with no component library.

**Content:** typed TS files in `src/content/`:
- `site.ts`: person, links, nav, off-the-clock, places (with lon/lat and stories, drawn on /about)
- `map.ts`: nodes, edges and `columns` (layout order) for the "How it all connects" map, which is at the bottom of /about. An edge must be a real relationship; questions don't need links
- `work.ts`: experience (with start/end months), the project archive with honest `kind`s, and `lessons` (things that broke)
- `writing.ts`: every published post, with theme and `featured`

Case studies are hand-written pages, deliberately not one template.

**Pages:**
- `/`: hero with a photo, a one-line proof of work and three buttons (watch the demos, see all projects, more about me), then selected work (clinic agents, Palantir, then "Worth watching": video cards from `components/work/DemoCards.tsx`, two builds then the two winning pitches, `homeTitles`), writing picks, off the clock. Keep the homepage free of anything that has to be learned before it can be used
- `/projects` (renamed from `/work`, which redirects): built for people who want to see shipped work. "Built and shipped" first: video demo cards for the `featured: true` archive entries, then the clinic and Palantir case-study cards. Every link labelled Demo/Video/Pitch/Walkthrough gets a clickable thumbnail (`videoOf`/`VideoThumb`; YouTube thumbnails come from the video id, Loom ones are listed in `loomThumbs`, and `youtubeFrame` swaps out a blank default frame). Every video on youtube.com/@tehseen__ should be linked to its project. Each card also has demo/live/code buttons (`components/work/ProjectLinks.tsx` orders links: demo, live, case study, code, then the rest). Then "Pitches that won" (archive entries with `spotlight.outcome`: BenchSci and Photonix, labelled as pitches, placed after the builds on purpose), then smaller builds and the other pitches and competitions (kept apart from real builds, with video rows sorted first), a timeline that starts collapsed (`components/work/WorkTimeline.tsx`), and the lessons table. There's deliberately no work-experience list: jobs show up on /about and the homepage map
- case studies: `/projects/clinic-agents`, `/projects/palantir`, `/projects/rabbithole`
- `/writing`: filterable, with a by-month strip (`components/writing/WritingIndex.tsx`)
- `/about`: prose with "On this page" jump links (sticky sidebar on desktop; add new prose sections to `sections`), a world map of places, then the interactive connections map (`components/map/HeadMap.tsx`). Land is drawn at build time with d3-geo and world-atlas (`components/about/PlacesMap.tsx`); only the pins ship JS
- Redirects in `next.config.ts`: `/work/*` → `/projects/*`, and the pre-redesign `/projects/<slug>` detail pages go to their row on /projects. Don't add a `/projects/:slug*` catch-all: it would swallow the real case-study routes.

**Design system** (`src/app/globals.css`):
- Engineering-notebook look: `.paper` grid, `.sheet` reading surface, `.prose-notebook` for long-form serif text, `.lettering` condensed headings, `.pen` handwritten notes (Kalam), `.print` taped photos.
- Fonts: Archivo (wdth axis), Source Serif 4, Kalam, all via next/font.
- Gotcha: Tailwind `@theme inline` tokens are NOT runtime CSS vars, so plain CSS must reference the next/font vars (`--font-archivo`, `--font-source-serif`, `--font-kalam`) directly.

**Interactive pieces:** `src/components/work/MessageTrace.tsx` (clinic system walkthrough) and `ContextPath.tsx` (Rabbithole context rule). Both are drawn from the real code; keep them that way.

**Accuracy rule:** every claim must be sourced. See `docs/redesign-audit.md` before changing project copy.

**Local dev gotcha:** the repo lives in iCloud-synced ~/Desktop. If `next dev` hangs silently, run `rm -rf node_modules .next && npm ci`.
