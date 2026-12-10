# Baseline measurements

Measured 11 December 2026 IST before revamp changes. Build data uses the clean committed source at `b954bb3`. Lighthouse sampled the live homepage, whose deployed revision was not identified from the response. Keep the two measurement sources distinct when comparing the preview.

## Lighthouse on the live homepage

One run per form factor using Lighthouse 13.8.0, headless Chrome 158 and simulated throttling. Mobile used the default preset. Desktop used `--preset=desktop`. Neither run produced a Lighthouse warning.

| Measurement | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 98 | 100 |
| Accessibility | 97 | 97 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 1.44 s | 0.36 s |
| LCP | 1.44 s | 0.36 s |
| TBT | 104.63 ms | 0 ms |
| CLS | 0 | 0 |
| Total byte weight audit | 1,389,251 B | 1,364,259 B |
| Successful request transfer | 1,220,407 B | 1,195,435 B |
| Successful script request transfer | 241,250 B | 241,177 B |

The new LCP samples differ substantially from the prior review's 10.1s mobile and 1.9s desktop. No app changes were made between kickoff and these measurements. Keep both sets as observations, and collect repeated preview measurements under consistent conditions. The Lighthouse results are lab samples. They do not establish field INP.

Color contrast and accessible-name mismatches still failed in both runs. The Devicon font alone transferred approximately 700 KB on mobile. The successful script and total transfer counts still exceed the requested budgets.

The [mobile](lighthouse-mobile.json) and [desktop](lighthouse-desktop.json) records retain measured values, throttling settings, resource totals and failed accessibility audit IDs extracted from the Lighthouse results. The [audit](../AUDIT.md) records the supplied review figures separately.

## Production build and bundle analysis

`npm run build` passed, including the Next.js TypeScript check. The [build log](build.txt) records the static and dynamic routes. The baseline also passed `npm run lint` and all 33 tests in `npm run test:blog`. The test fixtures use loopback HTTP.

A second production webpack build ran the matching `@next/bundle-analyzer` in JSON mode through a temporary config wrapper. The [homepage chunk inventory](bundle-home.json) measures unique external scripts emitted in the prerendered homepage, excluding the legacy `nomodule` polyfill. The total is **232,780 gzip bytes**. It excludes inline HTML payloads and chunks loaded later. Live transferred script bytes use Lighthouse's network accounting and are reported separately above.

| Homepage chunk inputs | Gzip bytes |
| --- | ---: |
| Next.js shared runtime | 67,102 |
| React DOM client | 63,909 |
| Motion, React Activity Calendar and shared UI imports | 56,597 |
| Shared chunk with Formspree, Stripe dependencies and icons | 15,323 |
| Homepage application entry | 14,605 |
| Lenis | 5,402 |
| Other modern homepage scripts | 9,842 |

The two largest standard runtime chunks already account for 131,011 gzip bytes in this configuration. Verify the preview's actual compression and measure shared costs after reducing client boundaries. Treat the 120 KB gzip target as an open budget until an equivalent production measurement passes.

To recreate the build data, check out the baseline revision, install the lockfile dependencies and run `npm run build`. In a disposable copy, temporarily wrap the webpack config with `@next/bundle-analyzer@16.4.6`, set `analyzerMode: 'json'` and `openAnalyzer: false`, and run the same build. Cross-reference `.next/analyze/client.json` with the unique external script URLs in `.next/server/app/index.html`. Lighthouse reproduction uses `lighthouse https://rajatsrivastav.dev/ --output=json` and the same command with `--preset=desktop`.
