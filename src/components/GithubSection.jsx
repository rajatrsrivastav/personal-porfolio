'use client';

import Link from 'next/link';

import { useEffect, useMemo, useState, useRef, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ActivityCalendar } from "react-activity-calendar";
import {
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { activeTheme, subscribeToTheme } from "../utils/theme";

const systemTheme = () => null;

/* ── Utility ─────────────────────────────────────────── */
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/* ── Types ───────────────────────────────────────────── */
const PR_STATUS = /** @type {const} */ ({
  MERGED: "merged",
  OPEN: "open",
  CLOSED: "closed",
});

const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: PR_STATUS.OPEN, label: "Open" },
  { key: PR_STATUS.MERGED, label: "Merged" },
  { key: PR_STATUS.CLOSED, label: "Closed" },
];

const GITHUB_USERNAME = "rajatrsrivastav";
const GITHUB_API = "https://api.github.com";
const CONTRIBUTION_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
// Exclude the account's own repositories and its internal Safcurl organization.
const OSS_PR_QUERY = `is:pr author:${GITHUB_USERNAME} -user:${GITHUB_USERNAME} -org:safcurl`;

async function fetchJson(url, signal) {
  const options = { signal };
  if (url.startsWith(GITHUB_API)) {
    options.headers = { Accept: "application/vnd.github+json" };
  }
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

function buildPullRequestSearchUrl(query, perPage = 15, page = 1) {
  const params = new URLSearchParams({
    q: query,
    sort: "created",
    order: "desc",
    per_page: String(perPage),
    page: String(page),
  });
  return `${GITHUB_API}/search/issues?${params.toString()}`;
}

async function fetchAllSearchResults(query, signal, perPage, includeAll) {
  const firstPage = await fetchJson(
    buildPullRequestSearchUrl(query, perPage, 1),
    signal
  );
  const pageCount = includeAll
    ? Math.min(Math.ceil(firstPage.total_count / perPage), 10)
    : 1;
  const remainingPages = await Promise.all(
    Array.from({ length: pageCount - 1 }, (_, index) =>
      fetchJson(
        buildPullRequestSearchUrl(query, perPage, index + 2),
        signal
      )
    )
  );
  return [firstPage, ...remainingPages].flatMap((page) => page.items || []);
}

async function fetchPullRequests(signal, includeAll = false) {
  const perPage = includeAll ? 100 : 15;
  const [allResults, mergedResults] = await Promise.all([
    fetchAllSearchResults(
      OSS_PR_QUERY,
      signal,
      perPage,
      includeAll
    ),
    fetchAllSearchResults(
      `${OSS_PR_QUERY} is:merged`,
      signal,
      perPage,
      includeAll
    ),
  ]);
  const mergedUrls = new Set(
    mergedResults.map((item) => item.html_url)
  );

  return allResults.map((item) => {
    const repo = item.repository_url?.replace(`${GITHUB_API}/repos/`, "") || "";
    const status =
      item.state === "open"
        ? PR_STATUS.OPEN
        : mergedUrls.has(item.html_url)
          ? PR_STATUS.MERGED
          : PR_STATUS.CLOSED;

    return {
      id: item.id,
      title: item.title,
      repo,
      repoUrl: item.html_url,
      status,
      timestamp: formatRelativeTime(item.updated_at || item.created_at),
    };
  });
}

function formatRelativeTime(value) {
  const seconds = Math.round((new Date(value).getTime() - Date.now()) / 1000);
  const units = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["week", 60 * 60 * 24 * 7],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
  ];
  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const match = units.find(([, size]) => Math.abs(seconds) >= size);
  if (!match) return "just now";
  return formatter.format(Math.round(seconds / match[1]), match[0]);
}

/* Activity uses a scale derived from the site accent. */
const calendarTheme = {
  light: ["#e4e4e0", "#d5def7", "#9badf0", "#617ce3", "#3a5bdc"],
  dark: ["#23272f", "#2b3964", "#425692", "#5e7ad2", "#7c9bff"],
};

