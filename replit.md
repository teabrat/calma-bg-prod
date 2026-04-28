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
- `/` — Landing page (public)
- `/classes` — Browse all classes
- `/login`, `/register` — Auth pages
- `/dashboard` — Member dashboard (protected)
- `/profile` — Member profile (protected)
- `/video/:sessionId` — Protected video player with access check + lock screen
- `/admin/dashboard` — Admin sessions management (admin-only)

### Database Schema
- `members` — Users (basic/premium/vip), `is_admin` flag
- `classes` — Yoga/pilates/private sessions, includes `video_url` + `spots_filled`
- `bookings` — Reservations with status (confirmed/cancelled/attended)
- `user_access` — Paid content grants (member ↔ class), payment_status, transaction_id, expires_at

### API Routes
- Auth: `POST /api/auth/register`, `/login`, `/logout`, `GET /api/auth/me`
- Classes: `GET /api/classes`, `GET /api/classes/:id`
- Access: `GET /api/classes/:id/access` — returns `{hasAccess, videoUrl?, reason?, priceInCents}`
- Bookings: `GET /api/bookings`, `POST /api/bookings` (increments `spots_filled`, creates `user_access`), `DELETE /api/bookings/:id` (decrements + revokes access)
- Members: `GET /api/members/profile`, `PATCH /api/members/profile`
- Stats: `GET /api/stats/studio`, `GET /api/stats/upcoming`
- Admin: `POST /api/admin/classes` — create new session (requires `is_admin`)

### Production Migration
- `supabase/schema.sql` — full PostgreSQL export for Supabase (enums, tables, FKs, indexes, optional triggers + RLS)

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
