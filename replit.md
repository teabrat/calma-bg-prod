# Workspace

## Overview

pnpm workspace monorepo using TypeScript. CALMA BG is a yoga and pilates wellness studio web application.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui + Framer Motion
- **Auth**: Session-based (express-session + bcryptjs)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Application: CALMA BG

**CALMA BG** is a premium yoga and pilates wellness studio app with:
- Dark cosmic aesthetic with glassmorphism UI
- Animated starfield background + framer-motion transitions
- Multicolor lotus logo (teal + orange + green gradients)

### Pages
- `/` — Landing page (public) — hero, features, classes overview
- `/classes` — Browse all classes with filter by type (yoga/pilates/private)
- `/login` — Member login
- `/register` — Member onboarding (multi-step registration)
- `/dashboard` — Member dashboard (protected) — upcoming classes, bookings, stats
- `/profile` — Member profile management (protected)

### Database Schema
- `members` — Users with membership types (basic/premium/vip)
- `classes` — Yoga/pilates/private classes with scheduling
- `bookings` — Class bookings with status tracking

### API Routes
- `POST /api/auth/register` — Register new member
- `POST /api/auth/login` — Login
- `POST /api/auth/logout` — Logout
- `GET /api/auth/me` — Current user
- `GET /api/classes` — List classes (filter by type)
- `GET /api/classes/:id` — Single class
- `POST /api/classes` — Create class
- `GET /api/bookings` — Member's bookings
- `POST /api/bookings` — Book a class
- `DELETE /api/bookings/:id` — Cancel booking
- `GET /api/members/profile` — Member profile
- `PATCH /api/members/profile` — Update profile
- `GET /api/stats/studio` — Studio statistics
- `GET /api/stats/upcoming` — Upcoming classes this week

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
