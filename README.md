# DR1 Express REST API (MVP)

A minimal Express REST API that follows MVC and DRY principles with Postgres, and supports any number of front-ends via CORS configuration.

## Prerequisites

- Node.js 18+
- Postgres

## Setup

```bash
npm install
cp .env.example .env
```

Update `.env` with your Postgres connection string.

## Database

```sql
CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

## Run

```bash
npm run dev
```

## API

- `GET /health`
- `GET /api/v1/items`
- `GET /api/v1/items/:id`
- `POST /api/v1/items`

Example create request:

```bash
curl -X POST http://localhost:3000/api/v1/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Sample"}'
```

## CORS (multiple front-ends)

Set `FRONTEND_ORIGINS` as a comma-separated list, or leave it as `*` to allow any origin.

```
FRONTEND_ORIGINS=http://localhost:5173,http://localhost:3001
```
