# NexusHR AI

NexusHR AI is a workforce intelligence command center that translates people signals into explainable, actionable recommendations.

## Stack

Next.js 15, TypeScript, Framer Motion, Recharts, Zustand, Zod, Prisma and MySQL. The application is structured as a frontend plus API routes with a live MySQL persistence layer.

## Quick start

1. Copy `.env.example` to `.env` and add a **dedicated MySQL connection**.
2. Run `npm install`.
3. Run `npm run db:init` to create the database schema.
4. Run `npm run dev` and open `http://localhost:3000`.

## Included experiences

- CEO command center with narrated company health, workforce trends, risk radar, hiring pipeline, recommendations, and decision ledger.
- Explainable AI chat, command palette, live demo mode, theme control, and responsive layout.
- API endpoints at `/api/dashboard`, `/api/events`, `/api/employees`, and `/api/insights`, with MySQL-backed employee persistence and audit events.

## Architecture

`app/` contains the Next.js UI and route handlers. `lib/db.ts` owns the MySQL pool, schema provisioning and starter data. Add authentication under `app/api/auth/`, and feature components under `components/` as the platform expands.

## Deployment

Deploy the Next.js app to Vercel, add PostgreSQL (Supabase/Neon/RDS), set environment variables in the host, and run Prisma migrations in CI. A production rollout should also add authentication, RBAC, rate limiting, encrypted audit trails, and a real AI-provider integration.
