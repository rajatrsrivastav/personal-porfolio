import 'server-only';

import { cache } from 'react';
import snapshot from '../src/content/github-snapshot.json';

export type PullState = 'merged' | 'open' | 'closed';
export type Pull = { number: number; title: string; repo: string; url: string; state: PullState };
type Day = [date: string, count: number, level: number];
export type GitHubActivity = {
  pulls: Pull[];
  days: Day[];
  snapshotOn: string | null;
};

type SearchItem = {
  number: number;
  title: string;
  html_url: string;
  state: 'open' | 'closed';
  pull_request: { merged_at: string | null };
};
type CalendarDay = { date: string; contributionCount: number; contributionLevel: keyof typeof levels };

const account = 'rajatrsrivastav';
const api = 'https://api.github.com';
const revalidate = 3600;
const levels = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const fallback: GitHubActivity = {
  pulls: snapshot.pulls as Pull[],
  days: snapshot.days as Day[],
  snapshotOn: snapshot.capturedOn,
};

async function github(path: string, token: string, body?: object) {
  const response = await fetch(api + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(4500),
    next: { revalidate },
  });
  if (!response.ok) throw new Error('GitHub request failed');
  return response.json();
}

async function fetchPulls(token: string): Promise<Pull[]> {
  const limit = 100; // GitHub search serves up to 1,000 results in pages of 100.
  const pulls = new Map<string, Pull>();
  for (let page = 1; page <= 10; page++) {
    const search = new URLSearchParams({
      q: `is:pr is:public author:${account}`, sort: 'created', order: 'desc',
      per_page: String(limit), page: String(page),
    });
    const result = await github(`/search/issues?${search}`, token);
    if (result.incomplete_results || !Number.isInteger(result.total_count) || result.total_count > limit * 10 || !Array.isArray(result.items)) {
      throw new Error('Incomplete GitHub pull request search');
    }

    for (const item of result.items as SearchItem[]) {
      const match = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/pull\/(\d+)$/.exec(item.html_url);
      if (!match || Number(match[2]) !== item.number || typeof item.title !== 'string' ||
        !['open', 'closed'].includes(item.state) || !(item.pull_request?.merged_at === null || typeof item.pull_request?.merged_at === 'string')) {
        throw new Error('Invalid GitHub pull request');
      }
      pulls.set(item.html_url, {
        number: item.number, title: item.title, repo: match[1], url: item.html_url,
        state: item.pull_request.merged_at ? 'merged' : item.state,
      });
    }
    if (pulls.size === result.total_count) return [...pulls.values()];
    if (result.items.length < limit) break;
  }
  throw new Error('Incomplete GitHub pull request search');
}

async function fetchCalendar(token: string): Promise<Day[]> {
  const result = await github('/graphql', token, {
    query: `query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            weeks { contributionDays { date contributionCount contributionLevel } }
          }
        }
      }
    }`,
    variables: { login: account },
  });
  const weeks = result.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (result.errors?.length || !Array.isArray(weeks) || !weeks.length) throw new Error('GitHub calendar is unavailable');
  const days = weeks.flatMap(week => week.contributionDays as CalendarDay[]);
  return days.map(day => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isInteger(day.contributionCount) ||
      day.contributionCount < 0 || !Object.hasOwn(levels, day.contributionLevel)) {
      throw new Error('Invalid GitHub calendar day');
    }
    return [day.date, day.contributionCount, levels[day.contributionLevel]];
  });
}

export const getGitHubActivity = cache(async (): Promise<GitHubActivity> => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return fallback;

  try {
    const [pulls, days] = await Promise.all([fetchPulls(token), fetchCalendar(token)]);
    return { pulls, days, snapshotOn: null };
  } catch {
    return fallback;
  }
});
