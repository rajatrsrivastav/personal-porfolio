export const name = 'Rajat Srivastav';
export const availability = 'Open to SDE / full-stack internships';

export const kuadrant = {
  name: 'Kuadrant MCP Gateway',
  mergedCount: 8,
  dateLabel: 'Jun to Sep 2026',
  url: 'https://github.com/Kuadrant/mcp-gateway',
  mergedPulls: 'https://github.com/Kuadrant/mcp-gateway/pulls?q=is%3Apr+is%3Amerged+author%3Arajatrsrivastav',
  featured: [
    { number: 1478, title: 'Decouple config sync from extension readiness' },
    { number: 1433, title: 'Add protocol.version span attribute' },
    { number: 938, title: 'Support advanced MCPGatewayExtension configuration' },
    { number: 1405, title: 'Run final Dockerfile stages as non-root' },
    { number: 1420, title: 'Document rate limiting for MCP traffic' },
  ],
} as const;

export const education = [
  { degree: 'B.Tech Data Science', school: 'NST Rishihood University', detail: 'Newton School of Technology · 2024–2028' },
  { degree: 'BSc (Hons) in AI & ML', school: 'IIT Guwahati', detail: 'Studying in parallel' },
];

export const proof = [
  { title: 'Safcurl', detail: 'Full Stack Intern, 2026', href: '#safcurl' },
  { title: 'Kuadrant (CNCF)', detail: `${kuadrant.mergedCount} merged PRs`, href: '#activity' },
  { title: 'Founder', detail: 'OSS Grid', href: '#oss-grid' },
  { title: 'Education', detail: 'NST Rishihood × IIT Guwahati', href: '#education' },
];

export const about = [
  "I'm a Data Science student at NST Rishihood University, also studying AI & ML at IIT Guwahati. I like building complete features, from the UI and API to the database and deployment.",
  'I interned at Safcurl Technologies from April to August 2026. I worked on Razorpay billing webhooks, authentication and API routing, and Terraform-managed AWS EC2.',
  `I have ${kuadrant.mergedCount} merged PRs in Kuadrant's MCP Gateway, a CNCF project. I also run OSS Grid, a community and index for students preparing for GSoC and LFX.`,
];

export const recognition = [
  { title: 'WorldQuant BRAIN Research Consultant', detail: 'Quantitative alpha research' },
  { title: 'NST Excellence Grant', detail: 'To attend ETHGlobal Mumbai and Devcon 8' },
];

export const activities = [
  { title: 'Clutch', detail: 'Prediction-market app at ETHGlobal Mumbai' },
  { title: 'EduNerve', detail: 'NST Hackathon' },
  { title: 'Munimji', detail: 'Mumbai Hacks' },
  { title: 'MLH Global Hack Weeks', detail: 'Participant, including Hacktoberfest 2026' },
];

type Month = { value: string; label: string };

type Experience = {
  id: string;
  role: string;
  organization: string;
  start: Month;
  end?: Month;
  kind: string;
  details: string[];
  skills?: string[];
  link?: { href: string; label: string };
};

export const experience: Experience[] = [
  {
    id: 'founder',
    role: 'Founder',
    organization: 'OSS Grid',
    start: { value: '2026-09', label: 'Sep 2026' },
    kind: 'Open-source community',
    details: [
      'Built a free, no-login index of Google Summer of Code and LFX Mentorship organizations, past projects, and mentors.',
      'Scheduled GitHub Actions fetch and audit official data, then open a pull request when it changes.',
    ],
    skills: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Fuse.js', 'GitHub Actions'],
    link: { href: '#oss-grid', label: 'Read the OSS Grid case study' },
  },
  {
    id: 'kuadrant-experience',
    role: 'Open Source Contributor',
    organization: kuadrant.name,
    start: { value: '2026-06', label: 'Jun 2026' },
    end: { value: '2026-09', label: 'Sep 2026' },
    kind: 'CNCF project',
    details: [`${kuadrant.mergedCount} merged pull requests, including changes to controller readiness, router instrumentation, and chart configuration.`],
    link: { href: '#activity', label: 'See the Kuadrant pull requests' },
  },
  {
    id: 'safcurl',
    role: 'Full Stack Engineer Intern',
    organization: 'Safcurl Technologies',
    start: { value: '2026-04', label: 'Apr 2026' },
    end: { value: '2026-08', label: 'Aug 2026' },
    kind: 'Internship · Remote',
    details: [
      'Built Razorpay webhook handlers for billing flows with Resend email notifications.',
      'Worked on authentication and API routing.',
      'Provisioned AWS EC2 with Terraform and OIDC-based access.',
    ],
    skills: ['AWS', 'Terraform', 'Node.js', 'React', 'Razorpay', 'Resend'],
  },
];

export const skillGroups = [
  { label: 'Languages', skills: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { label: 'Frontend', skills: ['React', 'Next.js', 'Tailwind CSS', 'Zustand', 'Redux'] },
  { label: 'Backend', skills: ['Node.js', 'Express', 'FastAPI', 'Firebase'] },
  { label: 'Data', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma', 'Pandas', 'scikit-learn', 'LightGBM', 'MLflow'] },
  { label: 'Cloud and DevOps', skills: ['AWS', 'Docker', 'Terraform', 'GitHub Actions'] },
  { label: 'Testing', skills: ['Jest', 'Playwright'] },
];

export const stackOverview = ['TypeScript', 'Python', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS'];
