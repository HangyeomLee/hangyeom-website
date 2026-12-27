# hangyeom-website — Portfolio

Recruiter-optimized portfolio built with Next.js 16 (App Router). Server-rendered
pages, real routes, and a Supabase-backed blog with an authenticated admin area.

## Routes

- `/` — home (timeline, case studies, featured + recent posts, experience, builds, contact), English/Korean
- `/projects/[slug]` — project case studies 
- `/blog`, `/blog/[slug]` — blog, from Supabase, cached 60s
- `/blog/books` — bookshelf (`lib/books.ts`)
- `/resume` — print-optimized HTML resume ("Download PDF" = browser print)
- `/admin` — password-protected post editor (create/edit/delete, categories, image upload)

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Environment variables (`.env.local` locally, same names on Vercel)

- `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` — blog database/storage
- `ADMIN_PASSWORD` — /admin login password
- `AUTH_SECRET` — HMAC key for the admin session cookie (32+ random bytes)
- `NEXT_PUBLIC_SITE_URL` — canonical site URL (used by metadata + sitemap)
- `CRON_SECRET` — required for `/api/cron/keepalive` (Vercel Cron sends it as a Bearer token; without it every call returns 401 and the Supabase keepalive never runs)

## Files you will edit most often

- `lib/content.ts`, `lib/content.ko.ts` — profile, metrics, experience, case studies, resume
- `lib/i18n.ts` — interface text
- `app/(site)/globals.css` — design tokens

## Build

```bash
npm run build
npm run start
```
