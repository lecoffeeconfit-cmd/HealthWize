# Supabase Backend Setup

This repo includes a Supabase backend scaffold for HealthWize.

## What It Includes

- Auth-backed `profiles`.
- Structured `bio_profiles`.
- User-created `health_tabs`.
- `research_runs` with source counts.
- `citations` for scholarly and trusted-web sources.
- `recommendations` generated from research results.
- `saved_items` for the user's diet/health stack.
- Row Level Security so users can access only their own data.
- `research-health-issue` Edge Function.

## Setup

1. Install the Supabase CLI.
2. Link a project:

```sh
supabase link --project-ref YOUR_PROJECT_REF
```

3. Push migrations:

```sh
supabase db push
```

4. Set secrets:

```sh
supabase secrets set SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
supabase secrets set SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_KEY"
supabase secrets set OPENAI_API_KEY="YOUR_OPENAI_KEY"
```

5. Deploy function:

```sh
supabase functions deploy research-health-issue
```

## Production Notes

- Keep `SUPABASE_SERVICE_ROLE_KEY` server-side only.
- The app should call the Edge Function with a logged-in Supabase user JWT.
- Add a trusted web search provider before relying on website coverage.
- Add monitoring, rate limits, abuse protection, and clinician-reviewed safety policies before public launch.
