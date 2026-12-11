'use client';

import { useState, type MouseEvent } from 'react';
import { Mail } from 'lucide-react';
import { email } from '../content/links';

export default function EmailCopyLink() {
  const [status, setStatus] = useState('');

  async function copyEmail(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !navigator.clipboard?.writeText) return;
    event.preventDefault();

    try {
      await navigator.clipboard.writeText(email);
      setStatus('Email address copied.');
    } catch {
      setStatus('');
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <a href={`mailto:${email}`} onClick={copyEmail} className="portfolio-button portfolio-primary">
        <Mail size={17} aria-hidden="true" /> Email me
      </a>
      <span className="footer-copy-status" role="status">{status}</span>
    </>
  );
}
