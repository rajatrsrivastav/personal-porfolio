import Link from 'next/link';
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "../../../src/components/Markdown";
import { isPublic, readPosts } from "../../../lib/posts.js";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = (await readPosts()).find(
    (item) => item.slug === slug && isPublic(item),
  );
  if (!post) return { title: "Post not found — Field Notes" };
  return {
    title: `${post.title} — Rajat Srivastav`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = (await readPosts()).find(
    (post) => post.slug === slug && isPublic(post),
  );
  if (!post) notFound();
  return (
    <main id="main-content" className="document">
      <Link href="/blog">All writing</Link>
      <h1>{post.title}</h1>
      <Markdown content={post.content} />
    </main>
  );
}
