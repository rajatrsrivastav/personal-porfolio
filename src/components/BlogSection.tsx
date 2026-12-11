import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { WritingItem } from '../../lib/writing';

const formatDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function WritingList({ posts }: { posts: WritingItem[] | null }) {
  if (!posts) return <p>Writing is temporarily unavailable.</p>;
  if (!posts.length) return <p>No articles published yet.</p>;

  return (
    <ul className="writing-list">
      {posts.map(post => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="writing-row">
            <div>
              <strong>{post.title}</strong>
              <div className="writing-meta">
                <span>{post.topic === 'AWS' ? 'AirWatch · AWS Builder Center' : post.topic}</span>
                <span>{post.readTime}</span>
                {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate.format(new Date(post.publishedAt))}</time>}
              </div>
            </div>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function BlogSection({ posts }: { posts: WritingItem[] | null }) {
  return (
    <section className="portfolio-section portfolio-container" id="blog" tabIndex={-1} aria-labelledby="blog-title">
      <div className="writing-header">
        <h2 className="portfolio-heading" id="blog-title">Writing</h2>
        <Link className="portfolio-link" href="/blog">All posts <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      <WritingList posts={posts} />
    </section>
  );
}
