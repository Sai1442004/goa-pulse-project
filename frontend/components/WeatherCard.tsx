'use client';
import { useEffect, useState } from 'react';
import { Wind, Droplets, Thermometer, Waves } from 'lucide-react';
import type { Weather } from '@/lib/types';
import { beachScoreColor, beachScoreLabel, formatRelative } from '@/lib/utils';

function WeatherSkeleton() {
  return (
    <div className="card-glass rounded-2xl p-5 space-y-4">
      <div className="skeleton h-3 w-28" />
      <div className="skeleton h-12 w-36" />
      <div className="skeleton h-3 w-48" />
      <div className="grid grid-cols-2 gap-3">
        {[0,1,2,3].map(i => <div key={i} className="skeleton h-10 rounded-xl" />)}
      </div>
    </div>
  );
}

function BeachScoreRing({ score }: { score: number }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 10) * circ;
  const color = score >= 7 ? '#4ade80' : score >= 4 ? '#fbbf24' : '#fb7185';

  return (
    <div className="relative flex items-center justify-center w-14 h-14">
      <svg width="56" height="56" className="-rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
        <circle
          cx="28" cy="28" r={r} fill="none"
          stroke={color} strokeWidth="4"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
      </svg>
      <span
        className="absolute text-sm font-bold tabular-nums"
        style={{ color, fontFamily: 'var(--font-mono)' }}
      >
        {score}
      </span>
    </div>
  );
}

export default function WeatherCard() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/weather')
      .then(r => r.json())
      .then(data => { setWeather(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <WeatherSkeleton />;

  if (!weather) {
    return (
      <div className="card-glass rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Thermometer size={14} style={{ color: 'var(--color-text-muted)' }} />
          <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
            Panaji, Goa
          </span>
        </div>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          No weather data yet. Run the weather workflow in n8n first.
        </p>
      </div>
    );
  }

  const scoreColor = beachScoreColor(weather.beach_score);
  const scoreLabel = beachScoreLabel(weather.beach_score);

  return (
    <div
      className="card-glass rounded-2xl overflow-hidden"
      style={{ position: 'relative' }}
    >
      {/* Subtle top gradient accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(55,190,246,0.5), transparent)' }}
      />

      <div className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Thermometer size={13} style={{ color: 'var(--color-ocean)' }} />
            <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
              Panaji, Goa
            </span>
          </div>
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            {formatRelative(weather.created_at)}
          </span>
        </div>

        {/* Temperature + condition */}
        <div>
          <div className="flex items-end gap-3">
            <span
              className="text-5xl font-bold leading-none"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
            >
              {weather.temperature}°
            </span>
            <div className="mb-1">
              <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                Feels {weather.feels_like}°C
              </div>
              <div className="text-sm capitalize font-medium" style={{ color: 'var(--color-text)' }}>
                {weather.condition}
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: <Droplets size={13} />, label: 'Humidity', value: `${weather.humidity}%` },
            { icon: <Droplets size={13} />, label: 'Rain', value: `${weather.rain_probability}%` },
            { icon: <Wind size={13} />, label: 'Wind', value: `${weather.wind_speed} km/h` },
            { icon: <Waves size={13} />, label: 'Feels', value: `${weather.feels_like}°C` },
          ].map(({ icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--color-border)' }}
            >
              <span style={{ color: 'var(--color-ocean)' }}>{icon}</span>
              <div>
                <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{label}</div>
                <div className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>{value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Beach score */}
        <div
          className="flex items-center gap-4 px-4 py-3 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)' }}
        >
          <BeachScoreRing score={weather.beach_score} />
          <div>
            <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Beach Score</div>
            <div className={`text-lg font-bold ${scoreColor}`} style={{ fontFamily: 'var(--font-display)' }}>
              {scoreLabel}
            </div>
            <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {weather.beach_score}/10
            </div>
          </div>
        </div>

        {/* AI Insight */}
        {weather.ai_insight && (
          <div
            className="px-4 py-3 rounded-xl"
            style={{ background: 'rgba(55,190,246,0.06)', border: '1px solid rgba(55,190,246,0.15)' }}
          >
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="text-xs" style={{ color: 'var(--color-ocean)' }}>✦</span>
              <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-ocean)' }}>
                AI Insight
              </span>
            </div>
            <p className="text-sm italic leading-relaxed" style={{ color: 'var(--color-text)', opacity: 0.85 }}>
              "{weather.ai_insight}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
