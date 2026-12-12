// TODO(rajat): confirm which public email to use.
export const email = "rajatrsrivastav810@gmail.com";
export const github = "https://github.com/rajatrsrivastav";
export const linkedin = "https://www.linkedin.com/in/rajatrsrivastav/";
export const resumeUrl =
  "https://drive.google.com/file/d/1roOv_PUeWRXVCp8YRL5wlUpXvB294kmA/view?usp=drive_link";
export const skills = [
  [
    "AI & ML",
    "LLM / Generative AI / Machine Learning / Scikit-learn / LightGBM / Pandas / NumPy / MLflow / Dagster",
  ],
  ["Languages", "Python / TypeScript / JavaScript / SQL / Bash / HTML / CSS"],
  [
    "Full-Stack",
    "React / Next.js / Redux / Zustand / Tailwind CSS / Node.js / Express / FastAPI / REST APIs / WebSockets / Firebase",
  ],
  ["Data", "PostgreSQL / MySQL / MongoDB / Prisma / Drizzle / Amazon Redshift"],
  [
    "DevOps & Cloud",
    "Git / GitHub Actions (CI/CD) / Docker / Docker Compose / AWS (EC2) / Terraform / Linux / Vercel",
  ],
  ["Testing", "Jest / Vitest / Supertest / Playwright / ESLint"],
] as const;
export const dates = {
  safcurl: "Apr 2026 – Aug 2026",
  ossGrid: "Sep 2026 – Present",
  kuadrant: "Jun 2026 – Sep 2026",
};
export const experience = [
  {
    date: dates.safcurl,
    title: "Full Stack Engineer Intern",
    org: "Safcurl Technologies Pvt. Ltd. · Remote",
    bullets: [
      "Built Razorpay webhook handlers for an authorize-then-capture billing flow and automated status emails through Resend.",
      "Implemented authentication and API routing across backend services so every request carried a verified user identity.",
      "Provisioned AWS EC2 environments with Terraform (infrastructure as code) and configured OIDC-based remote access.",
    ],
  },
  {
    date: dates.ossGrid,
    title: "Founder",
    org: "OSS Grid",
    url: "https://ossgrid.tech",
    bullets: [
      "Open-source community and free directory of GSoC and LFX Mentorship organizations, past projects and mentors.",
      "GitHub Actions workflows sync program data from LFX and GSoC sources and verify it before it ships.",
    ],
  },
  {
    date: dates.kuadrant,
    title: "Open Source Contributor",
    org: "Kuadrant MCP Gateway (CNCF)",
    url: "/open-source",
    bullets: ["8 merged PRs"],
  },
];
export const education = [
  [
    "B.Tech, Data Science",
    "Newton School of Technology (Rishihood University)",
  ],
  ["BS (Hons), AI & ML", "IIT Guwahati"],
] as const;
// TODO(rajat): confirm whether to include CGPA, May 2027 availability, and an X URL.
