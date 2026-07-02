# HealthWize Java Backend

Spring Boot backend for HealthWize. Open this `healthwize-backend-java` folder in IntelliJ IDEA Community or Ultimate.

## What it includes

- Local email registration and login with BCrypt password hashing
- Supabase Auth mode for signup/login and bearer token verification
- JWT-protected API routes
- Delete current user endpoint
- Health profile storage
- Custom health tab CRUD
- Research search endpoint that queries public scholarly sources:
  - PubMed
  - OpenAlex
  - Semantic Scholar
  - Europe PMC
- Trusted-web placeholders for sources that should later be powered by a search API with domain allowlists
- H2 local database by default
- Supabase/Postgres-ready JDBC configuration
- Postgres-ready Docker Compose setup

## Run locally with no database install

```bash
cd healthwize-backend-java
mvn spring-boot:run
```

Then check:

```bash
curl http://127.0.0.1:8080/api/health
```

The Expo app uses this by default:

```text
http://127.0.0.1:8080/api
```

The frontend can also be configured with:

```text
EXPO_PUBLIC_API_URL=http://127.0.0.1:8080/api
EXPO_PUBLIC_ALLOW_LOCAL_PREVIEW_AUTH=false
```

Use your computer's LAN IP instead of `127.0.0.1` when testing from a physical phone.

## Run with Postgres

```bash
cd healthwize-backend-java
docker compose up -d
```

Then run Spring Boot with:

```bash
DATABASE_URL=jdbc:postgresql://localhost:5432/healthwize \
DATABASE_USER=healthwize \
DATABASE_PASSWORD=healthwize_dev_password \
DATABASE_DRIVER=org.postgresql.Driver \
JWT_SECRET=replace-with-at-least-32-characters-for-production \
mvn spring-boot:run
```

## Run with Supabase Auth and Supabase Postgres

Create a copy of `.env.example`, then set:

```text
SUPABASE_ENABLED=true
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_JWT_SECRET=YOUR_SUPABASE_JWT_SECRET
DATABASE_URL=jdbc:postgresql://db.YOUR_PROJECT_REF.supabase.co:5432/postgres?sslmode=require
DATABASE_USER=postgres
DATABASE_PASSWORD=YOUR_DATABASE_PASSWORD
DATABASE_DRIVER=org.postgresql.Driver
```

`SUPABASE_SERVICE_ROLE_KEY` is optional. If provided, `DELETE /api/users/me` also deletes the Supabase Auth user. Keep it server-side only.

In Supabase mode, the same API endpoints keep working:

- `POST /api/auth/register` creates a Supabase Auth user and stores the local HealthWize user row.
- `POST /api/auth/login` signs in through Supabase Auth and returns the Supabase access token.
- Protected API routes also accept Supabase access tokens created directly by a mobile client.

## API map

```text
GET    /api/health
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
POST   /api/auth/logout
DELETE /api/users/me

GET    /api/profile
PUT    /api/profile

GET    /api/tabs
POST   /api/tabs
PUT    /api/tabs/{id}
DELETE /api/tabs/{id}

POST   /api/research/search
```

## IntelliJ setup

1. Open IntelliJ IDEA Community.
2. Choose `Open`.
3. Select `/Users/howieday/HealthWize/healthwize-backend-java`.
4. Let Maven import dependencies.
5. Configure a JDK 21 SDK if IntelliJ prompts for one.
6. Run `HealthWizeBackendApplication`.

The `http/healthwize.http` file contains runnable IntelliJ HTTP requests for smoke testing.

## Production notes

Before App Store release:

- Replace `JWT_SECRET` with a long random secret if local JWT mode remains enabled.
- Prefer Supabase Auth for production mobile auth and keep service role keys server-side only.
- Use Supabase Postgres, managed Postgres, or another backed-up Postgres server.
- Add HTTPS in front of the backend.
- Add rate limiting for auth and research endpoints.
- Add a real trusted-web search provider and strict medical-source allowlists.
- Add logging/monitoring.
- Publish final privacy policy and terms.
