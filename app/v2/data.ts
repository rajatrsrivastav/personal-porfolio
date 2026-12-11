import "server-only";
import fallbackActivity from "./activity.json";

export async function getActivity() {
  if (!process.env.GITHUB_TOKEN) return fallbackActivity;
  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query:
          '{user(login:"rajatrsrivastav"){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount contributionLevel}}}}}}',
      }),
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return fallbackActivity;
    const result = await response.json();
    const weeks =
      result.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!Array.isArray(weeks)) return fallbackActivity;
    const levels = [
      "NONE",
      "FIRST_QUARTILE",
      "SECOND_QUARTILE",
      "THIRD_QUARTILE",
      "FOURTH_QUARTILE",
    ];
    const days = weeks.flatMap((week) =>
      week.contributionDays.map((day) => [
        day.date,
        day.contributionCount,
        Math.max(0, levels.indexOf(day.contributionLevel)),
      ]),
    );
    return days.length
      ? { capturedOn: new Date().toISOString().slice(0, 10), days }
      : fallbackActivity;
  } catch {
    return fallbackActivity;
  }
}
export async function getTermRentVersion() {
  try {
    const response = await fetch("https://registry.npmjs.org/termrent/latest", {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return typeof data.version === "string" &&
      /^\d+\.\d+\.\d+/.test(data.version)
      ? data.version
      : null;
  } catch {
    return null;
  }
}
