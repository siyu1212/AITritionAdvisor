# AI Supplement Advisor - Technical Guide

## Overview

An AI-powered supplement recommendation system that generates personalized supplement plans based on user fitness goals, training schedules, and lifestyle factors. The application uses a deterministic rules engine to create science-backed recommendations and connects users to products through affiliate links (MyProtein, iHerb, Amazon).

**Core Value Proposition**: Users complete a 2-minute assessment and receive a customized supplement stack with product recommendations and direct purchase links.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, bundled via Vite

**UI Components**: shadcn/ui component library (Radix UI primitives) with Tailwind CSS for styling

**Design System**: 
- Typography: Inter font family via Google Fonts
- Color scheme: HSL-based with CSS custom properties for theming
- Spacing: Tailwind utility-first approach with consistent rhythm (2, 4, 6, 8, 12, 16, 20, 24 units)
- Responsive: Mobile-first design with breakpoints at 768px (md) and 1024px (lg)

**State Management**: 
- TanStack Query (React Query) for server state and API interactions
- Local component state for UI concerns
- No global state management library (Redux, Zustand) used

**Routing**: Wouter for client-side routing (lightweight alternative to React Router)

**Key User Flow**:
1. Hero section with CTA → Assessment form
2. User fills 8-question form (goal, training frequency, sleep, diet, etc.)
3. POST to `/api/recommend` → Results page with product cards
4. Click affiliate link → Track click event → Redirect to retailer

### Backend Architecture

**Framework**: Express.js (Node.js) running as a monolithic server

**API Endpoints**:
- `POST /api/recommend` - Core recommendation engine endpoint
  - Validates assessment data via Zod schema
  - Runs deterministic rules engine (no LLM/AI model)
  - Stores assessment in database
  - Matches supplements to products from catalog
  - Returns supplement plan with affiliate links
  
- Additional endpoints implied but not fully implemented:
  - `GET /api/catalog/resolve` - Product and affiliate link resolution
  - `POST /api/click` - Click tracking for analytics

**Rules Engine** (`server/rules-engine.ts`):
- Pure TypeScript/JavaScript logic (no external AI service)
- Deterministic recommendation algorithm based on:
  - Fitness goal (muscle gain, fat loss, performance, etc.)
  - Training frequency and experience level
  - Sleep quality and caffeine tolerance
  - Diet preference and budget constraints
- Returns structured supplement recommendations with dosage, timing, benefits, and priority

**Data Validation**: Zod schemas in `shared/schema.ts` for type-safe API contracts

**Architecture Pattern**: Monolithic Express app with service-oriented code organization (storage layer, rules engine, routes)

### Data Storage

**Database**: Supabase (managed PostgreSQL)

**ORM/Query Builder**: Drizzle ORM configured but implementation uses direct Supabase SDK client

**Database Schema** (defined in `supabase-schema.sql`):

Tables:
- `users` - User accounts (id, email, created_at)
- `assessments` - User assessment responses (goal, training days, sleep hours, diet, caffeine tolerance, budget, experience)
- `recommendations` - Generated supplement plans (assessment_id, supplements JSONB, total cost, reasoning)
- `products` - Product catalog (name, category, description, dosage_info, timing_info, price, store, region, in_stock)
- `affiliate_links` - Affiliate URLs (product_id, store, region, affiliate_url, commission_rate)
- `click_events` - Analytics tracking (recommendation_id, product_id, affiliate_link_id, clicked_at)

**Storage Layer** (`server/storage.ts`):
- Interface-based design (`IStorage`) with Supabase implementation
- Supports future swapping to different database backends
- Handles CRUD operations for all entities
- Graceful degradation when Supabase not configured (development mode with mock data)

**Connection Management**: 
- Supabase client initialized with service role key
- Environment variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- Auto-refresh disabled, session persistence disabled (API-only usage)

### External Dependencies

**Third-Party Services**:

1. **Supabase** (Database & Backend-as-a-Service)
   - PostgreSQL database hosting
   - REST API auto-generated from schema
   - Authentication capabilities (not currently used)
   - Environment: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`

2. **Affiliate Networks**:
   - MyProtein affiliate program
   - iHerb affiliate program  
   - Amazon Associates
   - Links stored in `affiliate_links` table with commission rates
   - Click tracking via `/api/click` endpoint

3. **Google Fonts CDN**:
   - Inter font family
   - Loaded via link tag in `client/index.html`

**Frontend Libraries**:
- Radix UI primitives (22+ component packages for accessible UI)
- TanStack Query for data fetching
- Wouter for routing
- React Hook Form with Zod resolvers for form validation
- Tailwind CSS + PostCSS for styling
- class-variance-authority for component variants
- lucide-react for icons
- react-icons for brand icons (Amazon, etc.)

**Backend Libraries**:
- Express.js for HTTP server
- Supabase JavaScript client
- Zod for schema validation
- Drizzle ORM (configured but not actively used)

**Development Tools**:
- Vite as build tool and dev server
- TypeScript for type safety
- esbuild for server bundling
- Replit-specific plugins (cartographer, dev banner, runtime error overlay)

**Build & Deployment**:
- Development: `npm run dev` - Runs Express server with Vite middleware
- Production: `npm run build` - Bundles client (Vite) and server (esbuild)
- Start: `npm start` - Runs bundled server from `dist/`

**Environment Configuration**:
- Required: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- Optional: `NODE_ENV`, `DATABASE_URL` (for Drizzle migrations)
- Replit Secrets used for sensitive credentials

**Notable Architectural Decisions**:

1. **Deterministic Rules vs. AI Model**: Uses hand-coded logic instead of LLM to ensure consistent, explainable recommendations and reduce costs/latency

2. **Supabase over self-hosted Postgres**: Chose managed service for simplified deployment and built-in features (auth, realtime, storage potential)

3. **Drizzle configured but unused**: Project has Drizzle config and schema but uses Supabase SDK directly - likely transitional state or future migration path

4. **Monolithic over microservices**: Despite initial plan mentioning microservices (see `attached_assets`), implementation is monolithic Express app for MVP simplicity

5. **Client-side rendering**: React SPA rather than SSR (Next.js, Remix) for simpler deployment on Replit

6. **shadcn/ui component library**: Provides high-quality, accessible components without runtime dependency (copy-paste approach)