# research-health-issue

Edge Function that searches selected scholarly and trusted-web source indexes, ranks citations, optionally summarizes with OpenAI, and persists the run to Supabase tables.

## Required Supabase Secrets

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Optional Secrets

- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `TRUSTED_WEB_SEARCH_ENDPOINT`
- `TRUSTED_WEB_SEARCH_API_KEY`

Trusted web search is intentionally generic because providers vary. The endpoint should accept a JSON body with `query`, `sourceKeys`, `allowedDomains`, and `maxResults`, then return `{ results: [{ title, url, source, publishedAt, snippet }] }`.

## Deploy

```sh
supabase functions deploy research-health-issue
```
