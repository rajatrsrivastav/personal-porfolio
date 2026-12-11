import Link from 'next/link';
import { FileText } from 'lucide-react';
import { email, githubUrl, linkedinUrl, resumeUrl } from '../content/links';
import { name } from '../content/portfolio';
import EmailCopyLink from './EmailCopyLink';

export default function FinalCta() {
  return (
    <footer id="contact" tabIndex={-1} className="portfolio-section portfolio-container new-footer" aria-labelledby="footer-title">
      <div className="contact-card">
        <h2 id="footer-title" className="portfolio-heading">Contact</h2>
        <p>Let’s talk. I’m looking for SDE and full-stack internships. Email works best.</p>
        <a className="contact-address" href={`mailto:${email}`}>{email}</a>
        <div className="contact-actions">
          <EmailCopyLink />
          <a href={resumeUrl} className="portfolio-button"><FileText size={17} aria-hidden="true" /> Download résumé</a>
        </div>
      </div>
      <div className="footer-meta">
        <p>© {new Date().getFullYear()} {name}</p>
        <nav aria-label="Footer navigation">
          <a className="portfolio-link" href={githubUrl}>GitHub</a>
          <a className="portfolio-link" href={linkedinUrl}>LinkedIn</a>
          <a className="portfolio-link" href={resumeUrl}>Résumé</a>
          <Link className="portfolio-link" href="/blog">Writing</Link>
        </nav>
      </div>
    </footer>
  );
}
