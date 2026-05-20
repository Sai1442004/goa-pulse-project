Goa Pulse AI
A real-time news aggregation and intelligence platform for Goa, India. Built to automate the entire pipeline from scraping local news sources to displaying AI-enriched articles on a live dashboard — no manual steps involved once it's running.

What it does
Five Goa news sources get scraped every 30 minutes. Each article is passed through GPT-4o-mini which writes a plain-English summary, assigns a category, detects sentiment, and pulls out keywords. Everything lands in a PostgreSQL database. The Next.js frontend reads from that database and shows a live, filterable dashboard.

There's also an hourly weather fetch for Panaji with a beach score calculated from temperature, humidity, wind, and rain probability. A trend analyzer runs every 12 hours and summarizes what Goa has been talking about — mood, top topics, trending keywords.

All of this runs automatically through n8n workflows. No cron jobs, no servers to babysit.

Tech used
n8n — all automation, scheduling, and workflow orchestration OpenAI GPT-4o-mini — article summarization, sentiment, categorization PostgreSQL 15 — primary database Next.js 14 — frontend dashboard (App Router, TypeScript) Tailwind CSS — styling Docker — runs n8n and PostgreSQL locally
Project structure
GOA-PULSE-AI/
├── backend/                      
├── database/
│   └── init.sql                  # Run this first — creates all tables
├── docs/                         
├── frontend/                     # Next.js app
│   ├── app/
│   │   ├── api/
│   │   │   ├── articles/route.ts
│   │   │   ├── weather/route.ts
│   │   │   ├── trends/route.ts
│   │   │   └── events/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── NewsFeed.tsx
│   │   ├── WeatherCard.tsx
│   │   ├── TrendCard.tsx
│   │   └── EventsCard.tsx
│   ├── lib/
│   │   ├── db.ts
│   │   ├── types.ts
│   │   └── utils.ts
│   └── package.json
├── workflows/                    # Export your n8n workflows here as JSON
└── docker-compose.yml
Getting it running
1. Start Docker
docker-compose up -d
Starts n8n at http://localhost:5678 and PostgreSQL at localhost:5432.

2. Create the database tables
Connect to Postgres with any client using these credentials:

Host:      localhost
Port:      5432
Database:  goapulse
User:      goapulse
Password:  goapulse123
Then run:

psql -h localhost -U goapulse -d goapulse -f database/init.sql
3. Add credentials in n8n
Go to http://localhost:5678 → Settings → Credentials → New

For PostgreSQL:

| Field | Value | |---|---| | Host | host.docker.internal | | Port | 5432 | | Database | goapulse | | User | goapulse | | Password | goapulse123 |

For OpenAI, just paste your API key.

Use host.docker.internal and not localhost — n8n runs inside Docker and localhost means something different inside a container.

4. Import and activate the workflows
In n8n, import each JSON file from the workflows/ folder. Then toggle each one active.

| Workflow | Runs every | Does | |---|---|---| | News Scraper | 30 minutes | Scrapes 5 sources, sends each article to OpenAI, saves to DB | | Weather Fetcher | 1 hour | Fetches Panaji weather, calculates beach score, saves to DB | | Events Aggregator | 6 hours | Pulls upcoming Goa events from RSS feeds | | Trend Analyzer | 12 hours | Reads last 50 articles, asks OpenAI to summarize the mood |

Run each workflow once manually first (Execute Workflow button) to verify they work before relying on the schedule.

5. Run the frontend
cd frontend
npm install
Create a .env.local file inside frontend/:

DATABASE_URL=postgresql://goapulse:goapulse123@localhost:5432/goapulse
NEXT_PUBLIC_APP_NAME=Goa Pulse AI
npm run dev
Dashboard is at http://localhost:3000.

API routes
The frontend exposes these endpoints (Next.js API routes, reading directly from PostgreSQL):

GET /api/articles?category=tourism&limit=20
GET /api/weather
GET /api/trends
GET /api/events
Database tables
articles  — id, source, title, summary, category, sentiment, keywords, url, published_at, created_at
weather   — id, temperature, feels_like, humidity, rain_probability, condition, wind_speed, ai_insight, beach_score, created_at
events    — id, title, location, event_date, image_url, url, source, created_at
trends    — id, keywords, top_topics, mood, mood_emoji, summary, created_at
Things that can go wrong
n8n can't reach the database This is almost always the host.docker.internal vs localhost issue. Fix it in the PostgreSQL credential inside n8n.

RSS feed returns nothing Some Goa news sites block automated requests. Add this header to the RSS node:

User-Agent: Mozilla/5.0 (compatible; GoaPulseBot/1.0)
Dashboard shows empty state The workflows need to run at least once before there's anything to display. Go to n8n and hit Execute Workflow on the News Scraper first.

OpenAI response breaks the JSON parser GPT sometimes wraps the response in markdown code fences even when told not to. The Code node after OpenAI strips those out with a regex — make sure that node is present in the workflow.

What's next
Natural language chat interface — ask questions like "what's happening in Calangute today?" grounded in the actual database Composite daily Pulse Score combining weather, sentiment, and event density Telegram alerts when sentiment spikes or a big story breaks Week-over-week sentiment trends chart
Author
Sai — Computer Engineering, Goa
GitHub · LinkedIn
