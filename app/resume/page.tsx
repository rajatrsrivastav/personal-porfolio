import ExtLink from "../../components/ExtLink";
import Link from "next/link";
import { access } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { email, github, linkedin } from "../../content/site";
import {
  EducationRows,
  ExperienceRows,
  SkillRows,
} from "../../components/PortfolioRecord";
import RuleDraw from "../../components/motion/RuleDraw";
import { CopyEmail, PrintButton } from "../v2/Islands";

export const metadata = { title: "Resume — Rajat Srivastav" };
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="band resume-section">
      <RuleDraw />
      <h2 className="label">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
export default async function Resume() {
  // TODO(rajat): add the final PDF export from the Newton portal.
  const pdf = "/rajat-srivastav-resume.pdf";
  const downloadable = await access(join(process.cwd(), "public", pdf)).then(
    () => true,
    () => false,
  );
  return (
    <main id="main-content" className="resume-page">
      <div className="resume-actions">
        {downloadable && (
          <a className="btn solid" href={pdf} download>
            Download PDF
          </a>
        )}
        <CopyEmail />
        <PrintButton />
      </div>
      <header className="document">
        <h1>Rajat Srivastav</h1>
        <p>AI Engineer · Full-Stack SDE · DevOps — India</p>
        <div className="resume-contact mono">
          <a href={`mailto:${email}`}>{email}</a>
          <ExtLink href={github}>GitHub</ExtLink>
          <ExtLink href={linkedin}>LinkedIn</ExtLink>
          <ExtLink href="https://ossgrid.tech">ossgrid.tech</ExtLink>
        </div>
      </header>
      <Section title="Experience">
        <ExperienceRows />
      </Section>
      <Section title="Projects">
        <article>
          <h3>
            <Link href="/work/tripeta">TripETA</Link> <small>In progress</small>
          </h3>
          <ul>
            <li>
              Dagster ingest of ~13M NYC taxi trips with schema contracts,
              idempotent reloads and quality gates.
            </li>
            <li>
              MLflow champion/challenger gate for LightGBM requires MAE
              improvement of ≥0.25 min and p95 latency &lt; 10 ms.
            </li>
            <li>
              Approval-gated GitHub Actions blue-green deployment with one-step
              rollback, unit tests and decision records.
            </li>
          </ul>
          <ExtLink href={github + "/TripETA"}>GitHub</ExtLink>
        </article>
        <article>
          <h3>
            <Link href="/work/termrent">TermRent</Link>
          </h3>
          <ul>
            <li>
              End-to-end encrypted LAN file transfer CLI and browser tool with
              QR phone pairing.
            </li>
            <li>
              Worker-based chunk encryption improved JS-fallback transfer from
              33 to 52 MiB/s in a 64 MiB local benchmark.
            </li>
            <li>ESLint, unit and Playwright E2E checks gate npm publishing.</li>
          </ul>
          <ExtLink href={github + "/termrent"}>GitHub</ExtLink> ·{" "}
          <ExtLink href="https://www.npmjs.com/package/termrent">npm</ExtLink>
        </article>
        <article>
          <h3>
            <Link href="/work/apna-hostel">Apna Hostel</Link>
          </h3>
          <ul>
            <li>
              Mobile-first hostel fee portal with Google sign-in, admin
              approvals and monthly rent generation.
            </li>
            <li>
              Partial payments and printable receipts on a PostgreSQL ledger.
            </li>
            <li>
              Cashfree server-side verification, idempotent webhooks and Vitest.
            </li>
          </ul>
          <ExtLink href={github + "/apna-hostel"}>GitHub</ExtLink> ·{" "}
          <ExtLink href="https://apna-hostel-zeta.vercel.app">Live</ExtLink>
        </article>
      </Section>
      <Section title="Skills">
        <SkillRows />
      </Section>
      <Section title="Education">
        <EducationRows />
      </Section>
      <Section title="Recognition">
        <p>
          WorldQuant BRAIN Research Consultant in quantitative alpha research.
        </p>
        <p>NST Excellence Grant to attend ETHGlobal Mumbai and Devcon 8.</p>
      </Section>
      <Section title="Extra-curricular">
        <p>
          Clutch (ETHGlobal Mumbai) · EduNerve (NST Hackathon) · Munimji (Mumbai
          Hacks) · MLH Global Hack Weeks and Hacktoberfest 2026
        </p>
      </Section>
    </main>
  );
}
