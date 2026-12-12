import ExtLink from "../../components/ExtLink";
import { dates } from "../../content/site";
import rows from "../../content/kuadrant-prs.json";
import Reveal from "../../components/motion/Reveal";
async function getRows() {
  try {
    const response = await fetch(
      "https://api.github.com/search/issues?q=repo%3AKuadrant%2Fmcp-gateway+is%3Apr+is%3Amerged+author%3Arajatrsrivastav&per_page=100",
      {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(5000),
        headers: process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {},
      },
    );
    if (!response.ok) return rows;
    const data = await response.json();
    if (!Array.isArray(data.items) || data.incomplete_results) return rows;
    return rows.map((row) => {
      const current = data.items.find(
        (item) =>
          item.number === row[1] &&
          item.repository_url ===
            "https://api.github.com/repos/Kuadrant/mcp-gateway",
      );
      if (!current || typeof current.title !== "string") return row;
      const title = current.title
        .replace(/^[a-z]+(?:\([^)]*\))?:\s*/, "")
        .trim();
      return title.toLowerCase() === String(row[2]).toLowerCase()
        ? [row[0], row[1], title, row[3]]
        : row;
    });
  } catch {
    return rows;
  }
}
export default async function Ledger() {
  const verifiedRows = await getRows();
  return (
    <div className="ledger">
      {verifiedRows.map(([date, number, title, type], index) => (
        <Reveal key={number} order={index}>
          <details open={index === 0}>
            <summary className="lr">
              <time className="dt">{date}</time>
              <span className="no">#{number}</span>
              <span className="ti">{title}</span>
              <span className={"type " + type}>{type}</span>
              <span className="ch" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="lr-detail">
              <span />
              <div>
                {number === 1478 &&
                  "Config sync no longer waits on extension readiness, which removed a cross-namespace reconciliation deadlock in the controller. "}
                <ExtLink
                  href={
                    "https://github.com/Kuadrant/mcp-gateway/pull/" + number
                  }
                >
                  Read pull request #{number}
                </ExtLink>
              </div>
            </div>
          </details>
        </Reveal>
      ))}
      <div className="ledger-foot">
        <span>8 merged · 0 open · {dates.kuadrant}</span>
        <ExtLink href="https://github.com/Kuadrant/mcp-gateway/pulls?q=is%3Apr+is%3Amerged+author%3Arajatrsrivastav">
          All on GitHub
        </ExtLink>
      </div>
    </div>
  );
}
