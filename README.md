# Rajat Srivastav Portfolio

A Next.js App Router portfolio retaining the interactive portfolio sections, blog, and Dispatches CMS.

## Local development

Use Node.js 20.9 or newer. Set `ADMIN_PASSKEY` to a long random secret and `SITE_URL` to the site's origin. For local development, copy `.env.example` to `.env`, use `SITE_URL=http://localhost:3000`.

- `npm run dev` starts Next.js.
- `npm run lint` runs ESLint.
- `npm run typecheck` checks TypeScript.
- `npm run build` creates the production build.
- `npm start` serves the production build.

The CMS is at `/admin`. Sessions use a signed, HttpOnly, SameSite=Strict cookie with a seven-day lifetime. The public `GET /api/posts` returns published metadata. `GET /api/posts/[id]` returns a published article, and the authenticated `?all=true` endpoints retain full records for editing. Local and standalone Node runs use the JSON file in `data/posts.json` by default. Set `POSTS_FILE` to a persistent path when the host has a durable filesystem.

## GitHub activity

`/open-source` lists public pull requests and the contribution calendar. `/contributions` redirects there. Set a server-only `GITHUB_TOKEN` with public read access to refresh activity hourly. When the token is absent or GitHub is unavailable, the page uses the dated snapshot in `src/content/github-snapshot.json`.

## Draft autosave

The editor saves writing after an 800 ms pause, including incomplete drafts. It keeps pending changes in this browser for recovery after refresh and saves before returning to the list or logging out. Publish Post validates the required fields and makes the post public. Editing a published post saves a private revision; Publish Changes replaces the public version. Public API responses exclude these revisions.

## Vercel CMS storage

Vercel's function filesystem is ephemeral. For durable CMS data, configure an Upstash Redis database and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as server-only environment variables. The adapter stores the post collection under `portfolio:posts`; set `POSTS_REDIS_KEY` to customize it. A Vercel deployment without Redis serves the two bundled articles in read-only mode. CMS writes require durable storage and return a setup error until it is configured.

The app serves dynamic `/robots.txt`, `/sitemap.xml`, and `/rss.xml` routes. Markdown content is rendered as escaped text.
