import { ArrowUpRight, GitMerge } from 'lucide-react';
import { kuadrant } from '../content/portfolio';
import GithubSection from './GithubSection';

export default function OpenSource() {
  return (
    <section className="portfolio-section portfolio-container" id="activity" tabIndex={-1} aria-labelledby="open-source-title">
      <h2 className="portfolio-heading" id="open-source-title">Open source</h2>
      <article className="oss-feature">
        <header>
          <h3>{kuadrant.name} <span className="oss-label">(CNCF)</span></h3>
          <p className="oss-meta"><GitMerge size={18} aria-hidden="true" /> {kuadrant.mergedCount} merged PRs · {kuadrant.dateLabel}</p>
        </header>
        <ul className="oss-pulls" aria-label="Selected merged pull requests">
          {kuadrant.featured.map(pull => (
            <li key={pull.number}>
              <a href={`${kuadrant.url}/pull/${pull.number}`}>
                <span className="oss-number">#{pull.number}</span> {pull.title} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <a className="portfolio-link" href={kuadrant.mergedPulls}>All Kuadrant pull requests <ArrowUpRight size={15} aria-hidden="true" /></a>
      </article>
      <details className="about-activities">
        <summary>GitHub activity and other pull requests</summary>
        <GithubSection embedded />
      </details>
    </section>
  );
}
