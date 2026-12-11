import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Markdown from "../components/Markdown";
import ArticleProgress from '../components/ArticleProgress';

const articleId = 'writing-article';

export default function BlogPostPage({ post: dispatch }) {
  return (
    <main id="main-content" tabIndex={-1} className="blog-page">
      <article className="blog-article" id={articleId}>
        <Link className="blog-back" href="/blog"><ArrowLeft size={15} /> All posts</Link>
        <header className="blog-article-header">
          <span className="blog-kicker font-mono">{dispatch.topic}</span>
          <p className="dispatch-meta font-mono">{dispatch.readTime}</p>
          <h1 className="font-serif">{dispatch.title}</h1>
          <p className="blog-deck">{dispatch.description}</p>
          <div className="dispatch-tags">
            {dispatch.tags.map((tag) => <span className="dispatch-tag font-mono" key={tag}>{tag}</span>)}
          </div>
        </header>
        <Markdown content={dispatch.content} article />
        <footer className="blog-article-footer">
          <p className="font-serif">More from the blog.</p>
          <Link className="blog-pill-link" href="/blog">View all posts <span aria-hidden="true">→</span></Link>
        </footer>
      </article>
      <ArticleProgress articleId={articleId} />
    </main>
  );
}
