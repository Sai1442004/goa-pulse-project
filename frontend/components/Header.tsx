'use client';
import { useState, useEffect } from 'react';

export default function Header() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    function update() {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }));
      setDate(now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }));
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className="relative z-20 sticky top-0"
      style={{
        background: 'rgba(10,14,26,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">

        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-9 h-9 rounded-xl text-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(55,190,246,0.25), rgba(217,160,78,0.2))',
              border: '1px solid rgba(55,190,246,0.25)',
            }}
          >
            🌴
          </div>
          <div>
            <h1
              className="text-lg font-bold leading-none"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
            >
              Goa Pulse
              <span
                className="ml-1.5 text-sm font-normal px-1.5 py-0.5 rounded-md align-middle"
                style={{
                  background: 'rgba(55,190,246,0.15)',
                  color: 'var(--color-ocean)',
                  border: '1px solid rgba(55,190,246,0.2)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.05em',
                  fontFamily: 'var(--font-body)',
                }}
              >
                AI
              </span>
            </h1>
            <p className="text-xs mt-0.5 leading-none" style={{ color: 'var(--color-text-muted)' }}>
              Real-time Goa intelligence
            </p>
          </div>
        </div>

        {/* Center — live indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.15)' }}>
          <span className="live-dot w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-palm)' }} />
          <span className="text-xs font-medium" style={{ color: 'var(--color-palm)' }}>LIVE</span>
        </div>

        {/* Right — clock */}
        <div className="text-right hidden sm:block">
          <div
            className="text-sm font-medium tabular-nums"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text)' }}
          >
            {time}
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
            {date}
          </div>
        </div>

      </div>
    </header>
  );
}
