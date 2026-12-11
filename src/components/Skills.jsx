import { skillGroups } from '../content/portfolio';

export default function Skills() {
  return (
    <section className="portfolio-section portfolio-container" id="skills" tabIndex={-1} aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="portfolio-heading">Skills</h2>
      <p className="portfolio-intro">Tools I have used in projects and internships.</p>
      <div className="skill-grid">
        {skillGroups.map(({ label, skills }) => (
          <article className="skill-group" key={label}>
            <h3>{label}</h3>
            <ul className="portfolio-chips">
              {skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
