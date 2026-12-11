import { ArrowUpRight } from 'lucide-react';
import { experience } from '../content/portfolio';

export default function CareerSection() {
  return (
    <section className="portfolio-section portfolio-container" id="experience" tabIndex={-1} aria-labelledby="career-title">
      <h2 id="career-title" className="portfolio-heading">Experience</h2>
      <ol className="experience-timeline">
        {experience.map(item => (
          <li key={item.id}>
            <article className="experience-item" id={item.id} tabIndex={-1} aria-labelledby={`${item.id}-title`}>
              <div className="experience-date font-mono">
                <time dateTime={item.start.value}>{item.start.label}</time>
                {' – '}
                {item.end ? <time dateTime={item.end.value}>{item.end.label}</time> : 'Present'}
              </div>
              <div>
                <h3 id={`${item.id}-title`}>{item.role}</h3>
                <p className="experience-organization">{item.organization}</p>
                <p className="experience-kind">{item.kind}</p>
                <ul className="experience-details">
                  {item.details.map(detail => <li key={detail}>{detail}</li>)}
                </ul>
                {item.skills && (
                  <ul className="portfolio-chips" aria-label="Tools">
                    {item.skills.map(skill => <li key={skill}>{skill}</li>)}
                  </ul>
                )}
                {item.link && (
                  <a className="portfolio-link" href={item.link.href}>
                    {item.link.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
