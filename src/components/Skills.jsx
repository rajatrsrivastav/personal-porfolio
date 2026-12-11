const skillGroups = [
  { label: "Languages", skills: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { label: "Frontend", skills: ["React", "Next.js", "Tailwind CSS", "Zustand", "Redux"] },
  { label: "Backend", skills: ["Node.js", "Express", "FastAPI", "Firebase"] },
  {
    label: "Data",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Pandas", "scikit-learn", "LightGBM", "MLflow"],
  },
  { label: "Cloud and DevOps", skills: ["AWS", "Docker", "Terraform", "GitHub Actions"] },
  { label: "Testing", skills: ["Jest", "Playwright"] },
];

export default function Skills() {
  return (
    <section className="sk-section sk-dark" id="skills" aria-labelledby="skills-heading">
      <div className="sk-center">
        <div className="text-center mb-10">
          <h2 id="skills-heading" className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-neutral-900">
            Skills
          </h2>
          <p className="text-sm text-neutral-500 text-center mt-3 max-w-xl mx-auto">
            Tools I have used in projects and internships.
          </p>
        </div>
        <div className="sk-pyramid">
          {skillGroups.map(({ label, skills }) => (
            <div className="sk-group" key={label}>
              <h3 className="sk-group-label">{label}</h3>
              <ul className="sk-row">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-xl border border-neutral-200/90 px-3.5 py-2 font-mono text-xs sm:text-sm font-medium text-neutral-800"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
