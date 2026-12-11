# Portfolio audit

Audit date — 11 December 2026 (Asia/Kolkata). The repository baseline is `b954bb3`, the tip of `main` at kickoff. The worktree is based on committed code. The original checkout also contains local About and contact edits and an untracked contact route. Those changes are outside the baseline and outside this branch.

## Route and component inventory

| Route | Baseline implementation | Revamp concern |
| --- | --- | --- |
| `/` | Prerendered shell in `app/page.tsx` with a client component tree. HomeHero, AboutMe, CareerSection, CuratedWork, BlogSection, GithubSection, Skills, Navbar, FinalCta, ContactModal and FixedHangingDeadpool are composed here. | The initial HTML has the H1 and existing copy. Blog rows and GitHub activity depend on browser fetches. The whole section tree sits under a client boundary. |
| `/blog` | Prerendered route wrapping `src/site-pages/BlogPage.jsx` and the client `usePosts` hook. | The first HTML contains a shell. Public content and archive states hydrate later. |
| `/blog/[slug]` | Dynamic. Server reads the store for metadata and route existence. Client detail still uses the shared posts hook and client Markdown renderer. | Double data path. Render the published article on the server and preserve existing slugs, content and metadata. |
| `/contributions` | Prerendered shell wrapping the GitHub client section in full-page mode. | Move to server-backed `/open-source` and keep a redirect. |
| `/admin` | Client editor shell. Login, logout and verify endpoints use a signed session cookie. | Keep draft, revision, autosave and publication behavior. |
| `/api/posts`, `/api/posts/[id]` | Dynamic CRUD with public published-only reads. Public list projects records with full content. The admin path supports full and unpublished data with authorization. | Change the public list contract only after changing its consumers. |
| `/api/link-preview` | Dynamic link metadata route used in writing. | Keep the existing server-side helper and verify that server-rendered articles can use its data safely. |
| `/robots.txt`, `/sitemap.xml`, `/rss.xml` | Static robots excludes `/admin`. Dynamic sitemap lists Home, Writing and published posts. Dynamic RSS uses published posts. | Add Open source to the sitemap, provide meaningful modification dates and verify both article URLs. |
| `/resume` and not-found | No résumé route in the baseline. CTA links point to Drive. A framework not-found page is generated. | Preserve a working destination during the switch to a local PDF. Add a useful branded not-found page. |

## Data and dependencies

- Personal and project copy lives across components, metadata and images. The root layout currently exposes outdated claims in description, keywords, social metadata and Person structured data. About, Hero, CareerSection and Skills expose other claims flagged in the review. CuratedWork contains projects outside the confirmed list.
- `GithubSection.jsx` uses browser requests to the GitHub issues search API and a separate contribution calendar service. The reviewed “40” total counted results in multiple states. Any replacement must track states and distinguish the featured repository from wider activity.
- `lib/posts.js` uses the local seed outside Vercel and configured durable storage on Vercel. In a Vercel environment without storage configuration, current reads return an empty collection. The tracked seed contains one AirWatch post. Keep this storage layer out of the public skills inventory and retain its API behavior during the revamp.
- `app/layout.tsx` loads variable Mona Sans via `next/font` with a swap display policy. It also loads Google-hosted Caveat and jsDelivr Devicon CSS. The root SmoothScroll client wrapper uses Lenis. Homepage sections bring in Framer Motion, a calendar library, glass styles and Lucide. The client writing path uses React Markdown and GFM.
- The installed runtime is Next.js 16.4.6 using webpack for the dev/build scripts. Main project scripts are `dev`, `build`, `start`, `lint`, `typecheck`, `test:markdown` and `test:blog`. No checked-in GitHub Actions workflow, Playwright suite or Lighthouse CI configuration was present at the audited commit.

## Media and accessibility

| Asset | Stored bytes |
| --- | ---: |
| `public/og-image.png` | 445,467 |
| `public/favicon.ico` | 168,883 |
| `public/rajat-photo.jpg` | 353,709 |
| `public/rajat-animated.png` | 1,831,845 |
| `public/ossgrid.png` | 738,171 |
| `public/apna-hostel.png` | 448,966 |

The attached review reports undersized touch targets and text, color contrast and accessible-name mismatches, inconsistent navigation labels, and large optimized image requests for project cards. The real portrait currently renders on the back of a flip card. The app has a skip link and a prerendered single H1, which the revamp should retain. The audit establishes where current behavior comes from rather than treating reported symptoms as proof of a single cause.

## Supplied production measurements

These values were recorded in the attached review on 11 December 2026. The paths referenced for its raw reports and screenshots were unavailable with the supplied files. Fresh measurements, including differences in their conditions, are recorded in [the baseline directory](baseline/README.md).

| Review measurement | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 71 | 82 |
| Accessibility | 97 | 97 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| LCP | 10.1 s | 1.9 s |
| FCP | 1.7 s | 1.9 s |
| TBT | 140 ms | 0 ms |

The review identifies the H1 as the mobile LCP element and attributes much of its delay to rendering. The source has a prerenderable H1, a substantial client tree, external stylesheets and a post-hydration scroll wrapper. Measure these independently before assigning the total delay to one cause. The review reported about 1.3 MB of page transferred weight and about 76 KiB of unused JavaScript.

Sources include the supplied review, the revamp brief, repository commit `b954bb3` and the public site. [Production portfolio](https://rajatsrivastav.dev/)

## Independently verified sources

- The live public post list returned AirWatch and the Kubernetes learning-notes article, both with article bodies in the list response. Keep the deployed article slug `kubernetes-can-run-your-app-but-who-teaches-it-how-to-release-one`. [Captured metadata](baseline/live-posts.json)
- GitHub issue search restricted to author `rajatrsrivastav`, merged pull requests and `Kuadrant/mcp-gateway` returned eight results, including all five representative PRs. [Captured result](baseline/live-kuadrant.json)
- The TermRent README supports a local relay, QR pairing between devices, browser-side encryption and a resend after interruptions. The README also documents the trusted local-network assumption for default HTTP operation. [TermRent README](https://github.com/rajatrsrivastav/termrent#readme)
