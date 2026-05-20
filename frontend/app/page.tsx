import WeatherCard from '@/components/WeatherCard';
import NewsFeed from '@/components/NewsFeed';
import TrendCard from '@/components/TrendCard';
import EventsCard from '@/components/EventsCard';
import Header from '@/components/Header';
import BackgroundScene from '@/components/BackgroundScene';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function HomePage() {
  return (
    <div className="relative min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Background decorative elements */}
      <BackgroundScene />

      {/* Header */}
      <Header />

      {/* Main grid */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* Left: News Feed — spans 2 cols */}
          <div className="lg:col-span-2 space-y-6 fade-up stagger-1">
            <NewsFeed />
          </div>

          {/* Right: Sidebar */}
          <div className="space-y-5">
            <div className="fade-up stagger-2">
              <WeatherCard />
            </div>
            <div className="fade-up stagger-3">
              <TrendCard />
            </div>
            <div className="fade-up stagger-4">
              <EventsCard />
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t mt-16 py-6 px-6 text-center"
        style={{ borderColor: 'var(--color-border)' }}>
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          🌴 Goa Pulse AI — Powered by n8n · OpenAI · PostgreSQL &nbsp;·&nbsp; Data refreshes every 30 min
        </p>
      </footer>
    </div>
  );
}
