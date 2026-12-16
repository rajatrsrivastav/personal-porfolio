import Feed from "../blog/Feed";
import ExtLink from "../../components/ExtLink";
import { writing } from "../../content/writing";
import RuleDraw from "../../components/motion/RuleDraw";
export const metadata = { title: "Writing — Rajat Srivastav" };
export default function Writing() {
  return (
    <main id="main-content" className="writing-page">
      <header className="document">
        <h1 className="serif">Writing</h1>
        <p>Notes on things I built, broke and fixed.</p>
      </header>
      <Feed omit={writing.map(post=>post.archive)} />
      {writing.map((post) => (
        <article className="band writing-row" key={post.url}>
          <RuleDraw />
          <div>
            <h2>
              <ExtLink href={post.url}>{post.title}</ExtLink>
            </h2>
            <p>{post.summary}</p>
            <p className="mono">
              <a href={post.archive}>{post.source} · portfolio archive</a>
            </p>
          </div>
          <ExtLink
            aria-label={`Read ${post.title} on ${post.source} (opens in new tab)`}
            href={post.url}
          >
            ↗
          </ExtLink>
        </article>
      ))}
      <p className="document mono">
        More engineering notes coming as I build TripETA.
      </p>
    </main>
  );
}
