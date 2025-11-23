# LumaFix

Smart Campus IT Helpdesk — AI-powered issue reporting and support for universities.

This repository contains:
- backend/ — Node.js (Express) API with MongoDB, Socket.io, email, uploads, cron jobs, and tests
- frontend/ — Vite + React SPA (TailwindCSS, react-query, socket.io-client, PWA)
- docker-compose.yml — Local development stack (MongoDB, Redis, backend, frontend)

## Quickstart (no Docker)

1) Copy envs (edit as needed):

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

- In `backend/.env`, set `MONGO_URI` (local or Atlas), `CORS_ORIGIN` (e.g. http://localhost:5173).
- Optionally set `ADMIN_EMAIL` and `ADMIN_PASS` to create a custom admin during seeding.

2) Install deps and run dev servers in two terminals:

```bash
cd backend && npm install && npm run dev
# in another terminal
cd frontend && npm install && npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000

3) Seed data (creates admin + sample users/reports):

```bash
cd backend && npm run seed
```

Credentials:
- admin@example.com / AdminPass123

## Manual (without Docker)

Prereqs: Node 18+, npm, MongoDB 6+, Redis (optional).

Backend:
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Frontend:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Environment Variables

Backend `.env`:
- PORT=4000
- MONGO_URI=mongodb://mongodb:27017/lumafix
- JWT_SECRET=change-me
- JWT_EXPIRES_IN=15m
- REFRESH_TOKEN_SECRET=change-me-refresh
- REFRESH_TOKEN_EXPIRES_IN=7d
- CORS_ORIGIN=http://localhost:5173
- EMAIL_DRIVER=local
- SMTP_HOST=localhost
- SMTP_PORT=1025
- SMTP_USER=
- SMTP_PASS=
- FROM_EMAIL="LumaFix <no-reply@lumafix.local>"
- ENABLE_TWILIO=false
- TWILIO_SID=
- TWILIO_AUTH=
- TWILIO_FROM=
- ENABLE_S3=false
- S3_ENDPOINT=
- S3_REGION=
- S3_BUCKET=
- S3_ACCESS_KEY=
- S3_SECRET_KEY=
- OPENAI_API_KEY= # TODO if using AI features
- REMINDER_INTERVAL_MIN=30
- SLA_THRESHOLDS="{\"low\":72,\"medium\":48,\"high\":24}"

Frontend `.env`:
- VITE_API_BASE=http://localhost:4000
- VITE_WS_BASE=ws://localhost:4000
- VITE_APP_NAME=LumaFix
- VITE_ENABLE_PUSH=false

## Scripts

Backend:
- `npm run dev` — start with nodemon
- `npm start` — start production
- `npm test` — run Jest tests
- `npm run seed` — seed database

Frontend:
- `npm run dev` — Vite dev server
- `npm run build` — production build
- `npm test` — Vitest

## Features
- JWT auth with refresh tokens (httpOnly cookies)
- Role-based access: admin, it, reporter
- Email credential delivery (Nodemailer)
- Real-time notifications (Socket.io)
- Image uploads (multer) — local in dev, S3-compatible in prod (presigned route provided)
- PWA with offline submit and push-ready hooks
- Cron jobs for reminders and SLA monitoring
- Optional Twilio SMS/voice (feature-flagged)
- Tests: Jest (backend), Vitest (frontend)

## Deployment
- Provide env vars via secrets
- Force HTTPS at proxy/load balancer layer (notes in backend README)
- GitHub Actions workflow included to install, lint, and test

## Security
- Helmet, CORS, validation, rate limiting on auth endpoints
- Sanitization for inputs
- Passwords hashed with bcrypt

## Seed Data
- One admin: admin@example.com / AdminPass123
- A couple of IT users + reporters
- Sample reports with photos

## Where to configure providers
- Email: backend/.env (SMTP settings)
- Twilio: backend/.env (ENABLE_TWILIO=true + creds)
- OpenAI: backend/.env (OPENAI_API_KEY)
- S3: backend/.env (ENABLE_S3=true + S3 details)

## Repo Structure
- backend/
- frontend/
- uploads/
- .github/workflows/
- docker-compose.yml
- README.md
- LICENSE
