import Link from "next/link";
import { isPublic, readPosts } from "../../lib/posts.js";
export const metadata = { title: "Writing · Rajat Srivastav" };
export default async function Page() {
  const posts = (await readPosts()).filter(isPublic);
  return (
    <main id="main-content" className="document">
      <h1>Writing</h1>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>
            <Link href={"/blog/" + post.slug}>{post.title}</Link>
          </h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </main>
  );
}
