# AI Supplement Advisor MVP

A lightweight AI-powered supplement recommendation system built with Node.js, Express, React, and Supabase.

## Features

- **Intelligent Rules Engine**: Deterministic recommendation logic based on user goals, training frequency, sleep, diet, and lifestyle
- **Personalized Plans**: Generate custom supplement stacks tailored to individual needs
- **Affiliate Integration**: Product recommendations with affiliate links to MyProtein, iHerb, and Amazon
- **Click Tracking**: Analytics for affiliate link performance
- **Modern UI**: Clean, professional React frontend with Tailwind CSS

## Architecture

### Backend Services (Express.js)
- **Advisor Service** (`POST /api/recommend`): Core recommendation engine
- **Catalog Service** (`GET /api/catalog/resolve`): Product and affiliate link resolution
- **Tracking Service** (`POST /api/click`): Click event tracking for analytics

### Frontend
- React with TypeScript
- Tailwind CSS + shadcn/ui components
- Responsive design optimized for conversions

### Database
- Supabase (PostgreSQL)
- Tables: users, assessments, recommendations, products, affiliate_links, click_events

## Setup Instructions

### 1. Configure Supabase

1. Create a Supabase project at [https://app.supabase.com](https://app.supabase.com)
2. Go to **Settings → API** and copy:
   - Project URL → `SUPABASE_URL`
   - service_role key → `SUPABASE_SERVICE_ROLE_KEY`
3. Add these as Replit Secrets

### 2. Initialize Database

1. Open your Supabase project
2. Go to **SQL Editor**
3. Copy the contents of `supabase-schema.sql`
4. Paste and click **Run**

This will create all tables and seed initial product data.

### 3. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5000` (or your Replit URL).

## API Endpoints

### POST /api/recommend
Generate personalized supplement recommendations.

**Request Body:**
```json
{
  "goal": "muscle-gain",
  "trainingDays": 5,
  "sleepHours": 7.5,
  "dietPreference": "omnivore",
  "caffeineTolerance": "medium",
  "budget": "moderate",
  "experience": "intermediate"
}
```

**Response:**
```json
{
  "success": true,
  "assessmentId": "uuid",
  "recommendationId": "uuid",
  "plan": {
    "supplements": [...],
    "totalSupplements": 5,
    "reasoning": "Based on your goals..."
  }
}
```

### GET /api/catalog/resolve
Get product details for a specific category.

**Query Parameters:**
- `slot` (required): Product category (e.g., "protein", "performance")
- `region` (optional): Region code (default: "US")

### POST /api/click
Track affiliate link clicks.

**Request Body:**
```json
{
  "recommendationId": "uuid",
  "productId": "uuid",
  "store": "myprotein"
}
```

## Rules Engine Logic

The recommendation engine uses deterministic rules based on:

1. **Goal Type**: muscle-gain, fat-loss, performance, endurance, general-health
2. **Training Frequency**: 0-7 days/week
3. **Sleep Quality**: Hours per night
4. **Diet Type**: omnivore, vegetarian, vegan, keto, paleo
5. **Caffeine Tolerance**: low, medium, high
6. **Budget**: budget ($20-40), moderate ($40-80), premium ($80+)
7. **Experience Level**: beginner, intermediate, advanced

### Recommendation Priority:
1. Protein (if training ≥3 days or special diet)
2. Creatine (for strength/performance goals)
3. Pre-workout (for energy/performance needs)
4. Omega-3 (for recovery and health)
5. Vitamin D3 (universal health support)
6. Magnesium (for sleep/recovery optimization)
7. BCAAs (for high-volume training or special diets)

## Tech Stack

- **Backend**: Node.js, Express, TypeScript
- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Validation**: Zod
- **Type Safety**: Full end-to-end TypeScript

## Environment Variables

Required in Replit Secrets:
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key

Optional:
- `OPENAI_API_KEY`: For future AI-powered explanations (not currently used)
- `SESSION_SECRET`: For session management (if implementing auth)

## Development Notes

- The app runs in development mode with automatic restarts
- Mock data mode available if Supabase is not configured
- Hot module reloading enabled for frontend
- API request logging for debugging

## Future Enhancements

- User accounts and saved plans
- Plan history and comparisons
- Admin panel for managing products and affiliate links
- Email notifications
- Advanced analytics dashboard
- AI-powered explanation polishing with OpenAI
- Multi-region support
- Mobile app

## License

MIT
