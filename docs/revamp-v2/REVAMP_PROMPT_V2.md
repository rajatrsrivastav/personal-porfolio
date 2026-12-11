# REVAMP_PROMPT_V2 — rajatsrivastav.dev

Paste this whole file into Codex / Cursor in the portfolio repo, and attach these images:
`rajat-v2-concept.png` (light, full page), `rajat-v2-concept-dark.png`, `reference-board.png`, and `refs/*-fold.png`.
A working HTML/CSS version of the target is in `concept/index.html`. Port its tokens and layout and treat it as the spec.

You are a senior design engineer. The last revamp came out as a generic dark Tailwind template. This pass replaces the visual system completely. Do not "restyle" the old components. Delete them and rebuild against the concept. Keep Next.js (App Router) + Tailwind + Vercel.

---

## 0. Ground rules

1. **Honesty is a hard constraint.** Use only the facts in §4.9. Never add a skill, metric, date, logo or claim that is not listed there. If a component needs data you don't have (e.g. PR descriptions), fetch it from GitHub at build time or leave a `TODO(rajat)` comment. Do not make anything up.
2. **The concept image is the visual bar.** If a section doesn't look like it belongs next to `rajat-v2-concept.png`, it isn't done.
3. **Never copy a single reference site.** §2 lists what to take from each. Don't reuse their copy, illustrations, logos, layouts or code.
4. Work in small commits, one section per commit, with clear messages. No backdating.

---

## 1. Anti-slop ban list (delete all of these, then grep to prove they're gone)

| # | Pattern on the current site | Replace with |
|---|---|---|
| B1 | Floating rounded **pill navbar** with ~10 items (Home, About, Experience, Projects, Open Source, Skills, Writing, Contact…) | Flat 60px top bar inside the frame: monogram + name on the left; `Work · Open source · Writing · Résumé`, a theme icon button and a `⌘K` kbd on the right. Everything else goes in ⌘K. |
| B2 | Cold blue-black background `#0a0a0c` / `zinc-950` | Warm paper `#FAF9F6` (light is the default) and warm obsidian `#0C0C0B` (dark). |
| B3 | Indigo/periwinkle accent `#7c9cff` (buttons, links, focus rings, gradients) | One signal colour, `#E5452B` (dark: `#FF5A3C`), used **only** for: the monogram corner square, the status square, the full stop in the H1, the active pipeline stage ring, `fix` badges and today's heatmap cell. Links are ink with a hairline underline. |
| B4 | Green-dot **"Open to SDE / full-stack internships"** pill | A `Status` row in the hero title block, with a 7px square signal mark. |
| B5 | **4 boxy stat cards** under the hero | A single hairline "proof row": 4 cells split by 1px vertical rules, serif numerals, no card backgrounds, no radius. |
| B6 | Inter-only typography | Geist (UI/body), Instrument Serif italic (accent words + numerals only), Geist Mono (labels, metadata, code). |
| B7 | `rounded-xl border border-white/10 bg-zinc-900` **card soup** on every section | Hairline rules (`1px var(--rule)`) and typographic grids. The only rounded surfaces allowed are the terminal, the pipeline panel, buttons and kbds. |
| B8 | 6-box **Skills pill grid** (Languages / Frontend / Backend / Data / Cloud & DevOps / Testing) | A two-column typographic Skills index: mono category on the left, items separated by `/` on the right, a hairline under each row. No pills, no icons. |
| B9 | "Other merged pull requests" listing `personal-porfolio #1` and other self-PRs or dependency bumps on his own repos | The Kuadrant ledger (§4.4). Exclude any PR where `repo.owner == rajatrsrivastav`. |
| B10 | Glow blobs, gradient text, glassmorphism `backdrop-blur` cards, grain overlays, animated gradient borders, "✨" emoji headings | Nothing. The texture comes from the hatch gutters and the dot grid. |
| B11 | Icon-font skill logos and coloured social icons | Text links. Monochrome 14px SVGs only where they help (GitHub/LinkedIn/X in the footer), with no external-arrow clutter. |
| B12 | Section titles like "Featured Projects", "My Skills", "Get In Touch" | `§ 01` mono labels + a short Geist title with one italic serif word ("Selected *work*", "Kuadrant *ledger*", "Skills *& record*"). |

