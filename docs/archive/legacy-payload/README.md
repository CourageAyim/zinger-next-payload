Payload CMS (local scaffold)
=============================

What I added:

- `payload/config.ts` — main config (points at collections).
- `collections/` — `projects`, `media`, `users` collections.
- `docker-compose.yml` — spins up `mongo` + `payload` for local dev.
- `.env.example` — environment variables for local development.
- `package.json` — minimal scripts to run Payload inside `/payload`.

Quick start (from repo root):

```bash
cd payload
cp .env.example .env
docker compose up --build
```

When the admin UI is available, create an initial admin user (via the Users collection) or use CLI/seed scripts.

Notes:
- This scaffold uses MongoDB for local dev. If you require PostgreSQL-backed Payload, we'll need to switch to Payload's SQL adapter and update `payload.config.ts` accordingly.
- After you have real content in `projects`, the Next.js app will pick it up via the `PAYLOAD_URL` environment variable.

Seeding existing local content
-----------------------------

I added a starter seed that imports three sample projects from `payload/seed/projects.json` and posts them to your running Payload instance.

Steps:

1. Start Payload (see Quick start above) and create an admin user in the Admin UI (Users collection).
2. Export the admin credentials as environment variables and run the seed script from `payload`:

```bash
export PAYLOAD_CMS_URL=http://localhost:3001
export PAYLOAD_ADMIN_EMAIL=you@example.com
export PAYLOAD_ADMIN_PASSWORD=yourpassword
cd payload
npm run seed
```

The script logs in and POSTs each project. Images are left `null` — upload them via the admin UI or extend the seed to upload media first.

