type ProjectMedia =
  | { kind: 'screenshot'; src: string; alt: string; host: string }
  | { kind: 'pipeline'; stages: ReadonlyArray<{ name: string; tool: string }> }
  | { kind: 'command'; command: string; steps: readonly string[] };

export type Project = {
  id: string;
  title: string;
  summary: string;
  problem: string;
  decision: string;
  result: string;
  status?: string;
  stack: readonly string[];
  live?: string;
  source?: string;
  media: ProjectMedia;
};

export const projects: Project[] = [
  {
    id: 'oss-grid',
    title: 'OSS Grid',
    summary: 'A free, no-login index for students exploring GSoC and LFX Mentorship.',
    problem: 'Past projects, mentors, and participating organizations are spread across program sites.',
    decision: 'Built a static-first index. Scheduled GitHub Actions fetch and audit official program data, then open a pull request so changes can be reviewed.',
    result: 'Students can browse both programs in one place without an account.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Fuse.js', 'GitHub Actions'],
    live: 'https://ossgrid.tech',
    source: 'https://github.com/rajatrsrivastav/ossgrid',
    media: { kind: 'screenshot', src: '/ossgrid.png', alt: 'OSS Grid’s mentorship program index', host: 'ossgrid.tech' },
  },
  {
    id: 'tripeta',
    title: 'TripETA',
    summary: 'An MLOps pipeline for predicting NYC taxi trip duration.',
    problem: 'A model trained in a lab needs a repeatable way to ingest data, compare models, and release them.',
    decision: 'Extended a lab template. Used Dagster to ingest about 13 million trips, an MLflow champion/challenger promotion gate, and a GitHub Actions blue-green deploy.',
    result: 'In progress. Prediction error and latency have yet to be measured.',
    status: 'In progress',
    stack: ['Python', 'Dagster', 'MLflow', 'LightGBM', 'GitHub Actions', 'Docker'],
    source: 'https://github.com/rajatrsrivastav/TripETA',
    media: {
      kind: 'pipeline',
      stages: [
        { name: 'Ingest trip data', tool: 'Dagster' },
        { name: 'Compare candidate and champion', tool: 'MLflow' },
        { name: 'Deploy the promoted model', tool: 'GitHub Actions' },
      ],
    },
  },
  {
    id: 'apna-hostel',
    title: 'Apna Hostel',
    summary: 'A mobile-first hostel fee portal for ITI and Diploma students.',
    problem: 'Residents need easy access to dues and receipts, including when they pay in installments.',
    decision: 'Built Google sign-in with admin approval and verified Cashfree payments with signed, idempotent webhooks.',
    result: 'The portal supports automated monthly rent, partial payments, and printable receipts.',
    stack: ['Next.js', 'TypeScript', 'Better Auth', 'Drizzle ORM', 'Neon PostgreSQL', 'Cashfree'],
    live: 'https://apna-hostel-zeta.vercel.app',
    source: 'https://github.com/rajatrsrivastav/apna-hostel',
    media: { kind: 'screenshot', src: '/apna-hostel.png', alt: 'Apna Hostel fee portal', host: 'apna-hostel-zeta.vercel.app' },
  },
  {
    id: 'termrent',
    title: 'TermRent',
    summary: 'An encrypted file-transfer CLI for devices on the same local network.',
    problem: 'Moving a file between a phone and a desktop should work even without accounts or an external upload.',
    decision: 'The CLI starts a local relay and displays a QR code for the browser transfer page. The browser encrypts files before sending them through the relay.',
    result: 'Devices can send files both ways. Interrupted transfers require a resend.',
    stack: ['Node.js'],
    source: 'https://github.com/rajatrsrivastav/termrent',
    media: { kind: 'command', command: 'npx termrent', steps: ['Start the local relay', 'Scan the QR code', 'Choose a file in the browser'] },
  },
];
