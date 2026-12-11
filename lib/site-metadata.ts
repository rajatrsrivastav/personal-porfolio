import type { Metadata } from 'next';

const siteName = 'Rajat Srivastav';
const image = {
  url: '/og-image.png',
  type: 'image/png',
  width: 1200,
  height: 630,
  alt: 'Rajat Srivastav, full-stack developer. rajatsrivastav.dev',
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName, title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
