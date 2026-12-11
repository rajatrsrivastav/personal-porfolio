import Image from 'next/image';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { projects } from '../content/projects';

function ProjectMedia({ project }) {
  const { media, title } = project;

  if (media.kind === 'screenshot') {
    return (
      <figure className="case-frame">
        <figcaption>{media.host}</figcaption>
        <Image src={media.src} alt={media.alt} width={2906} height={1814}
          sizes="(min-width: 75rem) 34rem, (min-width: 54rem) 48vw, calc(100vw - 48px)" />
      </figure>
    );
  }

  if (media.kind === 'pipeline') {
    return (
      <figure className="case-frame">
        <figcaption>{title} pipeline</figcaption>
        <ol className="case-stages">
          {media.stages.map(stage => (
            <li key={stage.tool}><span>{stage.name}</span><strong>{stage.tool}</strong></li>
          ))}
        </ol>
      </figure>
    );
  }

  return (
    <figure className="case-frame">
      <figcaption>{title} quick start</figcaption>
      <div className="case-command">
        <p><Terminal size={18} aria-hidden="true" /><code>{media.command}</code></p>
        <ol>
          {media.steps.map(step => <li key={step}>{step}</li>)}
        </ol>
      </div>
    </figure>
  );
}

function ProjectCase({ project }) {
  return (
    <article className="project-case" id={project.id} tabIndex={-1} aria-labelledby={`${project.id}-title`}>
      <header className="case-title">
        <div>
          <h3 id={`${project.id}-title`}>{project.title}</h3>
          <p>{project.summary}</p>
        </div>
        {project.status && <span className="case-status">{project.status}</span>}
      </header>
      <div className="case-layout">
        <div className="case-content">
          <dl className="case-facts">
            <dt>Problem</dt><dd>{project.problem}</dd>
            <dt>What I built</dt><dd>{project.decision}</dd>
            <dt>{project.status ? 'Status' : 'Result'}</dt><dd>{project.result}</dd>
          </dl>
          <ul className="portfolio-chips" aria-label="Stack">
            {project.stack.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
          <div className="case-links">
            {project.live && <a className="portfolio-link" href={project.live}>Live site <ArrowUpRight size={15} aria-hidden="true" /></a>}
            {project.source && <a className="portfolio-link" href={project.source}>Source <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </div>
        </div>
        <ProjectMedia project={project} />
      </div>
    </article>
  );
}

export default function CuratedWork() {
  return (
    <section className="portfolio-section portfolio-container" id="work" tabIndex={-1} aria-labelledby="work-title">
      <h2 className="portfolio-heading" id="work-title">Projects</h2>
      <div className="project-list">
        {projects.map(project => <ProjectCase key={project.id} project={project} />)}
      </div>
    </section>
  );
}
