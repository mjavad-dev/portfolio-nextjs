# mjrezaei.dev

Personal portfolio for **Mohammad Javad Rezaei** — minimal, typography-first,
editorial-meets-terminal.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, MDX, and a
sparing dose of Framer Motion.

## stack

| layer    | choice                                |
| -------- | ------------------------------------- |
| runtime  | Next.js 15 · App Router · React 19    |
| language | TypeScript (strict)                   |
| styling  | Tailwind CSS 3 + CSS custom props     |
| content  | MDX via `next-mdx-remote`             |
| motion   | Framer Motion (used minimally)        |
| fonts    | JetBrains Mono · Playfair Display     |
| icons    | Lucide                                |
| theme    | `next-themes` (light / dark)          |
| host     | Vercel                                |

## getting started

```bash
# install
npm install         # or pnpm install / yarn

# dev
npm run dev

# build
npm run build && npm start

# type-check
npm run type-check
```

The site runs at `http://localhost:3000`.

## project structure

```
.
├── src/
│   ├── app/
│   │   ├── layout.tsx          root layout, fonts, theme provider
│   │   ├── page.tsx            home — composes all sections
│   │   ├── globals.css         design tokens (light + dark)
│   │   ├── not-found.tsx       404
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── notes/
│   │       ├── page.tsx        notes index
│   │       └── [slug]/page.tsx single note (MDX)
│   ├── components/             one component per concept, small + typed
│   │   ├── StatusBar.tsx       availability dot · live clock · theme toggle
│   │   ├── SiteMeta.tsx        domain · version · build
│   │   ├── Hero.tsx            big serif name · descriptor · tagline
│   │   ├── Tabs.tsx            scrollspy section tabs
│   │   ├── SectionMarker.tsx   // SECTION rule
│   │   ├── Bio.tsx             markdown-lite paragraph rendering
│   │   ├── Terminal.tsx        npx-style block with copy
│   │   ├── Links.tsx           pill links
│   │   ├── Experience.tsx      now / previously timeline
│   │   ├── Skills.tsx          grouped inline list
│   │   ├── Certifications.tsx  education + certs table
│   │   ├── Footer.tsx
│   │   └── ThemeProvider.tsx
│   ├── content/
│   │   └── resume.ts           single source of truth for ALL content
│   └── lib/
│       └── notes.ts            filesystem MDX loader
├── content/
│   └── notes/                  drop .mdx files here to publish
├── mdx-components.tsx          custom MDX typography
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## editing content

**All site content lives in one file**: `src/content/resume.ts`.

Update bio, experience, skills, certs, contact links — everything is typed and
pulled into the components automatically. Years of experience update
themselves based on `person.careerStart`.

## adding a note

Create `content/notes/<slug>.mdx`:

```mdx
---
title: "On Bug Bounty: Notes from the Trenches"
date: "2026-04-22"
summary: "What I've learned chasing reports across HackerOne and Bugcrowd."
tags: ["security", "owasp"]
---

Your post body here. Standard markdown plus full MDX power if you need it.
```

Posts auto-list at `/notes` and are statically pre-rendered.

## design system

- **Palette**: warm cream paper · ink · gold accent (`#b8924a`).
- **Type**: monospace for almost everything, serif italic only for the name.
- **Width**: 720 px max, mobile-first.
- **Borders**: hairline (`#e5dfd1`), no shadows.
- **Motion**: a single page-load fade and a soft pulse on the status dot.
  Everything else is static — the design earns its calm by saying less.

## deploying to vercel

Push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new),
and accept defaults. No env vars required.

Update `site.domain` in `src/content/resume.ts` to your real domain so OG
metadata, sitemap, and JSON-LD point to the right place.

## license

Personal site — code is MIT, content belongs to Mohammad Javad Rezaei.