function getContributionLevel(count) {
  if (count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

/* ── Status config ───────────────────────────────────── */
const STATUS_CONFIG = {
  [PR_STATUS.MERGED]: {
    Icon: GitMerge,
    color: "text-accent",
  },
  [PR_STATUS.OPEN]: {
    Icon: GitPullRequest,
    color: "text-accent",
  },
  [PR_STATUS.CLOSED]: {
    Icon: GitPullRequestClosed,
    color: "text-muted",
  },
};

/* ── Sub-components ──────────────────────────────────── */

function FilterTabs({ active, onChange, items }) {
  const getCount = (key) => {
    if (key === "all") return items.length;
    return items.filter((pr) => pr.status === key).length;
  };

  return (
    <>
      {/* Mobile: Clean dropdown selector */}
      <div className="relative sm:hidden w-full xs:w-auto min-w-[160px]">
        <select
          value={active}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Filter pull requests by status"
          className="w-full appearance-none rounded-lg border border-control bg-panel min-h-11 py-1.5 pl-3 pr-8 text-xs font-mono font-medium text-ink shadow-2xs focus:border-accent cursor-pointer"
        >
          {FILTER_TABS.map((tab) => (
            <option key={tab.key} value={tab.key}>
              {tab.label} ({getCount(tab.key)})
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted"
        />
      </div>

      {/* Desktop / Larger screens: Thin horizontal segmented bar with all options beside each other */}
      <div className="hidden sm:inline-flex flex-nowrap items-center gap-1 p-1 rounded-full bg-raised border border-divider select-none shrink-0 whitespace-nowrap shadow-2xs">
        {FILTER_TABS.map((tab) => {
          const isActive = active === tab.key;
          const count = getCount(tab.key);

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onChange(tab.key)}
              className={cn(
                "relative px-3 py-1 text-xs font-medium capitalize rounded-full transition-all duration-200 flex items-center gap-1.5 cursor-pointer bg-transparent border-0 shrink-0 whitespace-nowrap",
                isActive
                  ? "text-ink font-semibold"
                  : "text-muted hover:text-ink hover:bg-raised"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeContributionTab"
                  className="absolute inset-0 bg-panel rounded-full border border-divider shadow-2xs"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
              {count > 0 && (
                <span
                  className={cn(
                    "relative z-10 text-xs font-mono px-1.5 rounded-full",
                    isActive
                      ? "bg-raised text-ink font-semibold"
                      : "text-muted"
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}

function ContributionRow({ pr }) {
  const cfg = STATUS_CONFIG[pr.status];
  const Icon = cfg.Icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
      className="group flex items-start gap-3.5 py-3.5"
    >
      {/* Status icon */}
      <Icon className={cn("h-4 w-4 mt-0.5 shrink-0", cfg.color)} />

      {/* Content */}
      <div className="min-w-0 flex-1">
        <a
          href={pr.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-ink hover:text-ink transition-colors no-underline"
        >
          {pr.title}
        </a>
        <p className="mt-0.5 text-xs text-muted font-mono">{pr.repo}</p>
      </div>

      {/* Timestamp */}
      <span className="shrink-0 text-xs text-muted pt-0.5 hidden sm:block">
        {pr.timestamp}
      </span>
    </motion.div>
  );
}

/* ── Section ─────────────────────────────────────────── */

export default function GithubSection({ fullPage = false, embedded = false }) {
  const theme = useSyncExternalStore(subscribeToTheme, activeTheme, systemTheme);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [calendar, setCalendar] = useState({
    data: [],
    total: 0,
    loading: true,
    error: false,
  });
  const [pullRequests, setPullRequests] = useState({
    items: [],
    loading: true,
    error: false,
  });
  const calendarContainerRef = useRef(null);

  // Ensure latest month (e.g. Sep) is visible by default without needing manual scroll
  useEffect(() => {
    if (!fullPage && !calendar.loading && !calendar.error && calendar.data.length > 0) {
      const scrollToEnd = () => {
        const container = calendarContainerRef.current;
        if (!container) return;
        const innerScroll = container.querySelector(
          ".react-activity-calendar__scroll-container"
        );
        if (innerScroll) {
          innerScroll.scrollLeft = innerScroll.scrollWidth;
        }
        container.scrollLeft = container.scrollWidth;
      };
      scrollToEnd();
      const t1 = setTimeout(scrollToEnd, 50);
      const t2 = setTimeout(scrollToEnd, 200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [fullPage, calendar.loading, calendar.error, calendar.data]);

  useEffect(() => {
    const controller = new AbortController();

    if (!fullPage) {
      fetchJson(CONTRIBUTION_API, controller.signal)
        .then((result) => {
          const raw = Array.isArray(result.contributions)
            ? result.contributions
            : [];
          const data = raw.map((day) => {
            const count = Number(day.count) || 0;
            return {
              ...day,
              count,
              level: getContributionLevel(count),
            };
          });
          setCalendar({
            data,
            total: data.reduce((sum, day) => sum + day.count, 0),
            loading: false,
            error: data.length === 0,
          });
        })
        .catch((error) => {
          if (error.name !== "AbortError") {
            setCalendar({ data: [], total: 0, loading: false, error: true });
          }
        });
    }

    fetchPullRequests(controller.signal, fullPage)
      .then((items) => {
        setPullRequests({ items, loading: false, error: false });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setPullRequests({ items: [], loading: false, error: true });
        }
      });

    return () => controller.abort();
  }, [fullPage]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return pullRequests.items.filter((pr) => {
      const matchesFilter = filter === "all" || pr.status === filter;
      const matchesSearch =
        !query || `${pr.title} ${pr.repo}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [filter, pullRequests.items, search]);

  const previewPRs = filtered.slice(0, 4);
  const displayedPRs = fullPage ? filtered : previewPRs;

  return (
    <section
      id={embedded ? undefined : fullPage ? "contributions" : "activity"}
      tabIndex={-1}
      className={embedded ? "pt-5 pb-3" : "mx-auto max-w-[1200px] px-6 py-16 sm:py-20 lg:py-24"}
      aria-label={embedded ? "GitHub activity" : undefined}
      aria-labelledby={embedded ? undefined : fullPage ? "contributions-title" : "activity-title"}
    >
      {/* ── Unified Section Header ─────────────────── */}
      {!embedded && <header className="mb-10 text-center sm:mb-14">
        <h2
          id={fullPage ? "contributions-title" : "activity-title"}
          className="text-3xl md:text-4xl font-serif font-medium tracking-tight text-ink text-center"
        >
          Open source
        </h2>
      </header>}

      <div className="max-w-3xl mx-auto">
        {!fullPage && (
          <>
            {/* ── Contribution Graph (on canvas, no card) ── */}
            {/* Phones: the calendar opens on the latest months; the faded
                left edge and the hint show that earlier months scroll in. */}
            <div
              ref={calendarContainerRef}
              className="overflow-x-auto pb-2 [&_.react-activity-calendar]:mx-auto max-md:[-webkit-mask-image:linear-gradient(to_right,transparent,#000_14%)] max-md:[mask-image:linear-gradient(to_right,transparent,#000_14%)]"
            >
              {!calendar.loading && !calendar.error && (
                <ActivityCalendar
                  data={calendar.data}
                  theme={calendarTheme}
                  colorScheme={theme ?? undefined}
                  blockSize={11.5}
                  blockMargin={2.5}
                  blockRadius={2.5}
                  fontSize={12}
                  hideColorLegend={false}
                  hideMonthLabels={false}
                  hideTotalCount
                  labels={{
                    legend: {
                      less: "Less active",
                      more: "More active",
                    },
                  }}
                  style={{
                    color: "var(--text-muted)",
                  }}
                />
              )}
              {calendar.loading && (
                <p className="py-8 text-center text-sm text-muted">
                  Loading contribution calendar…
                </p>
              )}
              {calendar.error && (
                <p className="py-8 text-center text-sm text-muted">
                  Live contribution calendar is temporarily unavailable.
                </p>
              )}
            </div>
            {!calendar.loading && !calendar.error && (
              <p className="md:hidden mt-1 text-center font-mono text-xs text-muted">
                ← Swipe for earlier months
              </p>
            )}

            {/* ── Divider ──────────────────────────────── */}
            <div className="my-10 border-t border-divider" />
          </>
        )}

        {/* ── Open Source Contributions ─────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-ink">
              {fullPage ? "Public Pull Requests" : "Open Source Contributions"}
            </h3>
            {!embedded && <p className="text-xs font-mono text-muted mt-0.5">
              <a
                href="https://github.com/Kuadrant/mcp-gateway/pulls?q=is%3Apr+is%3Amerged+author%3Arajatrsrivastav"
                className="text-ink underline"
              >
                Kuadrant MCP Gateway (CNCF) · 8 merged PRs
              </a>
            </p>}
          </div>
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            {fullPage && (
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search pull requests"
                aria-label="Search pull requests"
                className="w-full sm:w-56 rounded-lg border border-control bg-panel min-h-11 px-3 py-2 text-sm text-ink transition-colors placeholder:text-muted focus:border-accent"
              />
            )}
            <FilterTabs active={filter} onChange={setFilter} items={pullRequests.items} />
          </div>
        </div>

        {/* PR list clean divide-y rows */}
        <div className="divide-y divide-divider border-y border-divider">
          <AnimatePresence mode="popLayout">
            {displayedPRs.map((pr) => (
              <ContributionRow key={pr.id} pr={pr} />
            ))}
          </AnimatePresence>

          {pullRequests.loading && (
            <p className="py-8 text-center text-sm text-muted">
              Loading public pull requests…
            </p>
          )}
          {pullRequests.error && (
            <p className="py-8 text-center text-sm text-muted">
              Public pull request activity is temporarily unavailable.
            </p>
          )}
          {!pullRequests.loading && !pullRequests.error && filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-muted">
              {pullRequests.items.length === 0
                ? "No public pull requests found."
                : "No pull requests in this category."}
            </p>
          )}
        </div>

        {/* Footer link */}
        <div className="mt-8 flex justify-center">
          {fullPage ? (
            <Link
              href="/"
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-5 py-2.5",
                "border border-divider text-sm font-medium text-ink",
                "transition-all no-underline",
                "hover:border-control hover:bg-raised"
              )}
            >
              Back to Homepage
            </Link>
          ) : (
            <a
              href="/contributions"
              className={cn(
                "group inline-flex items-center gap-2 rounded-xl px-5 py-2.5",
                "border border-divider bg-panel text-xs sm:text-sm font-medium text-ink shadow-2xs",
                "transition-all no-underline hover:border-control hover:bg-raised hover:shadow-xs"
              )}
            >
              <span>View all pull requests</span>
              <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