Acceptance: `rg -n "7c9cff|0a0a0c|rounded-full.*nav|backdrop-blur|bg-zinc-9|border-white/10|Inter\b|personal-porfolio" src app components` returns nothing.

---

## 2. Visual reference guide

All 4 references were picked because they're memorable for one idea, not for looking like a template. Take that one idea only.

| Ref | Site / X signal | TAKE | DO NOT COPY |
|---|---|---|---|
| `refs/rauno-fold.png` | rauno.me (Rauno Freiberg, Vercel). "New portfolio" post, 523 likes / 29.7K views (23 Jul 2025). His Oct 2026 "send me links" review thread got 681 likes / 140K views. | Confidence through typography alone: one huge sans statement, extreme negative space, a single loud accent used once. The `+` crosshair. | The yellow circle, horizontal sheet carousel, his indent rhythm. |
| `refs/andreas-fold.png` | andreas.vision (Andreas Kruszakin). "My new portfolio is live!", 273 likes / 7K views (15 Oct 2026). | Instrument-Serif-style **italic display words** mixed with a clean sans, and the idea that texture can be pixel/dither (we use a dot grid). | The blue pixel-sky background, pill nav, "Book a call" CTA. |
| `refs/maxleiter-fold.png` | maxleiter.com (Max Leiter, co-creator of v0). | Engineer-native UI: mono metadata, dates in tabular figures, `writing/` and `projects/` as file-like lists, a live clock in the top bar. That's our ledger and title block. | Desktop folder icons and the OS metaphor. Rauno told him slow view transitions clash with a speed-obsessed UI, so keep ours ≤ 250 ms. |
| `refs/chanhdai-fold.png` | chanhdai.com (Chánh Đại, design engineer, shadcn ecosystem). His React Wheel Picker post got 420 likes / 36.5K views. Devs openly clone his layout ("using chanhdai template?"), so we must NOT look like it. | Architectural hairline rails, a measured frame, crosshair intersections, a GitHub heatmap as social proof. | The 768px single column, isometric logo drawing, handwritten annotations, cursor-follow/sound gimmicks. Our frame is 1056px with a 12-col-style asymmetric grid and a title block, which is a different composition. |

Also checked, not used as primary: `ahiakwojohn.com` (fullstack dev, "built and launched my new portfolio", 265 likes / 5.8K views). It's a good warm-paper + giant-serif-name example and confirms light editorial works for engineers too. `alimdesigner.com` (1,122 likes, 3D card carousel) is too designer-centric for an SDE.

**Rauno's public portfolio-review feedback (Oct 2026) turned into rules for us:**
- Broken links get you rejected → link checker in CI (§5).
- "Sluggish view transitions are counter to a utility design language" → ≤ 250 ms, reduced motion respected.
- "Your ⌘K label is broken" → ⌘K must work on day one, with Ctrl+K on non-Mac.
- "Serif takes effort to read… 13px makes it worse" → serif ONLY at ≥ 34px. Never for body.
- "Why spawn projects in a modal vs a new route? I can't ⌘Click" → every project is a real route (`/work/termrent`) and a real `<a>`.
- "Build a /resume page" → `/resume` route (§4.8).
- "Kill color on social icons" → monochrome.
- "Don't block my intent" → no intro screen, no scroll-jacking, no preloader.

**Target:** `rajat-v2-concept.png` = the light default; `rajat-v2-concept-dark.png` = dark. Match the spacing, rules, type scale and the hero title block closely. The heatmap and clock in the concept use placeholder data; wire them to real data.

---

## 3. Design tokens and the architectural grid

### 3.1 Colour (CSS variables in `app/globals.css`, exposed to Tailwind as `paper`, `ink`, `rule`…)

