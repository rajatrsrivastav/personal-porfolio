import type { Metadata } from 'next';
import { Mona_Sans } from 'next/font/google';
import SmoothScroll from './SmoothScroll';
import './globals.css';

// The same typeface as the Tapfolio card (card.rajatsrivastav.dev).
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
  return <html lang="en" className={mona.variable}><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap" rel="stylesheet" /></head><body><SmoothScroll>{children}</SmoothScroll><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></body></html>;
}
