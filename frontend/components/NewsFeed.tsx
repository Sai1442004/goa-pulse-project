'use client';
import { useEffect, useState, useCallback } from 'react';
import { ExternalLink, RefreshCw, Newspaper } from 'lucide-react';
import type { Article, Category } from '@/lib/types';
import { categoryColor, sentimentBg, formatRelative } from '@/lib/utils';

const CATEGORIES: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: '🏝 Tourism', value: 'tourism' },
  { label: '🏛 Politics', value: 'politics' },
  { label: '🌦 Weather', value: 'weather' },
  { label: '🎉 Events', value: 'events' },
  { label: '💼 Business', value: 'business' },
  { label: '🎨 Culture', value: 'culture' },
  { label: '🌙 Nightlife', value: 'nightlife' },
  { label: '⚖️ Crime', value: 'crime' },
  { label: '📦 Other', value: 'other' },
];

function ArticleSkeleton() {
  return (
    <div className="card-glass rounded-2xl p-5 space-y-3 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-3/4 rounded" />
        </div>
        <div className="skeleton h-5 w-16 rounded-full flex-shrink-0" />
      </div>
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-2/3 rounded" />
      <div className="flex gap-3">
        <div className="skeleton h-3 w-20 rounded" />
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-3 w-12 rounded" />
      </div>
    </div>
  );
}

function ArticleCard({ article, index }: { article: Article; index: number }) {
  const catStyle = categoryColor(article.category);
  const sentStyle = sentimentBg(article.sentiment);

  return (
    <article
      className="card-glass rounded-2xl p-5 fade-up group"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="space-y-3">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-0 group/link"
          >
            <h2
              className="text-sm font-medium leading-snug transition-colors duration-150"
              style={{
                color: 'var(--color-text)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.95rem',
                lineHeight: '1.4',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLHeadingElement).style.color = 'var(--color-ocean)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLHeadingElement).style.color = 'var(--color-text)'; }}
            >
              {article.title}
            </h2>
          </a>

          {article.category && (
            <span
              className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium ${catStyle}`}
            >
              {article.category}
            </span>
          )}
        </div>

        {/* Summary */}
        {article.summary && (
          <p
            className="text-sm leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}
          >
            {article.summary}
          </p>
        )}

        {/* Keywords */}
        {article.keywords && article.keywords.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {article.keywords.slice(0, 5).map((k, i) => (
              <span
                key={i}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  color: 'var(--color-text-muted)',
                  border: '1px solid var(--color-border)',
                  fontSize: '0.7rem',
                }}
              >
                {k}
              </span>
            ))}
          </div>
        )}

        {/* Footer row */}
        <div className="flex items-center justify-between pt-1 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center gap-3">
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {article.source}
            </span>
            <span style={{ color: 'var(--color-border)', fontSize: '1rem' }}>·</span>
            {article.sentiment && (
              <span className={`text-xs px-2 py-0.5 rounded-full border ${sentStyle}`}>
                {article.sentiment}
              </span>
            )}
            <span style={{ color: 'var(--color-border)', fontSize: '1rem' }}>·</span>
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {formatRelative(article.created_at)}
            </span>
          </div>

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-0 group-hover:opacity-60 transition-opacity hover:opacity-100"
            aria-label="Open article"
          >
            <ExternalLink size={13} style={{ color: 'var(--color-text-muted)' }} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function NewsFeed() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [category, setCategory] = useState<Category>('all');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = useCallback(async (cat: Category, isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await fetch(`/api/articles?category=${cat}&limit=20`);
      const data = await res.json();
      setArticles(Array.isArray(data) ? data : []);
      setLastUpdated(new Date());
    } catch {
      setArticles([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load(category);
  }, [category, load]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const id = setInterval(() => load(category, true), 5 * 60 * 1000);
    return () => clearInterval(id);
  }, [category, load]);

  return (
    <div className="space-y-5">
      {/* Feed header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Newspaper size={15} style={{ color: 'var(--color-ocean)' }} />
          <h2
            className="font-semibold"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)', fontSize: '1.05rem' }}
          >
            Goa News
          </h2>
          {articles.length > 0 && (
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: 'rgba(55,190,246,0.1)',
                color: 'var(--color-ocean)',
                border: '1px solid rgba(55,190,246,0.2)',
              }}
            >
              {articles.length}
            </span>
          )}
        </div>

        <button
          onClick={() => load(category, true)}
          disabled={refreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-200"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-muted)',
            cursor: refreshing ? 'not-allowed' : 'pointer',
            opacity: refreshing ? 0.6 : 1,
          }}
          onMouseEnter={e => {
            if (!refreshing) {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border-hover)';
              (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text)';
            }
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-muted)';
          }}
        >
          <RefreshCw size={11} className={refreshing ? 'animate-spin' : ''} />
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map(({ label, value }) => {
          const active = category === value;
          return (
            <button
              key={value}
              onClick={() => setCategory(value)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150"
              style={
                active
                  ? {
                      background: 'rgba(55,190,246,0.15)',
                      color: 'var(--color-ocean)',
                      border: '1px solid rgba(55,190,246,0.35)',
                    }
                  : {
                      background: 'rgba(255,255,255,0.04)',
                      color: 'var(--color-text-muted)',
                      border: '1px solid var(--color-border)',
                      cursor: 'pointer',
                    }
              }
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Last updated */}
      {lastUpdated && !loading && (
        <p className="text-xs" style={{ color: 'var(--color-text-muted)', opacity: 0.6 }}>
          Last updated {lastUpdated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
        </p>
      )}

      {/* Articles */}
      <div className="space-y-3">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => <ArticleSkeleton key={i} />)
        ) : articles.length === 0 ? (
          <div
            className="card-glass rounded-2xl p-8 text-center"
          >
            <div className="text-4xl mb-3">📰</div>
            <p className="font-medium mb-1" style={{ color: 'var(--color-text)' }}>
              No articles yet
            </p>
            <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Run the Goa News Scraper workflow in n8n to start collecting articles.
            </p>
          </div>
        ) : (
          articles.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))
        )}
      </div>
    </div>
  );
}
