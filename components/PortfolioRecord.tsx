import ExtLink from "./ExtLink";
import { education, experience, skills } from "../content/site";

export function SkillRows() {
  return (
    <dl className="rowlist skill-index">
      {skills.map(([label, items]) => (
        <div className="sk" key={label}>
          <dt className="k">{label}</dt>
          <dd>
            {items.split(" / ").map((item, index) => (
              <span className="skill-item" key={item}>
                {index > 0 && <span aria-hidden="true">/ </span>}
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ExperienceRows() {
  return (
    <div className="record-list">
      {experience.map(({ date, title, org, url, bullets }) => (
        <article className="record-row" key={title}>
          <time className="mono">{date}</time>
          <div>
            <h3>{title}</h3>
            <p>{url && title === "Founder" ? <ExtLink href={url}>{org}</ExtLink> : org}</p>
            <ul>
              {bullets.map((bullet) => (
                <li key={bullet}>
                  {url && title === "Open Source Contributor" ? (
                    <a href={url}>{bullet} ↗</a>
                  ) : (
                    bullet
                  )}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export function EducationRows() {
  return (
    <div className="record-list">
      {education.map(([degree, institution]) => (
        <article className="record-row" key={degree}>
          <span className="mono">2024–2028</span>
          <div>
            <h3>{degree}</h3>
            <p>{institution}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
