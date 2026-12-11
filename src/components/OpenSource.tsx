import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { GitHubActivity } from '../../lib/github';
import { ContributionCalendar, FeaturedPulls, PullList, SnapshotNote } from './GitHubActivity';

export default function OpenSource({ activity }: { activity: GitHubActivity }) {
  const merged = activity.pulls.filter(pull => pull.state === 'merged');
  const open = activity.pulls.filter(pull => pull.state === 'open');
  const closed = activity.pulls.filter(pull => pull.state === 'closed');
  const other = merged.filter(pull => pull.repo.toLowerCase() !== 'kuadrant/mcp-gateway').slice(0, 4);

  return (
    <section className="portfolio-section portfolio-container" id="activity" tabIndex={-1} aria-labelledby="open-source-title">
      <h2 className="portfolio-heading" id="open-source-title">Open source</h2>
      <FeaturedPulls pulls={activity.pulls} heading="h3" />
      <div className="oss-overview">
        <h3>Other merged pull requests</h3>
        <PullList pulls={other} />
        <p className="oss-meta">Across public repositories · Merged {merged.length} · Open {open.length} · Closed {closed.length}</p>
        <SnapshotNote snapshotOn={activity.snapshotOn} />
        <details className="about-activities">
          <summary>Show open and closed pull requests</summary>
          <h4>Open pull requests</h4>
          <PullList pulls={open.slice(0, 2)} />
          <h4>Closed without merging</h4>
          <PullList pulls={closed.slice(0, 2)} />
        </details>
        <Link className="portfolio-link" href="/open-source">Browse all pull requests <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      <ContributionCalendar days={activity.days} />
    </section>
  );
}
