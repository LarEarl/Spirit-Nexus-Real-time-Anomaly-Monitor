import type { Metadata } from 'next';
import { Providers } from './providers';
import '@/shared/styles/globals.scss';

export const metadata: Metadata = {
  title: 'Spirit Nexus - Real-time Anomaly Monitor',
  description: 'Monitor and capture spiritual anomalies in real-time',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
