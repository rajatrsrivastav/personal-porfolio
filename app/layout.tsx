import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Mona_Sans } from 'next/font/google';
import { pageMetadata } from '../lib/site-metadata';
import Navbar from '../src/components/Navbar';
import { projects } from '../src/content/projects';
import { themeColors, themeInitScript } from '../src/utils/theme';
import './globals.css';

// The same typeface as the Tapfolio card (card.rajatsrivastav.dev).
// Preload the shortcut and proof-strip font without swapping after first paint.
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'optional' });
const mona = Mona_Sans({ variable: '--font-mona', subsets: ['latin'], axes: ['wdth'], display: 'swap' });

const siteUrl = process.env.SITE_URL || 'https://rajatsrivastav.dev';
const title = 'Rajat Srivastav · Full-Stack Developer (Next.js, Node, AWS)';
const description = "Full-stack developer and student at NST Rishihood × IIT Guwahati. I build with Next.js, Node and AWS, and contribute to CNCF's Kuadrant MCP Gateway.";

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: themeColors.dark },
    { media: '(prefers-color-scheme: light)', color: themeColors.light },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata('/', title, description),
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: { url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Rajat Srivastav', url: `${siteUrl}/`, jobTitle: 'Full-Stack Developer', sameAs: ['https://github.com/rajatrsrivastav', 'https://www.linkedin.com/in/rajatrsrivastav/'] },
    { '@type': 'WebSite', url: `${siteUrl}/`, name: 'Rajat Srivastav', author: { '@id': `${siteUrl}/#person` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${mona.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar projectLinks={projects.map(({ id, title }) => ({ id, title }))} />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
