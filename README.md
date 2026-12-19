# KARMA — public website

The public flagship for KARMA Groups, built from `docs/karma-prd-v3.1.md`.

A marketing site with two inquiry pathways and spreadsheet-based lead capture.
No admin dashboard, no login, no CMS UI — those are explicitly out of scope for
v1 (PRD §3.3).

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) |
| Language | TypeScript, strict |
| Styling | Tailwind CSS v4, tokens in `src/app/globals.css` |
| Motion | GSAP + ScrollTrigger, Lenis for smooth scroll |
| Validation | Zod v4, server-side authoritative |
| Icons | `nucleo-glass` (large) + a generated Solar subset (small) |
| Type | Satoshi (Fontshare), self-hosted via `next/font/local`, weights 300/400/500 only |

Every route is statically prerendered. The only server work is the inquiry
action.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run lint         # eslint
npm run icons        # regenerate the Solar icon subset
```

To exercise the inquiry form locally, point it at the file fallback:

```bash
INQUIRY_FILE="$PWD/.data/inquiries.jsonl" npm run dev
node scripts/export-inquiries.mjs .data/inquiries.jsonl > leads.csv
```

Copy `.env.example` to `.env.local` and fill in a destination before deploying.

## Layout

```
src/
  app/              routes, the server action, sitemap and robots
  components/
    brand/          the KARMA logomark
    chrome/         header, menu, footer, smooth scroll
    fx/             loader, interactive grid, pixel transition, text reveals
    forms/          the two inquiry forms
    sections/       the homepage beats and shared page furniture
    ui/             buttons, icons, small primitives
  content/          all editable copy and registers — see docs/content-guide.md
  lib/              GSAP setup, helpers, and the inquiry pipeline
public/images/
  brand/            logomark SVGs
  services/         homepage service card images (4:3)
  projects/         homepage project carousel images (4:3), one per product slug
  partners/         partner logos, single-colour SVG
  team/             team portraits, named after the person
public/videos/      process section footage
docs/               the PRD, handover, content guide, QA, reference analysis
scripts/            icon subset generator, CSV exporter
```

## Content is data, and governance is encoded in it

Nothing publishes itself. Products carry a `published` flag, cases carry a
`published` flag, people carry `consent`, advisors carry `consent`. The site
renders the honest state when those are false — it says what is held and why
rather than inventing a client logo or a launched product.

Editing copy means editing `src/content/*.ts`. See `docs/content-guide.md`.

## Before this goes public

See `docs/handover.md` for the full list. The short version: confirm the
inquiry destination, the retention period, the contact addresses and the
domain, and collect the consents listed in `docs/content-guide.md`.
