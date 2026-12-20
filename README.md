<p align="center"><img src="public/logo-192.png" width="96" alt="logo"></p>

# Baleegh Al-Soriehy — Portfolio

**Live:** https://baleegh-amber.vercel.app

A bilingual (English / العربية) animated portfolio with a hidden owner dashboard for managing projects and reading contact messages.

**Stack:** Next.js 16 (App Router, Cache Components, Server Actions) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Prisma 7 · PostgreSQL (Neon) · Zod · jose

## Features

- Animated hero with an interactive particle constellation, rotating roles, live-typing code card and magnetic buttons
- Scroll progress bar, pointer glow, spotlight cards, 3D tilt project cards, animated counters and a scroll-drawn timeline
- English / Arabic with full RTL support (choice remembered per visitor)
- Projects loaded from the database, filterable by category, with a detail modal
- Contact form stored in the database (Zod validation, honeypot and rate limiting)
- SEO: metadata, Open Graph image, JSON-LD `Person`, sitemap, robots, web manifest
- Hidden dashboard at `/studio` (password + signed HTTP-only cookie). Visitors without a session get a normal 404, it is not linked anywhere and is `noindex`.
  - Add / edit / delete projects, upload a screenshot (compressed to WebP in the browser), publish / hide, feature, reorder
  - Inbox for contact messages
  - Every change refreshes the public page instantly (`updateTag("projects")`)

## Run locally

```bash
cp .env.example .env    # fill DATABASE_URL, ADMIN_PASSWORD, AUTH_SECRET
npm install
npx prisma migrate deploy
npm run db:seed         # adds the two CV projects
npm run dev
```

Open http://localhost:3000 and the dashboard at http://localhost:3000/studio/login.

## Deploy (Vercel + Neon)

1. Create a Neon project and copy the **pooled** connection string.
2. Import this repo in Vercel and set `DATABASE_URL`, `ADMIN_PASSWORD`, `AUTH_SECRET` (and optionally `NEXT_PUBLIC_SITE_URL`).
3. Run `npx prisma migrate deploy` and `npm run db:seed` once against the Neon database.
