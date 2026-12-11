import { ArrowDown, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { availability, name, proof } from '../content/portfolio';
import { email, githubUrl, linkedinUrl, resumeUrl } from '../content/links';

export default function HomeHero() {
  return (
    <section className="home-hero portfolio-container" id="home" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-intro">
        <p className="hero-availability"><span aria-hidden="true" />{availability}</p>
        <h1 id="hero-title">{name}</h1>
        <p className="hero-role">Full-stack developer. I build with Next.js, Node.js, and <span>AWS</span>.</p>
        <div className="hero-actions">
          <a href={resumeUrl} className="portfolio-button portfolio-primary">
            <FileText size={17} aria-hidden="true" /> Download résumé
          </a>
          <a href={`mailto:${email}`} className="portfolio-button">
            <Mail size={17} aria-hidden="true" /> Email me
          </a>
        </div>
        <div className="hero-social">
          <a className="portfolio-link" href={githubUrl}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a className="portfolio-link" href={linkedinUrl}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <ul className="hero-proof" aria-label="Experience and education">
        {proof.map(item => (
          <li key={item.title}>
            <a href={item.href}>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
