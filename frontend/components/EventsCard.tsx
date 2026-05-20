'use client';
import { useEffect, useState } from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import type { Event } from '@/lib/types';
import { formatDate } from '@/lib/utils';

function EventSkeleton() {
  return (
    <div className="card-glass rounded-2xl p-5 space-y-3">
      <div className="skeleton h-3 w-28" />
      {[0,1,2].map(i => (
        <div key={i} className="flex gap-3">
          <div className="skeleton w-10 h-10 rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-28" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EventsCard() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events')
      .then(r => r.json())
      .then(data => { setEvents(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <EventSkeleton />;

  return (
    <div className="card-glass rounded-2xl overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(74,222,128,0.35), transparent)' }}
      />

      <div className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-2">
          <Calendar size={13} style={{ color: 'var(--color-palm)' }} />
          <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
            Upcoming Events
          </span>
        </div>

        {events.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            No events yet. Run the events aggregator workflow first.
          </p>
        ) : (
          <div className="space-y-2">
            {events.map(event => (
              <a
                key={event.id}
                href={event.url ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 p-3 rounded-xl transition-all duration-200"
                style={{ border: '1px solid var(--color-border)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.04)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border-hover)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border)';
                }}
              >
                {/* Date badge */}
                {event.event_date ? (
                  <div
                    className="flex-shrink-0 w-10 text-center px-1 py-1.5 rounded-xl"
                    style={{ background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.15)' }}
                  >
                    <div className="text-xs font-bold leading-none" style={{ color: 'var(--color-palm)' }}>
                      {new Date(event.event_date).getDate()}
                    </div>
                    <div className="text-xs mt-0.5 leading-none" style={{ color: 'var(--color-text-muted)' }}>
                      {new Date(event.event_date).toLocaleDateString('en-IN', { month: 'short' })}
                    </div>
                  </div>
                ) : (
                  <div
                    className="flex-shrink-0 w-10 flex items-center justify-center rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--color-border)', height: '44px' }}
                  >
                    <Calendar size={14} style={{ color: 'var(--color-text-muted)' }} />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-snug truncate" style={{ color: 'var(--color-text)' }}>
                    {event.title}
                  </p>
                  {event.location && (
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin size={10} style={{ color: 'var(--color-text-muted)' }} />
                      <span className="text-xs truncate" style={{ color: 'var(--color-text-muted)' }}>
                        {event.location}
                      </span>
                    </div>
                  )}
                </div>

                <ExternalLink
                  size={12}
                  className="flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-60 transition-opacity"
                  style={{ color: 'var(--color-text-muted)' }}
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
