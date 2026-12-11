import type { Metadata } from 'next';
import { getGitHubActivity } from '../../lib/github';
import OpenSourcePage from '../../src/site-pages/OpenSourcePage';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Open source — Rajat Srivastav',
  description: 'Kuadrant MCP Gateway contributions, public pull requests, and GitHub activity by Rajat Srivastav.',
  alternates: { canonical: '/open-source' },
};

export default async function OpenSource() {
  return <OpenSourcePage activity={await getGitHubActivity()} />;
}
