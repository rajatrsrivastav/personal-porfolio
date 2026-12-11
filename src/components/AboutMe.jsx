import { Activity, GraduationCap, Layers, Trophy } from 'lucide-react';
import { about, activities, education, recognition, stackOverview } from '../content/portfolio';
import Portrait from './Portrait';

function BentoCard({ id, title, icon: Icon, children }) {
  return (
    <article id={id} tabIndex={id ? -1 : undefined} className="bento-card">
      <h3><Icon size={19} aria-hidden="true" /> {title}</h3>
      {children}
    </article>
  );
}

export default function AboutMe() {
  return (
    <section className="portfolio-section portfolio-container" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="about-intro">
        <div className="about-copy">
          <h2 id="about-title" className="portfolio-heading">About</h2>
          {about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <Portrait />
      </div>
      <div className="about-bento">
        <BentoCard id="education" title="Education" icon={GraduationCap}>
          <ul className="bento-facts">
            {education.map(item => (
              <li key={item.school}>
                <strong>{item.degree}</strong>
                <span>{item.school}</span>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </BentoCard>
        <BentoCard title="Currently" icon={Activity}>
          <p>Building TripETA, an MLOps pipeline for NYC taxi trip duration.</p>
          <a className="portfolio-link" href="#tripeta">See TripETA</a>
        </BentoCard>
        <BentoCard title="Recognition" icon={Trophy}>
          <ul className="bento-facts">
            {recognition.map(item => (
              <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>
            ))}
          </ul>
        </BentoCard>
        <BentoCard title="Stack at a glance" icon={Layers}>
          <ul className="portfolio-chips">
            {stackOverview.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
        </BentoCard>
      </div>
      <details className="about-activities">
        <summary>Hackathons and community</summary>
        <ul className="bento-facts">
          {activities.map(item => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}
        </ul>
      </details>
    </section>
  );
}
