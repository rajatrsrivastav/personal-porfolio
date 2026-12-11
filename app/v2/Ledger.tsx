const rows = [
  ["2026-09-07", 1478, "Decouple config sync from extension readiness", "fix"],
  [
    "2026-09-04",
    1433,
    "Add protocol.version span attribute to router and broker",
    "feat",
  ],
  ["2026-08-31", 1420, "Add rate limiting guide for MCP traffic", "docs"],
  ["2026-08-25", 1415, "Report build version in MCP serverInfo", "feat"],
  [
    "2026-08-24",
    1405,
    "Run final Alpine Dockerfile stages as non-root",
    "chore",
  ],
  ["2026-08-20", 1381, "Stop serving v1alpha1 APIs", "chore"],
  ["2026-08-18", 1380, "Bump Go toolchain to 1.26.5", "chore"],
  [
    "2026-06-24",
    938,
    "Support advanced MCPGatewayExtension configuration",
    "fix",
  ],
] as const;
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
      return [
        row[0],
        row[1],
        current.title.replace(/^[a-z]+(?:\([^)]*\))?:\s*/, ""),
        row[3],
      ] as const;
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
        <details key={number} open={index === 0}>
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
              <a
                href={"https://github.com/Kuadrant/mcp-gateway/pull/" + number}
              >
                Read pull request #{number}
              </a>
            </div>
          </div>
        </details>
      ))}
      <div className="ledger-foot">
        <span>8 merged · Jun–Sep 2026</span>
        <a href="https://github.com/Kuadrant/mcp-gateway/pulls?q=is%3Apr+is%3Amerged+author%3Arajatrsrivastav">
          All on GitHub
        </a>
      </div>
    </div>
  );
}
