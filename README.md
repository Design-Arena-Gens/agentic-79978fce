# Premium PG Locator — Assam Downtown University

Enterprise-grade accommodation discovery platform for Assam Downtown University. Built with Next.js 14 App Router, Tailwind, shadcn/ui, Supabase, and realtime experiences for clients, owners, and administrators.

## ✨ Features

- **Client Portal**: Glassmorphic hero, real-time stats, dynamic filters, Bento grid, interactive Leaflet map, and lightbox PG detail dialogs.
- **Owner Dashboard**: Revenue analytics, occupancy gauge, drag-and-drop image uploads with client-side compression, multi-step PG setup, realtime room management, and inquiry handling.
- **Admin Control Tower**: Approval queue with image previews, command palette (⌘K) actions, TanStack Table user management, KPI analytics, and system health indicators.
- **Supabase Integration**: Auth (with role-based redirects), Postgres schema matching spec, Storage uploads, and realtime subscriptions for room availability.
- **Design System**: Framer Motion animations, glassmorphic cards, gradient accents (#6366F1 → #EC4899), Inter typography, dark/light theme switcher, and shadcn/ui primitives.

## 🗂️ Structure

- `app/` – App Router routes (`/`, `/owner`, `/admin`, `/login`, error/loading states).
- `components/` – UI primitives (shadcn) and page-level compositions.
- `lib/` – Supabase helpers, Zustand store, realtime hooks, utilities.
- `types/` – Generated TS types aligned with Supabase schema.
- `public/` – Static assets (when added).

## 🔧 Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` → `.env` and populate with your Supabase credentials:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

4. Lint & typecheck:
   ```bash
   npm run lint
   npm run typecheck
   ```

5. Production build:
   ```bash
   npm run build
   npm run start
   ```

## 🧪 Supabase Schema Reference

The implementation expects the schema defined in the prompt (profiles, pgs, pg_pricing, rooms, facilities, pg_facilities, pg_images, bookings, inquiries) with RLS enabled per role. Types are declared in `lib/supabase/types.ts`.

## 🚀 Deployment (Vercel)

1. Ensure the project builds locally (`npm run build`).
2. Provide the required environment variables in Vercel.
3. Deploy:
   ```bash
   vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-79978fce
   ```
4. Verify:
   ```bash
   curl https://agentic-79978fce.vercel.app
   ```

## 📦 Key Dependencies

- Next.js 14 · React 18 · TypeScript
- Tailwind CSS · shadcn/ui · Framer Motion
- Supabase (auth-helpers, storage, realtime)
- React Leaflet · Zustand · Recharts · TanStack Table
- browser-image-compression · cmdk · sonner · zod

---

Crafted for high fidelity PG discovery and management with realtime Supabase integration and glassmorphic UI aesthetics.
