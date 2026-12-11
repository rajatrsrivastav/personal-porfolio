import PageTransition from '../../src/components/PageTransition';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { pageMetadata } from '../../lib/site-metadata';
import { getWriting } from '../../lib/writing';
import { WritingList } from '../../src/components/BlogSection';

export const metadata = pageMetadata(
  '/blog', 'Writing — Rajat Srivastav', 'Notes from building, debugging, and shipping software.',
);
export const revalidate = 300;

export default async function BlogArchive() {
  const posts = await getWriting();

  return (
    <PageTransition>
      <main id="main-content" tabIndex={-1} className="blog-page">
        <div className="portfolio-section portfolio-container writing-archive">
          <Link className="portfolio-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Home</Link>
          <h1 className="portfolio-heading">Writing</h1>
          <WritingList posts={posts} />
        </div>
      </main>
    </PageTransition>
  );
}
