import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatRelative(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diffMs = now - then;
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${diffDay}d ago`;
}

export function sentimentColor(sentiment: string | null): string {
  switch (sentiment) {
    case 'positive': return 'text-palm-400';
    case 'negative': return 'text-coral-400';
    default: return 'text-ocean-300';
  }
}

export function sentimentBg(sentiment: string | null): string {
  switch (sentiment) {
    case 'positive': return 'bg-palm-500/10 text-palm-400 border-palm-500/20';
    case 'negative': return 'bg-coral-500/10 text-coral-400 border-coral-500/20';
    default: return 'bg-ocean-500/10 text-ocean-300 border-ocean-500/20';
  }
}

export function categoryColor(cat: string | null): string {
  const map: Record<string, string> = {
    tourism: 'bg-ocean-500/15 text-ocean-300 border-ocean-400/20',
    politics: 'bg-purple-500/15 text-purple-300 border-purple-400/20',
    weather: 'bg-sky-500/15 text-sky-300 border-sky-400/20',
    events: 'bg-amber-500/15 text-amber-300 border-amber-400/20',
    business: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/20',
    culture: 'bg-rose-500/15 text-rose-300 border-rose-400/20',
    nightlife: 'bg-violet-500/15 text-violet-300 border-violet-400/20',
    crime: 'bg-red-500/15 text-red-300 border-red-400/20',
    traffic: 'bg-orange-500/15 text-orange-300 border-orange-400/20',
    other: 'bg-slate-500/15 text-slate-300 border-slate-400/20',
  };
  return map[cat || 'other'] ?? map['other'];
}

export function beachScoreColor(score: number): string {
  if (score >= 8) return 'text-palm-400';
  if (score >= 5) return 'text-amber-400';
  return 'text-coral-400';
}

export function beachScoreLabel(score: number): string {
  if (score >= 9) return 'Perfect';
  if (score >= 7) return 'Great';
  if (score >= 5) return 'Good';
  if (score >= 3) return 'Fair';
  return 'Poor';
}
