// Regenerate the public snapshot before static export. The token is only
// available to this step, never to the client or the WebContainer.
import { writeFile } from "node:fs/promises";

const query = `{
  search(query:"is:public is:pr author:rajatrsrivastav -user:rajatrsrivastav sort:updated-desc",type:ISSUE,first:100){
    issueCount nodes{...on PullRequest{number state title createdAt mergedAt repository{nameWithOwner isPrivate}}}
  }
  user(login:"rajatrsrivastav"){
    contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount contributionLevel } } } }
    repositories(privacy:PUBLIC,ownerAffiliations:OWNER,isFork:false,first:100,orderBy:{field:STARGAZERS,direction:DESC}){
      totalCount nodes{name isPrivate stargazerCount forkCount primaryLanguage{name}}
    }
  }
}`;

async function request() {
  if (process.argv.includes("--from-gh")) {
    const { execFileSync } = await import("node:child_process");
    return JSON.parse(execFileSync("gh", ["api", "graphql", "-f", "query=" + query], { encoding: "utf8" }));
  }
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST", headers: { Authorization: "Bearer " + process.env.GITHUB_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({ query }), signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw Error("GitHub unavailable");
  return response.json();
}

try {
  const { data, errors } = await request();
  if (errors?.length || !data?.search?.nodes?.length || !data.user?.repositories?.nodes?.length) throw Error();
  const prs = data.search.nodes.map(({ repository, number, state, title, createdAt, mergedAt }) => {
    if (repository.isPrivate !== false || !Number.isInteger(number)) throw Error();
    return { repo: repository.nameWithOwner, number, state: state.toLowerCase(),
      title: title.replace(/[\p{Cc}\p{Cf}]/gu, " "), created: createdAt.slice(0, 10), merged: mergedAt?.slice(0, 10) ?? null };
  });
  const repos = data.user.repositories.nodes.map(repo => {
    if (repo.isPrivate !== false) throw Error();
    return { name: repo.name, stars: repo.stargazerCount, forks: repo.forkCount, language: repo.primaryLanguage?.name ?? null };
  });
  const snapshot = { date: new Date().toISOString().slice(0, 10), totalPRs: data.search.issueCount,
    totalRepos: data.user.repositories.totalCount, prs, repos };
  await writeFile("content/terminal-github.json", JSON.stringify(snapshot, null, 2) + "\n");
  if (!process.argv.includes("--from-gh")) {
    const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
    const days = data.user.contributionsCollection.contributionCalendar.weeks.flatMap(week =>
      week.contributionDays.map(day => [day.date, day.contributionCount, Math.max(0, levels.indexOf(day.contributionLevel))]));
    if (days.length >= 364) await writeFile("app/v2/activity.json", JSON.stringify({ capturedOn: snapshot.date, days }));
  }
  console.log("Updated public GitHub data", prs.length, repos.length);
} catch {
  console.warn("GitHub refresh failed. Keeping the dated public snapshot.");
  if (process.argv.includes("--from-gh")) process.exitCode = 1;
}
