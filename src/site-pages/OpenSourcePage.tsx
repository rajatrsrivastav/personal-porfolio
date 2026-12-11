import type { GitHubActivity } from '../../lib/github';
import { ContributionCalendar, FeaturedPulls, PullFilters, SnapshotNote } from '../components/GitHubActivity';
import { githubUrl } from '../content/links';

export default function OpenSourcePage({ activity }: { activity: GitHubActivity }) {
  return (
    <main id="main-content" tabIndex={-1} className="portfolio-section portfolio-container oss-page">
      <header>
        <h1 className="portfolio-heading">Open source</h1>
        <SnapshotNote snapshotOn={activity.snapshotOn} />
        <a className="portfolio-link" href={githubUrl}>GitHub profile</a>
      </header>
      <FeaturedPulls pulls={activity.pulls} />
      <ContributionCalendar days={activity.days} />
      <PullFilters pulls={activity.pulls} />
    </main>
  );
}
