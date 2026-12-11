import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Mona_Sans } from 'next/font/google';
import Navbar from '../src/components/Navbar';
import { themeColors, themeInitScript } from '../src/utils/theme';
import './globals.css';

// The same typeface as the Tapfolio card (card.rajatsrivastav.dev).
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'swap', preload: false });
const mona = Mona_Sans({ variable: '--font-mona', subsets: ['latin'], axes: ['wdth'], display: 'swap' });

const siteUrl = process.env.SITE_URL || 'https://rajatsrivastav.dev';
const title = 'Rajat Srivastav · Full-Stack Developer (Next.js, Node, AWS)';
const description = "Full-stack developer and student at NST Rishihood × IIT Guwahati. I build with Next.js, Node and AWS, and contribute to CNCF's Kuadrant MCP Gateway.";
const socialImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Rajat Srivastav, full-stack developer. rajatsrivastav.dev',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: themeColors.dark },
    { media: '(prefers-color-scheme: light)', color: themeColors.light },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', url: siteUrl, siteName: 'Rajat Srivastav', title, description, images: [socialImage],
  },
  twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  icons: { icon: '/favicon.ico' },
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
        <Navbar />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
