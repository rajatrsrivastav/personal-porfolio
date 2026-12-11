# V3 rectification and verification

| Brief §B | Result | Source |
| --- | --- | --- |
| 1 Hero heading | Fixed | app/page.tsx |
| 2 Eyebrow | Fixed | app/page.tsx |
| 3 Hero lede | Fixed | app/page.tsx |
| 4 Focus row | Fixed | app/page.tsx |
| 5 Availability | Fixed. Unconfirmed date omitted. | app/page.tsx |
| 6 Stack | Fixed | app/page.tsx |
| 7 Resume CTA | Fixed | app/page.tsx |
| 8 Resume naming | Fixed | app/layout.tsx, app/resume/page.tsx, app/v2/Tools.tsx |
| 9 Benchmark | Fixed | app/page.tsx |
| 10 Microcopy | Fixed | app/page.tsx |
| 11 CLI preview | Fixed with interactive descriptions of the documented commands. Captured output requires a recording. | content/termrent-replay.ts, app/v2/InteractiveDemos.tsx |
| 12 Pipeline stage status | Fixed. Each defaults to Planned. | content/tripeta-stages.ts |
| 13 Ledger title | Fixed. Full title wraps on both viewports. | content/kuadrant-prs.json, app/v2/Ledger.tsx |
| 14 Contribution calendar | Fixed. Server-rendered SVG with daily refresh and a cached fallback. | app/v2/Activity.tsx, app/v2/data.ts |
| 15 Contact clock | Fixed | app/page.tsx, app/v2/Islands.tsx |
| 16 Contact email and copy | Fixed. Retains the existing public address. | content/site.ts, app/page.tsx |
| 17 Footer | Fixed. Address and confirmed profile links appear in the contact block. | app/page.tsx |
| 18 Skills and Record | Fixed | content/site.ts, components/PortfolioRecord.tsx |
| 19 Resume page | Fixed. A PDF download appears only when its file exists. | app/resume/page.tsx |
| 20 Writing page | Fixed. Original publication date and reading time omitted until verified. | app/writing/page.tsx, content/writing.ts |
| 21 Education placement | Fixed. Follows Selected work. | app/page.tsx, components/PortfolioRecord.tsx |

Scroll reveals preserve readable HTML before hydration and run once as rows enter the viewport. Desktop shows the scroll rail. Reduced motion disables the reveal transforms and the rail. The ledger uses native disclosure and CSS height animation in browsers that support it.

## Open inputs

- Confirm the public email, May 2027 availability, CGPA preference and X profile URL.
- Supply the TermRent CLI capture and verified TripETA stage statuses with commit URLs.
- Confirm the AWS Builder Center publish date and reading time. The portfolio archive has its own values, and the upstream page did not expose them during verification.
- Add the approved PDF at public/rajat-srivastav-resume.pdf.

## Verification

- Build, lint, TypeScript and 33 blog and CMS tests passed.
- Eight Chromium Playwright tests passed at 390 × 844 and 1440 × 900. Public pages passed the configured axe checks in both themes. All seven requested routes returned HTTP 200.
- The Resume print output is one A4 page. The downloadable resume uses the separate approved PDF when supplied.
- All three mobile Lighthouse samples scored 100 for performance, accessibility and SEO, with CLS 0 and LCP between 904 and 908 ms. The existing CI assertions passed.
- The requested source scans are in [scans.txt](v3-verification/scans.txt). The strict banned-term scan matches the existing server-side CMS storage integration. Those identifiers are required for the CMS storage connection. The published article archive was retained.
- Screenshots and Lighthouse measurements are in [v3-verification](v3-verification/).
