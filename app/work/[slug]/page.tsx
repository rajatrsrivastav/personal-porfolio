import ExtLink from "../../../components/ExtLink";
import Link from "next/link";
import { notFound } from "next/navigation";
const projects = {
  termrent: {
    name: "TermRent",
    problem:
      "Transfer files between terminals and browsers on the same network.",
    decisions:
      "End-to-end encryption, QR phone pairing and resumable transfers.",
    numbers:
      "JS fallback throughput improved from 33.4 to 51.9 MiB/s in a 64 MiB local benchmark.",
    url: "https://github.com/rajatrsrivastav/termrent",
  },
  tripeta: {
    name: "TripETA",
    problem:
      "Predict NYC taxi trip duration with a repeatable model release pipeline.",
    decisions:
      "Dagster ingestion, schema contracts and an MLflow champion/challenger gate. Approval-gated blue-green deployment retains a rollback path.",
    numbers:
      "Approximately 13 million trips. Promotion requires MAE improvement of at least 0.25 minutes and p95 latency below 10 ms.",
    url: "https://github.com/rajatrsrivastav/TripETA",
  },
  "apna-hostel": {
    name: "Apna Hostel",
    problem: "Help hostel residents view and pay their fees.",
    decisions:
      "Better Auth, Drizzle and Neon Postgres. Cashfree payments use server-side verification and idempotent webhooks.",
    numbers: null,
    url: "https://github.com/rajatrsrivastav/apna-hostel",
  },
};
export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];
  if (!project) notFound();
  return (
    <main id="main-content" className="document">
      <Link href="/#work">Selected work</Link>
      <h1>{project.name}</h1>
      <h2>Problem</h2>
      <p>{project.problem}</p>
      <h2>Decisions</h2>
      <p>{project.decisions}</p>
      {project.numbers && (
        <>
          <h2>Numbers</h2>
          <p>{project.numbers}</p>
        </>
      )}
      <ExtLink href={project.url}>Source and implementation details</ExtLink>
    </main>
  );
}
