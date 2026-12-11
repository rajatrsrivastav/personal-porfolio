import PageTransition from '../../src/components/PageTransition';
import { pageMetadata } from '../../lib/site-metadata';
import { getGitHubActivity } from '../../lib/github';
import OpenSourcePage from '../../src/site-pages/OpenSourcePage';

export const revalidate = 3600;

export const metadata = pageMetadata(
  '/open-source',
  'Open source — Rajat Srivastav',
  'Kuadrant MCP Gateway contributions, public pull requests, and GitHub activity by Rajat Srivastav.',
);

export default async function OpenSource() {
  const activity = await getGitHubActivity();
  return <PageTransition><OpenSourcePage activity={activity} /></PageTransition>;
}