| Token | Light (default) | Dark |
|---|---|---|
| `--paper` | `#FAF9F6` | `#0C0C0B` |
| `--paper-2` (expanded row, hover) | `#F3F1EC` | `#141412` |
| `--ink` | `#1A1917` | `#EDEAE3` |
| `--ink-2` (body copy) | `#55524C` | `#A29E95` |
| `--ink-3` (labels, meta) | `#8C887F` | `#6E6A62` |
| `--rule` | `#E4E1DA` | `#24231F` |
| `--rule-strong` (frame, top bar) | `#CFCBC2` | `#34322D` |
| `--hatch` | `rgba(26,25,23,.075)` | `rgba(237,234,227,.06)` |
| `--signal` | `#E5452B` | `#FF5A3C` |
| `--signal-ink` (signal text on paper) | `#B8321C` | `#FF7A61` |
| `--term-bg` / `--term-fg` / `--term-dim` | `#161513` / `#ECE9E2` / `#8E8A81` | `#050505` / same / same |

Contrast: `--ink-2` on `--paper` ≥ 7:1 and `--ink-3` ≥ 3.5:1. Use `--ink-3` only for labels ≥ 11px uppercase mono, never for sentences.

### 3.2 Type (`next/font/google`: `Geist`, `Geist_Mono`, `Instrument_Serif` with `style: ['normal','italic']`; `display: 'swap'`, only the weights listed)

| Role | Font | Size / line-height | Weight | Tracking |
|---|---|---|---|---|
| H1 | Geist | 68px / 1.0 (mobile 44px) | 500 | -0.045em |
| H1 accent words | Instrument Serif italic | 1.1em of H1 | 400 | -0.025em |
| H2 | Geist + one serif italic word at 1.12em | 34px / 1 (mobile 28px) | 500 | -0.035em |
| H3 (project name) | Geist | 22px | 500 | -0.025em |
| Body / lede | Geist | 17px / 1.6 (body 15px / 1.6) | 400 | -0.005em |
| Numerals (proof row, project index) | Instrument Serif | 46px and 40px | 400 | -0.02em |
| Labels | Geist Mono, UPPERCASE | 11px / 1 | 500 | +0.08em |
| Meta, ledger, terminal | Geist Mono, `tnum` + `zero` | 12–13px | 400–500 | 0 |

Rule: the serif never goes below 34px and never sets a full sentence, except the one footer line.

### 3.3 Frame, gutters, crosshairs
```css
--frame: 1056px;            /* content frame; mobile: 100% - 32px */
--pad: 48px;                /* inner padding; mobile 20px */
--label-col: 136px;         /* left index column used by every section */

.frame { width: var(--frame); margin-inline: auto; position: relative;
  border-inline: 1px solid var(--rule-strong); }

/* 28px diagonal-hatch bands hugging both rails, full page height */
body { position: relative; overflow-x: clip; }
body::before, body::after { content:""; position:absolute; top:0; bottom:0; width:28px; pointer-events:none;
  background: repeating-linear-gradient(-45deg, var(--hatch) 0 1px, transparent 1px 7px); }
body::before { left: calc(50% - var(--frame)/2 - 28px); border-left: 1px solid var(--rule); }
body::after  { left: calc(50% + var(--frame)/2);        border-right: 1px solid var(--rule); }

/* every section is a "band": strong top rule, a viewport-wide faint rule, and + crosshairs on the rails */
.band { position: relative; border-top: 1px solid var(--rule-strong); }
.band::before, .band::after { content:"+"; position:absolute; top:-12px; width:24px; text-align:center;
  font: 300 18px/1 var(--font-mono); color: var(--ink-3); }
.band::before { left:-12px } .band::after { right:-12px }
.band > .full-rule { position:absolute; top:-1px; border-top:1px solid var(--rule); pointer-events:none;
  left: calc((100vw - var(--frame)) / -2); right: calc((100vw - var(--frame)) / -2); }
```
Hide the gutters below 1140px wide. On mobile the frame keeps its rails, but the hatch is replaced by a 12px dot-grid strip at the top of each band.
Dot texture (title block, OG image): `radial-gradient(circle at 1px 1px, var(--ink-3) .7px, transparent 1px) 0 0 / 8px 8px` at 55% opacity.

