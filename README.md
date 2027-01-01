# IdeaBridge

[![CI](https://github.com/AK-29-Shay/IdeaBridge/actions/workflows/ci.yml/badge.svg)](https://github.com/AK-29-Shay/IdeaBridge/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)

IdeaBridge is a full-stack **Next.js 16 (App Router) + Supabase** platform for student project sharing, mentor discovery, structured idea discussion, mentorship requests/bookings, analytics, and notifications.

## Problem Statement

University students often struggle to validate early project ideas, gather structured feedback, and connect with relevant mentors. IdeaBridge unifies discovery, threaded feedback, role-based dashboards (Student, Mentor, Admin), and analytics in one modern TypeScript web app.

## Key Features

- **Unified Next.js App Router (`app/`)** with server route handlers (`/api/*`) and 55 prerendered routes.
- **Role-Aware Dashboards:** Dedicated Student, Mentor, Admin moderation, and Analytics workspaces.
- **Supabase Backend:** Auth, profiles, ideas, comments, requests, bookings, notifications, uploads, and mentor applications.
- **Public Discovery:** Home, explore (`/ideas/explore`), search (`/search`), trending (`/trending`), and mentor directory (`/mentors`).
- **E2E Verification:** 16 Playwright tests across 5 spec files plus API smoke scripts and GitHub Actions CI.

## Architecture

```mermaid
flowchart LR
    U[Student / Mentor / Admin] --> WEB[Next.js 16 App Router + React 19]
    WEB --> API[Route Handlers /api/*]
    API --> SVC[backend/ Services & Validators]
    SVC --> SB[(Supabase Auth + Postgres + Storage)]
```

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Radix UI, Framer Motion, Recharts, React Hook Form + Zod
- **Backend / Data:** Next.js Route Handlers, Supabase (`@supabase/ssr`, `@supabase/supabase-js`), SQL migrations (`supabase/`)
- **Testing & CI:** ESLint, Playwright (16 tests), GitHub Actions CI

## Project Structure

```text
├── app/            # Pages and API route handlers
├── backend/        # Server-side controllers, services, middleware & schemas
├── components/     # Reusable UI and feature components
├── context/        # Client auth provider
├── docs/           # Deployment and structure documentation
├── lib/            # Shared utilities, validators, and Supabase helpers
├── scripts/        # Smoke test and helper scripts
├── supabase/       # SQL migrations
├── tests/          # Playwright E2E test suites (5 files, 16 tests)
└── types/          # Shared TypeScript domain models
```

## Environment Variables

Copy `.env.local.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_ADMIN_EMAIL_ALLOWLIST` *(optional comma-separated allowlist for admin routes)*

## Local Setup

```bash
git clone https://github.com/AK-29-Shay/IdeaBridge.git
cd IdeaBridge
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks & Testing

```bash
# ESLint
npm run lint

# Production build (TypeScript + Next.js)
npm run build

# List Playwright E2E tests (16 tests across 5 files)
npx playwright test --list

# Run Playwright E2E tests (requires Chromium: npx playwright install chromium)
npm run test:e2e
```

## Live Demo

- **Web App:** [https://ideabridge-iota.vercel.app](https://ideabridge-iota.vercel.app)

## Screenshots

Save UI captures inside `docs/screenshots/` and embed them here (e.g., `home.png`, `explore.png`, `mentor-dashboard.png`).

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Vercel + Supabase deployment steps and [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) for repository layout details.

## License

All rights reserved by the IdeaBridge project contributors unless a separate license is added.
