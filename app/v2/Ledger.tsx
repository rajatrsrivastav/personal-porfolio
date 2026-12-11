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
export default function Ledger() {
  return (
    <div className="ledger">
      {rows.map(([date, number, title, type], index) => (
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
