<img width="1908" height="972" alt="image" src="https://github.com/user-attachments/assets/7d2551f9-f2ef-4a64-92a7-2eac75d898f9" />




````md
# Goa Pulse AI

A real-time news aggregation and intelligence platform for Goa, India.  
Goa Pulse AI automates the full pipeline — from scraping local news sources to generating AI-enriched insights and displaying them on a live dashboard.

---

## Features

- Scrapes 5 Goa news sources every 30 minutes
- AI-generated summaries using GPT-4o-mini
- Sentiment analysis and category detection
- Keyword extraction and trend analysis
- Live weather updates for Panaji
- AI-generated Goa trend reports
- Event aggregation from RSS feeds
- Real-time dashboard built with Next.js
- Fully automated using n8n workflows
- PostgreSQL-backed storage
- Dockerized local setup

---

## How It Works

Every 30 minutes:

1. News articles are scraped from local Goa news sources
2. Each article is processed by GPT-4o-mini
3. AI generates:
   - Plain-English summary
   - Category
   - Sentiment
   - Keywords
4. Processed data is stored in PostgreSQL
5. The frontend dashboard automatically updates

Additional automations:

- **Weather Fetcher** runs hourly
- **Trend Analyzer** runs every 12 hours
- **Events Aggregator** runs every 6 hours

Everything is orchestrated through n8n workflows.

---

# Tech Stack

| Technology | Purpose |
|---|---|
| n8n | Workflow automation & scheduling |
| OpenAI GPT-4o-mini | Summarization & AI analysis |
| PostgreSQL 15 | Database |
| Next.js 14 | Frontend dashboard |
| Tailwind CSS | Styling |
| Docker | Local containerized setup |

---

# Project Structure

```bash
GOA-PULSE-AI/
├── backend/
├── database/
│   └── init.sql
├── docs/
├── frontend/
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
├── workflows/
└── docker-compose.yml
````

---

# Getting Started

## 1. Start Docker

```bash
docker-compose up -d
```

This starts:

* n8n → `http://localhost:5678`
* PostgreSQL → `localhost:5432`

---

## 2. Create Database Tables

Connect to PostgreSQL using:

| Field    | Value       |
| -------- | ----------- |
| Host     | localhost   |
| Port     | 5432        |
| Database | goapulse    |
| User     | goapulse    |
| Password | goapulse123 |

Run:

```bash
psql -h localhost -U goapulse -d goapulse -f database/init.sql
```

---

## 3. Configure n8n Credentials

Open:

```txt
http://localhost:5678
```

Go to:

```txt
Settings → Credentials → New
```

### PostgreSQL Credential

| Field    | Value                |
| -------- | -------------------- |
| Host     | host.docker.internal |
| Port     | 5432                 |
| Database | goapulse             |
| User     | goapulse             |
| Password | goapulse123          |

> IMPORTANT: Use `host.docker.internal` instead of `localhost` because n8n runs inside Docker.

### OpenAI Credential

Add your OpenAI API key.

---

## 4. Import Workflows

Import all workflow JSON files from:

```bash
/workflows
```

Then activate them.

| Workflow          | Schedule       | Purpose                      |
| ----------------- | -------------- | ---------------------------- |
| News Scraper      | Every 30 mins  | Scrapes & processes articles |
| Weather Fetcher   | Every 1 hour   | Fetches Panaji weather       |
| Events Aggregator | Every 6 hours  | Pulls Goa events             |
| Trend Analyzer    | Every 12 hours | Generates AI trend insights  |

### Recommended

Run every workflow manually once before relying on schedules.

Use:

```txt
Execute Workflow
```

inside n8n.

---

## 5. Run the Frontend

```bash
cd frontend
npm install
```

Create:

```bash
frontend/.env.local
```

Add:

```env
DATABASE_URL=postgresql://goapulse:goapulse123@localhost:5432/goapulse
NEXT_PUBLIC_APP_NAME=Goa Pulse AI
```

Start development server:

```bash
npm run dev
```

Dashboard:

```txt
http://localhost:3000
```

---

# API Routes

| Endpoint                                  | Description       |
| ----------------------------------------- | ----------------- |
| `/api/articles?category=tourism&limit=20` | Fetch articles    |
| `/api/weather`                            | Current weather   |
| `/api/trends`                             | AI trend insights |
| `/api/events`                             | Upcoming events   |

---

# Database Tables

## articles

```txt
id
source
title
summary
category
sentiment
keywords
url
published_at
created_at
```

## weather

```txt
id
temperature
feels_like
humidity
rain_probability
condition
wind_speed
ai_insight
beach_score
created_at
```

## events

```txt
id
title
location
event_date
image_url
url
source
created_at
```

## trends

```txt
id
keywords
top_topics
mood
mood_emoji
summary
created_at
```

---

# Common Issues

## n8n Cannot Reach PostgreSQL

This usually happens because of:

```txt
localhost vs host.docker.internal
```

Fix the PostgreSQL credential inside n8n.

---

## RSS Feed Returns Empty

Some Goa news websites block automated requests.

Add this header:

```txt
User-Agent: Mozilla/5.0 (compatible; GoaPulseBot/1.0)
```

---

## Dashboard Shows No Data

The workflows must run at least once.

Go to n8n and manually run:

```txt
News Scraper
```

---

## OpenAI Response Breaks JSON Parsing

GPT responses sometimes include markdown code fences.

The workflow includes a Code node that strips them using regex.

Make sure that node exists in the workflow.

---

# Future Improvements

* Natural language news chat interface
* AI-powered Goa Pulse Score
* Telegram breaking-news alerts
* Week-over-week sentiment charts
* Location-specific Goa insights
* Tourist recommendation engine

---

# Author

**Sai Kunkalienkar**
Computer Engineering Student — Goa

* GitHub
* LinkedIn

```
```
