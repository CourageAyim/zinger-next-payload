# Zinger Systems Monorepo

This repository is now organized as a small monorepo with clear boundaries:

- Frontend: the public Next.js website in [frontend](frontend)
- Backend: the Payload CMS admin and API in [backend](backend)
- Database: MongoDB-related config, seed assets, and local setup in [database](database)
- Docs: architecture notes and migration history in [docs](docs)

## Structure

```text
project-root/
├── frontend/        # Next.js frontend application
├── backend/         # Payload CMS backend
├── database/        # Database config, seeds, and docs
├── docs/            # Project documentation
└── README.md
```

## Run locally

### Frontend

```bash
cd frontend
npm run dev
```

### Backend

```bash
cd backend
npm run dev
```

### Database

```bash
cd database
docker compose up -d
```

## Notes

The old payload scaffold has been moved to [docs/archive/legacy-payload](docs/archive/legacy-payload) so the active backend lives in [backend](backend).
