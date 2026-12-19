# EMS

Employee Management System monorepo containing a Spring Boot backend and a
React/Vite frontend.

## Project layout

- `backend/` — Spring Boot API
- `frontend/` — React web client
- `db/migrations/` — place versioned database migrations here if/when added

MySQL itself and its local data are not stored in Git. Share database schema
changes as migration scripts; do not commit credentials or database dumps.

## Prerequisites

- Java 17+
- Node.js and npm
- MySQL

## Run locally

### Backend

Copy `backend/.env.example` to `backend/.env` and set your MySQL credentials.
Then run:

```sh
cd backend
set -a
. ./.env
set +a
./mvnw spring-boot:run
```

### Frontend

In another terminal:

```sh
cd frontend
cp .env.example .env
npm ci
npm run dev
```

The frontend API host is configured with `VITE_API_BASE_URL` in
`frontend/.env`; it defaults to `http://localhost:8080`.
