import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { getWriting } from '../../lib/writing';
import { WritingList } from '../../src/components/BlogSection';

export const metadata = { title: 'Writing — Rajat Srivastav', alternates: { canonical: '/blog' } };
export const revalidate = 300;

export default async function BlogArchive() {
  const posts = await getWriting();

  return (
    <main id="main-content" tabIndex={-1} className="blog-page">
      <div className="portfolio-section portfolio-container writing-archive">
        <Link className="portfolio-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Home</Link>
        <h1 className="portfolio-heading">Writing</h1>
        <WritingList posts={posts} />
      </div>
    </main>
  );
}
