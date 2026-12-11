'use client';

import Link from 'next/link';

import GithubSection from "../components/GithubSection";

export default function ContributionsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto max-w-[1200px] px-6 pt-8">
        <Link
          href="/"
          className="text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          ← Back to portfolio
        </Link>
      </div>
      <GithubSection fullPage />
    </main>
  );
}
