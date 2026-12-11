'use client';

import React, { useState, useCallback, useRef, useEffect } from "react";
import { resumeUrl } from '../content/links';
import { FileText, Mail } from "lucide-react";

type HomeHeroProps = { onOpenContact?: () => void };

export default function HomeHero({ onOpenContact }: HomeHeroProps) {
  const email = "rajatrsrivastav810@gmail.com";
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setCopyError(false);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  }, [email]);


  return (
    <section className="home-hero relative" id="home" tabIndex={-1}>
      {/* Hero Content Container */}
      <div className="hero-content-wrapper">
        {/* Availability Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-divider bg-panel backdrop-blur-md shadow-2xs mb-5 sm:mb-6 group cursor-default">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--success)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--success)]" />
          </span>
          <span className="text-xs font-mono text-muted">
            Open to SDE / full-stack internships
          </span>
        </div>

        {/* Name first, as on the Tapfolio card: who, then what */}
        <h1 className="hero-name text-ink text-center">Rajat Srivastav</h1>

        <p className="hero-role text-center text-ink">
          Full-stack developer building with{" "}
          <span className="text-accent">
            Next.js, Node.js and AWS
          </span>
          .
        </p>

        {/* Dual-action Call to Actions */}
        <div className="home-ctas">
          <button
            type="button"
            className="home-btn primary connect-cta"
            onClick={onOpenContact}
          >
            Contact me
          </button>
          {/* Phones and tablets hide the email button, so the résumé takes its place. */}
          <a
            className="home-btn secondary hero-resume-btn"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={18} aria-hidden />
            <span>Résumé</span>
          </a>
          <button
            type="button"
            className={`home-btn secondary email-copy-btn ${copied ? 'is-copied' : ''}`}
            onClick={handleCopy}
            aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
          >
            <Mail size={18} aria-hidden />
            <span className="email-text">{email}</span>
            <span className="copy-status" aria-live="polite">{copied ? 'Copied!' : ''}</span>
          </button>
        </div>

        {copyError && (
          <p className="home-copy-error" role="status">
            Couldn't copy automatically. <a href={`mailto:${email}`}>Send me an email</a> or select the address above.
          </p>
        )}
      </div>

    </section>
  );
}
