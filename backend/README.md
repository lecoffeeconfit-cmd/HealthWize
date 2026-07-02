# HealthWize Backend

Standalone backend for HealthWize. This can run on EC2, Lightsail, Hetzner, DigitalOcean, Render, Railway, Fly.io, or any Docker host.

## Features

- Fastify API server.
- Postgres schema and migration runner.
- User profiles and structured bio profiles.
- Health tabs, research runs, citations, recommendations, saved items.
- Research endpoint that queries PubMed, OpenAlex, Semantic Scholar, Europe PMC, and optional trusted-web search.
- Optional OpenAI summarization.

## Local Start

```sh
cd backend
cp .env.example .env
npm install
docker compose up -d db
npm run db:migrate
npm run dev
```

API health check:

```sh
curl http://localhost:8080/health
```

## Production

```sh
docker build -t healthwize-backend .
docker run --env-file .env -p 8080:8080 healthwize-backend
```

Run migrations once against your production database:

```sh
npm run db:migrate
```

## Important

- Keep API keys server-side only.
- Add real auth before public launch. The current `x-user-id` header support is for early development.
- Trusted web search needs a provider endpoint. The backend already supports plugging one in.
- Add monitoring, rate limits, queue workers, and clinician-reviewed safety policies before release.
