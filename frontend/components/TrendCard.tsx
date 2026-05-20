'use client';
import { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import type { Trend } from '@/lib/types';
import { sentimentColor, formatRelative } from '@/lib/utils';

function TrendSkeleton() {
  return (
    <div className="card-glass rounded-2xl p-5 space-y-4">
      <div className="skeleton h-3 w-28" />
      <div className="skeleton h-8 w-48" />
      <div className="skeleton h-12 w-full" />
      <div className="flex gap-2">
        {[0,1,2,3,4].map(i => <div key={i} className="skeleton h-6 w-16 rounded-full" />)}
      </div>
    </div>
  );
}

export default function TrendCard() {
  const [trend, setTrend] = useState<Trend | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/trends')
      .then(r => r.json())
      .then(data => { setTrend(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <TrendSkeleton />;

  if (!trend) {
    return (
      <div className="card-glass rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={13} style={{ color: 'var(--color-text-muted)' }} />
          <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
            Goa Mood
          </span>
        </div>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          No trend data yet. Run the trend analyzer workflow first.
        </p>
      </div>
    );
  }

  // 1. Safely force the database data into a real array
  let topTopics = [];
  if (Array.isArray(trend.top_topics)) {
    topTopics = trend.top_topics;
  } else if (typeof trend.top_topics === 'string') {
    try {
      topTopics = JSON.parse(trend.top_topics);
      if (!Array.isArray(topTopics)) topTopics = [];
    } catch (e) {
      topTopics = [];
    }
  }

  // 2. Safely calculate the max count (defaulting to 0 if missing)
  const maxCount = Math.max(...topTopics.map(t => t.count || 0), 1);

  return (
    <div className="card-glass rounded-2xl overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(217,160,78,0.4), transparent)' }}
      />

      <div className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp size={13} style={{ color: 'var(--color-sand)' }} />
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
              Goa Mood Today
            </span>
          </div>
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            {formatRelative(trend.created_at)}
          </span>
        </div>

        {/* Mood headline */}
        <div
          className="text-2xl font-bold"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
        >
          {trend.mood_emoji} {trend.mood}
        </div>

        {/* Summary */}
        <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
          {trend.summary}
        </p>

        {/* Top topics bar chart */}
        {topTopics.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-muted)' }}>
              Top Topics
            </div>
            {topTopics.slice(0, 4).map((t, i) => {
              const pct = (t.count / maxCount) * 100;
              return (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: 'var(--color-text)' }}>{t.topic}</span>
                    <span className={`text-xs ${sentimentColor(t.sentiment)}`}>{t.count}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        background: t.sentiment === 'positive'
                          ? 'linear-gradient(to right, #22c55e, #4ade80)'
                          : t.sentiment === 'negative'
                          ? 'linear-gradient(to right, #f43f5e, #fb7185)'
                          : 'linear-gradient(to right, #0ea5e9, #37bef6)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Keywords */}
        {trend.keywords?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {trend.keywords.map((k, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-xs rounded-full"
                style={{
                  background: 'rgba(217,160,78,0.1)',
                  color: 'var(--color-sand)',
                  border: '1px solid rgba(217,160,78,0.2)',
                }}
              >
                #{k}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