### 3.4 Spacing, radius, elevation
- 4px base. Section head padding `56px top / 28px bottom`. Rows `15–16px` vertical. Hero `72px top / 56px bottom`.
- Radius: buttons 7px, kbd 4px, tags 3px, terminal and pipeline panel 10px. Everything else is square.
- Shadow: only the terminal (`0 18px 40px -24px rgba(26,25,23,.45)`). No other shadows.
- Every section uses the same left `--label-col` (136px). Labels, project indices and ledger dates all sit in it. This shared column is what makes it feel "designed".

---

## 4. Section blueprint (match `concept/index.html`)

### 4.1 Top bar (`<header>`, 60px, sticky, `backdrop` = solid `--paper` at 92% only after scroll)
- Left: 26px square monogram `RS` (1px ink border, Geist Mono 11px, a 6px signal square at bottom-right) + `Rajat Srivastav` (15px/500).
- Right: `Work`, `Open source`, `Writing`, `Résumé` (14px, `--ink-2`, current = `--ink`), a 30px theme icon button, and a `⌘K` kbd that is a real button. Mobile: monogram + ⌘K + theme only; links move into ⌘K.

### 4.2 Hero (grid `1fr 312px`, divided by a 1px rule)
- Eyebrow (mono label): `Index · 2026 —— Software engineer · India`.
- H1: `Full-stack engineer who ships` *`to production`* `and` *`upstream`* + signal `.`
- Lede (max 560px): "I build payment flows, CLIs and data pipelines. Studying at **Newton School of Technology, Rishihood University** and **IIT Guwahati**. Previously full-stack intern at **Safcurl**; 8 merged PRs in **Kuadrant MCP Gateway** (CNCF); founder of **OSS Grid**."
- CTAs: solid ink `Read résumé [R]` → `/resume`; ghost `Copy email [C]` (copies the address, shows an inline `Copied` swap for 1.6s, no toast library).
- **Title block** (right column, like an engineering drawing): numbered rows `01–05`, each with a mono label + value:
  `Status` (signal square + "Looking for SDE / full-stack internships, 2027"), `Local time` (live `HH:MM` in Asia/Kolkata, Geist Mono 26px + "IST · UTC+5:30"; render server-side and update on the client each minute with no layout shift), `Education`, `Now` ("Rebuilding TripETA in public, one commit at a time"; driven by `content/now.md`), `Stack` ("TypeScript · Next.js · Node / PostgreSQL · Docker · Terraform").
- **Proof row** (`.band`, 4 cells): `8 PRs` "merged in Kuadrant MCP Gateway, a CNCF project" · `5 mo` "full-stack intern at Safcurl, Apr–Aug 2026" · `~13M rows` "NYC taxi trips ingested by the TripETA pipeline" · `33→52 MiB/s` "TermRent JS-fallback transfer, 64 MiB benchmark". Each cell links to its proof (PR list, résumé, TripETA repo, TermRent README benchmark table).

### 4.3 § 01 Selected work
Each project is a 3-column article: `136px index (serif 40px "01")` | `body` | `demo` (`1fr 1.08fr`), with a hairline between projects. Each title links to `/work/<slug>`. Body = name + mono tag, a 2-sentence "what", a `dl` of 3 facts (mono uppercase dt, 84px), and text links with ` ↗`.

