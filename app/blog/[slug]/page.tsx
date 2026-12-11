import PageTransition from '../../../src/components/PageTransition';
import type { Metadata } from 'next';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import BlogPostPage from '../../../src/site-pages/BlogPostPage';
import { pageMetadata } from '../../../lib/site-metadata';
import { isPublic, publicPost, readPosts } from '../../../lib/posts.js';

export const dynamic = 'force-dynamic';

const findPost = cache(async (slug: string) => {
  const post = (await readPosts()).find(item => item.slug === slug && isPublic(item));
  return post ? publicPost(post) : null;
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) return { title: 'Post not found — Field Notes' };
  return pageMetadata(`/blog/${post.slug}`, `${post.title} — Rajat Srivastav`, post.excerpt, 'article');
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) notFound();
  return <PageTransition><BlogPostPage post={post} /></PageTransition>;
}
