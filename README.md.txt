# Task Manager DevOps Platform

3-tier application (Frontend, Backend, Database) with Jenkins CI/CD, Docker, GitHub Container Registry, and Blue/Green deployment.

## Structure

- `frontend/` — React application
- `backend/` — Node.js + Express API
- `db/` — PostgreSQL initialization scripts
- `nginx/` — Nginx configuration for Blue/Green
- `deploy/` — Docker Compose files and deployment scripts
- `tests/` — API and UI tests
- `jenkins/` — Jenkinsfiles for CI/CD pipelines
- `docs/` — Project documentation

## Branches

- `main` — staging/production-ready
- `development` — active development