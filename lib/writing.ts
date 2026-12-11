import { isPublic, publicPost, readPosts, sortPosts } from './posts.js';

export type WritingItem = {
  slug: string;
  title: string;
  topic: string;
  readTime: string;
  publishedAt?: string;
};

export async function getWriting(): Promise<WritingItem[] | null> {
  try {
    const posts = sortPosts((await readPosts()).filter(isPublic));
    return posts.map((post) => {
      const { slug, title, topic, content, publishedAt } = publicPost(post);
      const wordCount = content.match(/\S+/g)?.length ?? 0;
      const minutes = Math.max(1, Math.ceil(wordCount / 220));
      return { slug, title, topic, readTime: `${minutes} min read`, publishedAt };
    });
  } catch {
    return null;
  }
}
