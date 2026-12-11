'use client';

import Image from 'next/image';


const experiences = [
  {
    id: "safcurl",
    company: "Safcurl Technologies",
    role: "Full Stack Engineer Intern",
    type: "Internship",
    location: "Remote",
    start: { label: "Apr 2026", date: "2026-04" },
    end: { label: "Aug 2026", date: "2026-08" },
    logo: "/safcurl-logo.png",
    logoAlt: "Safcurl Technologies",
    responsibilities: [
      "Built Razorpay webhook handlers for billing flows with Resend email notifications.",
      "Worked on authentication and API routing.",
      "Provisioned AWS EC2 with Terraform and OIDC-based access.",
    ],
    techStack: ["AWS", "Terraform", "Node.js", "React", "Razorpay", "Resend"],
  },
];

function ExperienceItem({ exp, isFirst }) {
  return (
    <div>
      {!isFirst && <div className="my-8 border-t border-neutral-200/70" />}
      <article className="group">
        {/* Top row: Company name & Date range */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0">
          <div className="flex items-center gap-3">
            {exp.logo && (
              <Image
                src={exp.logo} width={28} height={28}
                alt={exp.logoAlt}
                className="w-7 h-7 rounded-lg object-contain border border-neutral-200/80 p-0.5 bg-white shrink-0"
              />
            )}
            <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 tracking-tight">
              {exp.company}
            </h3>
          </div>
          <div className="text-xs sm:text-sm font-mono text-neutral-500 shrink-0">
            <time dateTime={exp.start.date}>{exp.start.label}</time>
            {" – "}
            <time dateTime={exp.end.date}>{exp.end.label}</time>
          </div>
        </div>

        {/* Role and work location */}
        <div className="mt-1.5 flex items-center flex-wrap gap-x-2.5 gap-y-1.5 text-xs sm:text-sm text-neutral-500 font-medium">
          <span>{exp.role}</span>
          <span className="text-neutral-300">·</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#5b4fc7]/10 text-[#4338a8] border border-[#5b4fc7]/25">
            {exp.type}
          </span>
          {exp.location && (
            <span className="text-neutral-400">({exp.location})</span>
          )}

        </div>

              {/* Description */}
              <ul className="mt-3.5 list-disc space-y-1 pl-5 text-sm sm:text-base leading-relaxed text-neutral-600">
                {exp.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              {exp.techStack && exp.techStack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block rounded-md border border-neutral-200/80 bg-neutral-50/80 px-2.5 py-0.5 text-xs font-mono text-neutral-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
      </article>
    </div>
  );
}

export default function CareerSection() {
  return (
    <section
      id="experience"
      className="w-full relative min-h-0 py-16 sm:py-20 lg:py-24 lg:flex lg:flex-col lg:justify-center items-center scroll-mt-20 sm:scroll-mt-24 lg:scroll-mt-28"
      aria-labelledby="career-title"
    >
      <div className="w-full max-w-5xl mx-auto px-6">
      <div className="text-center mb-12 sm:mb-14">
        <p className="text-xs uppercase tracking-widest text-neutral-500 font-mono mb-2 text-center">
          EXPERIENCE
        </p>
        <h2
          id="career-title"
          className="text-3xl md:text-4xl font-serif font-medium tracking-tight text-neutral-900 text-center"
        >
          Career{" "}
          <span className="font-serif font-normal bg-gradient-to-r from-[#7c6cf0] via-[#5b4fc7] to-[#4338a8] bg-clip-text text-transparent">
            Evolution
          </span>
        </h2>
      </div>

      <div className="max-w-3xl mx-auto">
        {experiences.map((exp, index) => (
          <ExperienceItem key={exp.id} exp={exp} isFirst={index === 0} />
        ))}
      </div>
      </div>
    </section>
  );
}
