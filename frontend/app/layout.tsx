import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Goa Pulse AI — Real-time Goa Intelligence',
  description: 'AI-powered news, weather, events and trend analysis for Goa, India.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
