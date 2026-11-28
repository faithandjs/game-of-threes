# Game of Threes

A game of luck: flip three cards, win when all three shapes match. You start with
5 shapes and unlock a new one every 5 wins, which makes matching harder. Wins go
on a leaderboard when you're signed in.

Live: https://game-of-threes.vercel.app

Built with Next.js (pages router), Mantine, Tailwind, GSAP, TanStack Query and Supabase.

## Run locally

Requires Node 22 or newer and yarn.

```bash
cp .env.example .env.local   # then fill in your Supabase URL and anon key
yarn
yarn dev
```

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor**: run [`supabase/schema.sql`](supabase/schema.sql) to create the
   `leaderboard` table and its access rules.
3. **Project Settings → API**: copy the Project URL and the `anon` public key into
   `.env.local` (and into Vercel, see below).
4. **Authentication → URL Configuration**:
   - Site URL: `https://game-of-threes.vercel.app`
   - Redirect URLs: add `https://game-of-threes.vercel.app/**` and `http://localhost:3000/**`
5. **Authentication → Providers → Google** (optional): enable it and paste a Google
   OAuth client ID and secret. In Google Cloud Console, add
   `https://<your-project-ref>.supabase.co/auth/v1/callback` as an authorised redirect URI.

## Deploy (Vercel)

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under
**Project Settings → Environment Variables**, then redeploy. Pushes to `main`
deploy to production.
