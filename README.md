# HopDragonfly

An AI Operating System that gives every small business an AI team.

**MVP 1: AI Business Assessment** — visitors sign up, answer eight questions about their business, and get a personalized report: AI opportunities, a 30-day roadmap, and suggested AI agents.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Supabase (Auth + Postgres)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Create a Supabase project** at [supabase.com](https://supabase.com), then run the contents of `supabase/schema.sql` in the SQL Editor (Dashboard → SQL Editor → New query). This creates the `assessments` table with Row Level Security.

3. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Dashboard → Project Settings → API.

4. **Configure auth redirects** in Supabase (Dashboard → Authentication → URL Configuration): set the Site URL to `http://localhost:3000` (or your production URL) so confirmation emails link back correctly.

5. **Run it**

   ```bash
   npm run dev
   ```

## How it's organized

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Landing page with the CTA |
| `app/login/` | Sign in / sign up (server actions) |
| `app/auth/` | Auth actions + email-confirmation callback |
| `app/assessment/` | The 8-question assessment form + submit action |
| `app/dashboard/` | List of assessments and per-assessment report |
| `lib/supabase/` | Browser, server, and middleware Supabase clients |
| `lib/ai/placeholder.ts` | Placeholder AI engine (see below) |
| `lib/types.ts` | Shared types for assessments and recommendations |
| `supabase/schema.sql` | Database schema + RLS policies |
| `middleware.ts` | Session refresh + protects `/assessment` and `/dashboard` |

## Swapping in real AI later

`lib/ai/placeholder.ts` is the single seam. `generateRecommendations()` takes the form answers and returns a `Recommendations` object (summary, opportunities, roadmap, agents). Replace its body with an OpenAI call that returns the same shape — the form action, database, and dashboard need no changes.
