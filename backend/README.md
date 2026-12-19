# EMS backend

Spring Boot backend for the EMS application. The MySQL server and its data are
not stored in this repository; configure a local or hosted MySQL instance.

## Run locally

1. Copy `.env.example` to `.env` and set `DB_URL`, `DB_USERNAME`, and
   `DB_PASSWORD` for your MySQL instance. `.env` is intentionally ignored by
   Git.
2. Export the variables and start the application:

   ```sh
   set -a
   . ./.env
   set +a
   ./mvnw spring-boot:run
   ```

   If you start the app from an IDE, set the same three environment variables
   in its run configuration.

## Keeping the frontend and database in Git

For a combined repository, put the frontend in a sibling directory such as
`frontend/` and keep this backend in `backend/`. Commit application source,
frontend source, and database migration/schema scripts. Do not commit `.env`
files, passwords, database dumps, or a running MySQL data directory.
