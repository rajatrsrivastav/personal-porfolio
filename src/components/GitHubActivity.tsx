import { ArrowUpRight } from 'lucide-react';
import type { GitHubActivity, Pull, PullState } from '../../lib/github';
import { kuadrant } from '../content/portfolio';

const stateNames = { merged: 'Merged', open: 'Open', closed: 'Closed' };
const states = ['merged', 'open', 'closed'] as const;
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });
const numberFormat = new Intl.NumberFormat('en-GB');

export function PullList({ pulls, showRepo = true }: { pulls: Pull[]; showRepo?: boolean }) {
  if (!pulls.length) return <p className="oss-empty">No pull requests in this state.</p>;

  return (
    <ul className="oss-pulls">
      {pulls.map(pull => (
        <li key={pull.url}>
          <a href={pull.url}>
            <span className="oss-number">{showRepo && pull.repo + ' '}#{pull.number}</span>
            <span>{pull.title}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function FeaturedPulls({ pulls, heading: Heading = 'h2' }: { pulls: Pull[]; heading?: 'h2' | 'h3' }) {
  const gateway = pulls.filter(pull => pull.state === 'merged' && pull.repo.toLowerCase() === 'kuadrant/mcp-gateway');
  const featured = kuadrant.featured.map(({ number, title }) => gateway.find(pull => pull.number === number) ?? {
    number, title, repo: 'Kuadrant/mcp-gateway', url: `${kuadrant.url}/pull/${number}`, state: 'merged' as const,
  });

  return (
    <article className="oss-feature">
      <header>
        <Heading>{kuadrant.name} <span className="oss-label">(CNCF)</span></Heading>
        <p className="oss-meta">{kuadrant.mergedCount} merged PRs · {kuadrant.dateLabel}</p>
      </header>
      <PullList pulls={featured} showRepo={false} />
      <a className="portfolio-link" href={kuadrant.mergedPulls}>All merged Kuadrant pull requests <ArrowUpRight size={15} aria-hidden="true" /></a>
    </article>
  );
}

export function SnapshotNote({ snapshotOn }: { snapshotOn: GitHubActivity['snapshotOn'] }) {
  return snapshotOn && (
    <p className="oss-meta">GitHub snapshot from <time dateTime={snapshotOn}>{dateFormat.format(new Date(snapshotOn))}</time>.</p>
  );
}

export function ContributionCalendar({ days }: { days: GitHubActivity['days'] }) {
  if (!days.length) return null;

  const start = new Date(days[0][0]);
  const end = new Date(days[days.length - 1][0]);
  const weekday = start.getUTCDay();
  const total = days.reduce((sum, [, count]) => sum + count, 0);
  const columns = Math.ceil((days.length + weekday) / 7);

  return (
    <details className="about-activities oss-calendar">
      <summary>GitHub contribution calendar</summary>
      <figure>
        <figcaption>{numberFormat.format(total)} contributions from {dateFormat.format(start)} to {dateFormat.format(end)}.</figcaption>
        <svg viewBox={`0 0 ${columns * 13} 109`} aria-hidden="true" focusable="false">
          {days.map(([date, count, level], index) => {
            const x = Math.floor((index + weekday) / 7) * 13;
            const y = ((index + weekday) % 7) * 13 + 18;
            return (
              <g key={date}>
                {date.endsWith('-01') && index < days.length - 14 &&
                  <text x={x} y={11}>{monthFormat.format(new Date(date))}</text>}
                <rect x={x} y={y} width={10} height={10} rx={2} data-level={level}>
                  <title>{`${dateFormat.format(new Date(date))} · ${count} ${count === 1 ? 'contribution' : 'contributions'}`}</title>
                </rect>
              </g>
            );
          })}
        </svg>
        <div className="oss-calendar-legend" aria-hidden="true">
          Less {Array.from({ length: 5 }, (_, level) => <span key={level} data-level={level} />)} More
        </div>
      </figure>
    </details>
  );
}

export function PullFilters({ pulls }: { pulls: Pull[] }) {
  const grouped = Object.fromEntries(states.map(state => [state, pulls.filter(pull => pull.state === state)])) as Record<PullState, Pull[]>;

  return (
    <section className="oss-filter" aria-labelledby="pull-requests-title">
      <h2 className="portfolio-heading" id="pull-requests-title">Public pull requests</h2>
      <fieldset className="oss-filter-controls">
        <legend>Filter by state</legend>
        {states.map(state => (
          <label key={state}>
            <input id={`pull-filter-${state}`} type="radio" name="pull-state" defaultChecked={state === 'merged'} />
            {stateNames[state]} <span>{grouped[state].length}</span>
          </label>
        ))}
        <label>
          <input id="pull-filter-all" type="radio" name="pull-state" />
          All <span>{pulls.length}</span>
        </label>
      </fieldset>
      {states.map(state => (
        <section className={`oss-pull-group oss-pull-group-${state}`} key={state} aria-label={`${stateNames[state]} pull requests`}>
          <h3>{stateNames[state]} pull requests</h3>
          <PullList pulls={grouped[state]} />
        </section>
      ))}
    </section>
  );
}
