# 🌴 Goa Pulse AI — Frontend Dashboard

A real-time intelligence dashboard for Goa, India. Powered by n8n workflows, OpenAI, and PostgreSQL.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (custom tropical-dark theme)
- **Playfair Display + DM Sans** typography
- **PostgreSQL** via `pg` driver
- **Recharts** for data visualization
- **Lucide React** icons

## Setup

### 1. Prerequisites

Make sure you have:
- Node.js 18+
- PostgreSQL running (via Docker, see MVP guide)
- n8n workflows set up and run at least once

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Create `.env.local` in this directory:

```env
DATABASE_URL=postgresql://goapulse:goapulse123@localhost:5432/goapulse
NEXT_PUBLIC_APP_NAME=Goa Pulse AI
```

### 4. Run dev server

```bash
npm run dev
# → http://localhost:3000
```

### 5. Build for production

```bash
npm run build
npm start
```

## File Structure

```
goa-pulse-ai/
├── app/
│   ├── api/
│   │   ├── articles/route.ts    # GET /api/articles?category=&limit=
│   │   ├── weather/route.ts     # GET /api/weather
│   │   ├── trends/route.ts      # GET /api/trends
│   │   └── events/route.ts      # GET /api/events
│   ├── globals.css              # Theme + animations
│   ├── layout.tsx
│   └── page.tsx                 # Main dashboard
├── components/
│   ├── Header.tsx               # Sticky header with live clock
│   ├── BackgroundScene.tsx      # Ambient background visuals
│   ├── NewsFeed.tsx             # Filterable article list
│   ├── WeatherCard.tsx          # Weather + beach score
│   ├── TrendCard.tsx            # AI trends + topic bars
│   └── EventsCard.tsx           # Upcoming events list
├── lib/
│   ├── db.ts                    # Singleton pg Pool
│   ├── types.ts                 # TypeScript interfaces
│   └── utils.ts                 # Formatters + color helpers
├── .env.local                   # DB connection (not committed)
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Design

- **Aesthetic:** Tropical-dark — deep navy night sky meets Goan beach vibes
- **Fonts:** Playfair Display (headings) + DM Sans (body) + DM Mono (numbers/code)
- **Colors:** Ocean blue (#37bef6), Sand gold (#d9a04e), Palm green (#4ade80), Coral (#fb7185)
- **Effects:** Glass morphism cards, radial glow backgrounds, dot grid overlay, fade-up animations

## Notes

- Articles auto-refresh every 5 minutes in the browser
- The weather beach score ring animates on load
- All cards show skeleton loaders while fetching
- Empty states guide you to run the n8n workflows first
- Uses a singleton pg Pool to prevent connection exhaustion in Next.js dev HMR
