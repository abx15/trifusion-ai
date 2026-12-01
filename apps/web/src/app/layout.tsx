import type { Metadata, Viewport } from 'next';
import './globals.css';
import '../styles/marketing.css';
import { Providers } from '../components/providers';
import { SiteChrome } from '../components/layout/site-chrome';

const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://trifusion-ai-app.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: 'TriFusion AI | The Intelligent Workspace for Modern Teams',
    template: '%s | TriFusion AI',
  },
  description: 'Connect projects, clients, people and AI in one intelligent business workspace. Plan work, collaborate with your team and turn context into momentum with TriFusion AI.',
  applicationName: 'TriFusion AI',
  keywords: ['AI business workspace', 'AI workspace platform', 'project management software', 'team collaboration', 'client management', 'business operations', 'multi-tenant workspace', 'AI copilot'],
  alternates: { canonical: '/' },
  icons: { icon: '/icon.svg', shortcut: '/icon.svg' },
  openGraph: {
    type: 'website',
    url: appUrl,
    title: 'TriFusion AI | The Intelligent Workspace for Modern Teams',
    description: 'Your business, projects, people and AI — finally working as one.',
    siteName: 'TriFusion AI',
    images: [{ url: '/TriFusionAILogo.png', width: 512, height: 512, alt: 'TriFusion AI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TriFusion AI | The Intelligent Workspace for Modern Teams',
    description: 'Connect projects, clients, people and AI in one intelligent workspace.',
    images: ['/TriFusionAILogo.png'],
  },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0A0D18' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased font-sans">
        <Providers><SiteChrome>{children}</SiteChrome></Providers>
      </body>
    </html>
  );
}
