# V2 verification and remaining inputs

The branch starts from main at b954bb3 and follows the supplied portfolio-v2-pack. The current implementation adds cmdk search, keyboard shortcuts, a reduced-motion-aware theme transition, project controls loaded on visibility, server-side data refreshes with fallbacks, and a next/og social image using licensed Geist and Instrument Serif fonts. Forty-two unused legacy source files and the unused smooth-scroll wrapper were removed. Writing and CMS behavior retain their existing tests.

## Acceptance results

| Brief item | Result |
| --- | --- |
| Mobile and desktop screenshots | Pass at 390 × 844 and 1440 × 900 in both themes. See the verification folder. |
| Visual pattern scan | Pass for the requested old-color, pill-navigation, blur, Inter and self-repository patterns in app and src. |
| Factual content | Supplied claims retained. Existing authored articles remain accessible. CLI recordings, additional PR impact notes and stage evidence are pending. |
| Kuadrant ledger | Pass. Exactly eight specified merged PRs, with server-side daily title refresh and committed fallback. |
| Résumé and project routes | HTTP 200 for all. Final résumé PDF awaits Rajat. |
| Links | All audited links pass except LinkedIn's HTTP 999 automated-access block. CI excludes that exact URL and checks the remainder. |
| Keyboard and accessibility | Six Playwright tests passed across both viewports, exercising seven public routes in each theme, cmdk, G sequences, T, theme persistence, ledger count and pipeline arrows. Axe WCAG 2.0, 2.1 and 2.2 scans report zero violations. |
| Production verification | Build, TypeScript, ESLint and all 33 blog/CMS tests pass. |
| Lighthouse | Mobile and desktop CI assertions pass using three runs per profile. Median performance and accessibility are 100 in both profiles. Mobile median LCP is 0.90 s and TBT is 50 ms. One mobile LCP sample reached 2.72 s. Desktop CLS is 0.0174, within the 0.02 target. |
| JavaScript budget | Fail. Initial external homepage scripts total 156,094 gzip bytes, above 90 KB. This includes the Next.js and React runtime. |
| Social image | Pass. Generated 1200 × 630 PNG with next/og, the requested typefaces and proof numerals. |
| Workflow | Browser, Lighthouse and lychee jobs added. Local equivalents were run. Hosted Actions execution requires a push/PR. |

## Inputs awaiting Rajat

- Final résumé PDF for the download route.
- Authentic CLI recordings in content/termrent-replay.ts.
- TripETA stage status and commit links, and the remaining PR impact notes.
- Confirmation of email, internship year and location. Existing email, general internship availability and India remain the current defaults.
- An X profile URL if that social link should appear.

Muted label colors are adjusted for contrast. The optional sound feature is omitted. The terminal exposes command syntax with an explicit pending-recording message. No simulated transfer output is presented as a recording.

Evidence is in [verification](verification/). Full Lighthouse JSON files retain representative runs. measurements.json contains all six samples and the measured initial script size.
