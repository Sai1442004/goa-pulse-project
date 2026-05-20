export interface Article {
  id: number;
  source: string;
  title: string;
  summary: string | null;
  content: string | null;
  category: string | null;
  sentiment: 'positive' | 'negative' | 'neutral' | null;
  keywords: string[] | null;
  url: string;
  published_at: string | null;
  created_at: string;
}

export interface Weather {
  id: number;
  temperature: number;
  feels_like: number;
  humidity: number;
  rain_probability: number;
  condition: string;
  wind_speed: number;
  ai_insight: string | null;
  beach_score: number;
  created_at: string;
}

export interface Event {
  id: number;
  title: string;
  location: string | null;
  event_date: string | null;
  image_url: string | null;
  url: string | null;
  source: string | null;
  created_at: string;
}

export interface TopicEntry {
  topic: string;
  count: number;
  sentiment: string;
}

export interface Trend {
  id: number;
  keywords: string[];
  top_topics: TopicEntry[];
  mood: string;
  mood_emoji: string;
  summary: string;
  created_at: string;
}

export type Category =
  | 'all'
  | 'tourism'
  | 'politics'
  | 'weather'
  | 'events'
  | 'business'
  | 'culture'
  | 'nightlife'
  | 'crime'
  | 'other';