**01 TermRent — interactive micro-terminal (the signature moment).**
- Tag `npm · v1.1.0` (read the version from the npm registry at build time).
- Facts: Crypto "AES-GCM per 256 KiB chunk; key stays in the URL fragment" · Resume "Reload a phone mid-transfer; it rejoins and continues" · Tests "Playwright E2E on Chromium, Firefox, WebKit in CI".
- Terminal: dark warm panel even in light mode. Command chips use the **real CLI**: `npx termrent`, `--join`, `--send ./archive.tar` (from the README; there are no `send`/`recv` subcommands, so don't invent them). Clicking a chip types the command (28 ms/char) and then streams its scripted output lines (60 ms/line): room join, offer, `chunks 256 × 256 KiB · AES-GCM`, an ASCII progress bar, `✓ verified sha-256 …`. Output scripts live in `content/termrent-replay.ts`, taken from real CLI output Rajat pastes in (`TODO(rajat): paste real output`).
- It must be labelled **"Recorded replay, not a live relay"** + a `↻ replay` button. It's keyboard operable (chips are buttons, Enter runs, Esc stops). Reduced motion → render the final output instantly. `aria-live="polite"` on the output.

**02 TripETA — interactive pipeline topology. Tag `In progress` (signal outline).**
- Facts: Gate "Promote only if MAE improves ≥0.25 min and p95 < 10 ms" · Deploy "Approval-gated blue-green via GitHub Actions" · Log "Decision records committed with the code".
- Panel: 5 circular nodes on a dashed hairline: `01 Dagster ingest (~13M)`, `02 Schema gate (contract)`, `03 LightGBM train (MAE)`, `04 MLflow gate (champ/chal)`, `05 Blue-green deploy (rollback)`. These are `role="tablist"` buttons with arrow-key navigation. The selected node is filled ink with a 1px signal ring. Below it, a `dl` shows `Stage NN / Why this / Status`, read from `content/tripeta-stages.ts`, where every stage has `status: 'built' | 'in-progress' | 'planned'` and a `commit` URL. **Only mark a stage built if the commit link exists.** KFP and KServe don't appear until they actually run.

**03 Apna Hostel, 04 OSS Grid**: compact index rows (`136px | title + one-liner | mono stack | link`). Apna Hostel: "Fee portal with Cashfree and idempotent webhooks" · `Next.js · Drizzle · Neon` · Live ↗. OSS Grid: "Directory of GSoC and LFX orgs, synced by CI" · `Founder · 2026–` · ossgrid.tech ↗.

### 4.4 § 02 Open source — the Kuadrant ledger
- Head: "Kuadrant *ledger*", right aside mono `Kuadrant/mcp-gateway · CNCF`.
- Data: build-time fetch of `GET /search/issues?q=repo:Kuadrant/mcp-gateway+is:pr+is:merged+author:rajatrsrivastav` (ISR `revalidate: 86400`), with a committed JSON fallback so the build never fails. The 8 PRs merged as of today:
  `#1478` fix(controller): decouple config sync from extension readiness, 2026-09-07 ·
  `#1433` feat(observability): add protocol.version span attribute to router and broker, 2026-09-04 ·
  `#1420` docs: add rate limiting guide for MCP traffic, 2026-08-31 ·
  `#1415` feat: report build version in MCP serverInfo instead of a hardcoded value, 2026-08-25 ·
  `#1405` chore: harden final Alpine Dockerfile stages to run as non-root, 2026-08-24 ·
  `#1381` chore: stop serving v1alpha1 APIs, 2026-08-20 ·
  `#1380` chore: bump Go toolchain from 1.26.0 to 1.26.5, 2026-08-18 ·
  `#938` fix(charts): support advanced MCPGatewayExtension configuration, 2026-06-24.
- Row grid: `136px date | 76px #number | title (Geist 14px, conventional-commit prefix stripped) | 90px type badge (fix = signal outline) | 28px +/−`. Clicking a row expands it inline (`<details>`-like, `aria-expanded`). The `--paper-2` detail shows a 1–2 sentence impact note from `content/pr-notes.ts` (`TODO(rajat)` for each; #1478 = "Config sync no longer waits on extension readiness, which removed a cross-namespace reconciliation deadlock in the controller.") plus the GitHub link. The first row is open by default.
- Footer: `8 merged · 0 open · Jun–Sep 2026` + `All on GitHub ↗`. **No "40 contributions", no self-PRs, no closed/unmerged PRs.**

### 4.5 § 03 Skills & record (typographic index)
Rows `136px mono label | items separated by a muted "/"`:
- Languages: TypeScript / JavaScript / Python / SQL / Bash
- Product: React / Next.js / Node.js / Express / Tailwind / Zustand
- Data: PostgreSQL / MongoDB / Prisma / Drizzle / MLflow / LightGBM
- Infra: Docker / GitHub Actions / Terraform / AWS EC2 / Playwright
Then record rows (`label | bold title + muted note | mono year`):
- Record: **WorldQuant BRAIN**, Research Consultant, quantitative alpha research, 2026
- Grant: **NST Excellence Grant**, to attend ETHGlobal Mumbai and Devcon 8, 2026
- Hackathons: **Clutch** ETHGlobal Mumbai · **EduNerve** NST Hackathon · **Munimji** Mumbai Hacks; `+ MLH Hack Weeks`

### 4.6 Experience (on `/resume` and as a compact band before § 03 if needed)
Safcurl Technologies, Full Stack Engineer (Intern), Remote, Apr–Aug 2026:
- Built Razorpay webhook handlers for an authorize-then-capture billing flow and automated status emails through Resend.
- Implemented authentication and API routing across backend services so every request carried a verified user identity.
- Provisioned AWS EC2 environments with Terraform and configured OIDC-based remote access.
OSS Grid, Founder, Sep 2026–present. Kuadrant MCP Gateway (CNCF), Open Source Contributor, Jun–Sep 2026.

### 4.7 § 04 Footer / contact
- One large Instrument Serif italic line (54px): "*Say hello* — it's 7:04 pm here, IST." "Say hello" is a mailto with a hairline underline, and the time is live.
- Right: GitHub ↗ / LinkedIn ↗ / X ↗ in mono 12px.
- A real GitHub contribution heatmap (52×7, 10px cells, 3px gap, ink at 4 opacity steps, today in signal), rendered **server-side** to static SVG/HTML from the GitHub GraphQL `contributionsCollection` with a cached JSON fallback. No client-side fetch, no "Loading…".
- Colophon row: `⌘K command · T theme · R résumé` | `Set in Geist & Instrument Serif · Built with Next.js`.

### 4.8 Routes
`/` · `/work/termrent` · `/work/tripeta` · `/work/apna-hostel` (case studies: problem → decisions → what broke → numbers with source links) · `/open-source` · `/writing` (only if real posts exist; otherwise remove the nav item) · `/resume` (HTML résumé in the same system + `Download PDF` serving `/rajat-srivastav-resume.pdf`). `/resume` must return 200. 404 page in the same system.

### 4.9 Facts allow-list (the only claims the site may make)
- Rajat Srivastav · B.Tech Data Science, Newton School of Technology, Rishihood University (2024–28) · BS AI & ML, IIT Guwahati (2024–28).
- Safcurl Technologies, Full Stack Engineer Intern, Apr–Aug 2026 (bullets in §4.6, verbatim).
- Kuadrant MCP Gateway (CNCF), 8 merged PRs, Jun–Sep 2026.
- OSS Grid, founder, ossgrid.tech: directory of GSoC and LFX Mentorship orgs, past projects and mentors; GitHub Actions sync + verify.
- TripETA (in progress): Dagster ingest of ~13M NYC taxi trips with schema contracts, idempotent reloads and quality gates; MLflow champion/challenger (MAE ≥0.25 min improvement, p95 < 10 ms); approval-gated blue-green deploy with rollback.
- TermRent: `npx termrent`, E2E-encrypted LAN transfer, QR phone pairing, resumable; JS-fallback 33.4 → 51.9 MiB/s on a 64 MiB local benchmark; CI with ESLint, unit and Playwright E2E tests.
- Apna Hostel: Next.js, Better Auth, Drizzle, Neon Postgres, Cashfree with server-side verification + idempotent webhooks, Vitest.
- WorldQuant BRAIN Research Consultant · NST Excellence Grant (ETHGlobal Mumbai, Devcon 8) · Clutch (ETHGlobal Mumbai), EduNerve (NST Hackathon), Munimji (Mumbai Hacks) · MLH Global Hack Weeks, Hacktoberfest 2026.
- **Banned on the site:** DevClub, Packbay, PeerBot, Kubernetes "production experience", Go/Gin, LangChain, LangGraph, Hugging Face, "microservices", Nginx gateway, Redis, Prometheus/Grafana/Jaeger, "10+ PRs", "40 contributions", LeetCode rating, "currently at Safcurl", "B.Tech CSE", "Web3 roles".

---

## 5. Motion, keyboard UX, performance, acceptance

### Motion (everything ≤ 250 ms, `cubic-bezier(.2,.8,.2,1)`)
- Theme switch: View Transitions API circular wipe from the toggle button (`clip-path: circle()`, 380 ms is the ONE exception), with a no-flash inline script setting `data-theme` before paint. Fallback: instant swap.
- Hover: link underline goes from `--rule-strong` to `--ink` (150 ms). Ledger row background goes to `--paper-2`. Buttons: 1px translate on press. No scale bounces, no parallax, no scroll-jacking, no text-scramble, no preloader.
- First load: H1 lines fade/rise 6px, staggered 40 ms. That's it.
- `@media (prefers-reduced-motion: reduce)`: disable all of the above, terminal output shows instantly, theme swaps instantly.
- Optional click sound: off by default, toggled from ⌘K only, ≤ 4 KB, never autoplays.

### Keyboard
- `⌘K` / `Ctrl+K`: command menu (use `cmdk`): go to section, open each project route, open résumé, copy email, toggle theme, toggle sound, GitHub / LinkedIn / X.
- `T` theme, `R` résumé, `C` copy email, `G then W/O/S` jump to Work/Open source/Skills. Ignore shortcuts while typing in inputs. Show them in the colophon. Visible 2px `--ink` focus ring offset 2px on everything.

### Performance budgets (mobile, Lighthouse, throttled)
- LCP < 1.8 s (the LCP is the H1 text; no hero image), CLS < 0.02, TBT < 150 ms, Lighthouse Performance ≥ 95, Accessibility = 100.
- JS on `/` < 90 KB gz. Hero, proof row, ledger, skills and heatmap are **Server Components**. Only the terminal, pipeline, ⌘K, theme toggle and clock are client islands, and the terminal and pipeline hydrate on visibility (`IntersectionObserver` / `next/dynamic` with `ssr: true` markup).
- Fonts via `next/font` only (no Google CSS link, no icon fonts). Preload Geist 400/500 only.
- All GitHub/npm data is fetched at build time/ISR with committed fallbacks. Zero "Loading…" states on first paint.

### Acceptance checklist (Codex must report each as pass/fail)
1. Screenshots at 1440×900 (light + dark) and 390×844 are visually consistent with `rajat-v2-concept*.png`. Attach them.
2. The §1 grep returns nothing, and none of the B1–B12 patterns are visible.
3. Every claim on the site maps to a line in §4.9, and every §4.9 banned item is absent (`rg -i "devclub|packbay|peerbot|kubernetes|langchain|langgraph|gin\b|10\+"`).
4. Ledger shows exactly 8 merged Kuadrant PRs, and no repos owned by `rajatrsrivastav`.
5. `/resume` → 200 with a PDF download. All project routes → 200. Link checker (`lychee` in CI) passes with zero broken internal/external links.
6. ⌘K, T, R, C work. Full keyboard pass, axe = 0 violations, reduced motion verified.
7. Lighthouse mobile meets the budgets above (attach JSON).
8. OG image (1200×630) generated with `next/og` in the same system: paper background, hatch rails, H1 with the serif words, the 4 proof numerals.
9. Commits are small and sequential: `chore: remove v1 components` → `feat(tokens)` → `feat(frame)` → `feat(hero)` → `feat(work)` → `feat(ledger)` → `feat(index)` → `feat(footer)` → `feat(cmdk)` → `feat(resume)` → `perf` → `test`.

**Open items Rajat must confirm before publishing (leave `TODO(rajat)` until then):** which email to show; whether "Looking for internships, 2027" is the right status line; whether to show the location as "India" or a city; the real TermRent CLI output for the replay; the PR impact notes; and each TripETA stage's status and commit link.
