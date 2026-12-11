# Rajat Srivastav Portfolio

A Next.js App Router portfolio retaining the interactive portfolio sections, blog, and Dispatches CMS.

## Local development

Use Node.js 20.9 or newer. Set `ADMIN_PASSKEY` to a long random secret and `SITE_URL` to the site's origin. For local development, copy `.env.example` to `.env`, use `SITE_URL=http://localhost:3000`.

- `npm run dev` starts Next.js.
- `npm run lint` runs ESLint.
- `npm run typecheck` checks TypeScript.
- `npm run build` creates the production build.
- `npm start` serves the production build.

The CMS is at `/admin`. Sessions use a signed, HttpOnly, SameSite=Strict cookie with a seven-day lifetime. CRUD routes live under `/api/posts`; public responses contain published posts only. Local and standalone Node runs use the JSON file in `data/posts.json` by default. Set `POSTS_FILE` to a persistent path when the host has a durable filesystem.

## Draft autosave

The editor saves writing after an 800 ms pause, including incomplete drafts. It keeps pending changes in this browser for recovery after refresh and saves before returning to the list or logging out. Publish Post validates the required fields and makes the post public. Editing a published post saves a private revision; Publish Changes replaces the public version. Public API responses exclude these revisions.

## Vercel CMS storage

Vercel's function filesystem is ephemeral. For durable CMS data, configure an Upstash Redis database and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as server-only environment variables. The adapter stores the post collection under `portfolio:posts`; set `POSTS_REDIS_KEY` to customize it. A Vercel deployment without Redis remains buildable, but CMS reads are empty and writes return a setup error instead of silently storing data that may disappear.

The app serves dynamic `/robots.txt`, `/sitemap.xml`, and `/rss.xml` routes. Markdown content is rendered as escaped text.

## V2 verification

Use Node.js 22.19 or newer for the release tools. After `npm ci` and `npm run build`, run `npm run test:blog`, `npm run typecheck`, and `npm run lint`.

Install Chromium with `npx playwright install chromium`, then run `npm run test:e2e`. The report includes light and dark screenshots at 390 px and 1440 px. Run `npm run test:lighthouse` and `LHCI_DEVICE=desktop npm run test:lighthouse` for the two performance profiles. Set `CHROME_PATH` if Chrome is outside its standard installation directory.

The GitHub workflow also checks rendered links with lychee. The precise LinkedIn profile URL is excluded because it returns HTTP 999 to automated requests. All other links remain checked.

`GITHUB_TOKEN` enables the server-only contribution-calendar refresh. Missing credentials and upstream errors use the committed activity snapshot. The merged Kuadrant ledger and npm package version refresh daily with safe fallbacks. `content/now.md` controls the current-work line. Recorded terminal output and TripETA evidence still need Rajat's input.
