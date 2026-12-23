import type { Metadata, Viewport } from 'next';
import { Geist_Mono, IBM_Plex_Mono, Press_Start_2P, Schibsted_Grotesk } from 'next/font/google';
import { site } from '@/content/site';
import './globals.css';

const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: '500', variable: '--font-plex-mono' });
const pressStart = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-press-start'
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.jobTitle}`, template: `%s, ${site.name}` },
  description: site.headline,
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico' }] },
  openGraph: { type: 'website', siteName: site.name },
  twitter: { card: 'summary' }
};

export const viewport: Viewport = {
  themeColor: '#03060d',
  colorScheme: 'dark'
};

const RootLayout = ({ children }: LayoutProps<'/'>) => (
  <html lang="en" className={`${schibsted.variable} ${geistMono.variable} ${plexMono.variable} ${pressStart.variable}`}>
    <body>{children}</body>
  </html>
);

export default RootLayout;
