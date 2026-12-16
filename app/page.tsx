import ExtLink from "../components/ExtLink";
import {
  EducationRows,
  ExperienceRows,
  SkillRows,
} from "../components/PortfolioRecord";
import Reveal from "../components/motion/Reveal";
import RuleDraw from "../components/motion/RuleDraw";
import { dates, email, github, linkedin, resumeUrl } from "../content/site";
import { Demo } from "./v2/Demo";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getTermRentVersion } from "./v2/data";
import Activity from "./v2/Activity";
import Link from "next/link";
import { Clock, CopyEmail } from "./v2/Islands";
import Ledger from "./v2/Ledger";
export const revalidate = 86400;
export default async function Page() {
  const version = await getTermRentVersion();
  const now = await readFile(join(process.cwd(), "content/now.md"), "utf8");
  const initialTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-main">
          <p className="eyebrow label">Based in India</p>
          <h1>
            AI, full-stack & DevOps engineer who ships{" "}
            <span className="serif">to production</span> and{" "}
            <span className="serif">
              upstream<span className="sig">.</span>
            </span>
          </h1>
          <p className="lede">
            I build ML pipelines, payment flows and CLIs, and ship them to production.
          </p>
          <div className="cta">
            <ExtLink className="btn solid" href={resumeUrl}>
              Resume <span className="kbd">R</span>
            </ExtLink>
            <CopyEmail />
            <a className="btn" href="/terminal/">Open terminal portfolio</a>
            <ExtLink className="hero-social" href={github}>
              GitHub ↗
            </ExtLink>
          </div>
        </div>
        <aside className="titleblock">
          <div className="tb-row">
            <div className="label">
              <span>Status</span>
              <span>01</span>
            </div>
            <div className="tb-val seek">
              <i></i>
              <span>Open to internships</span>
            </div>
          </div>
          <div className="tb-row">
            <div className="label">
              <span>Local time</span>
              <span>02</span>
            </div>
            <Clock initial={initialTime} />
          </div>
          <div className="tb-row">
            <div className="label">
              <span>Now</span>
              <span>03</span>
            </div>
            <div className="tb-val">{now.trim()}</div>
          </div>
          <div className="tb-row">
            <div className="label">
              <span>Stack</span>
              <span>04</span>
            </div>
            <div
              className="tb-val mono"
              style={{ fontSize: "12.5px", color: "var(--ink-2)" }}
            >
              Python · TypeScript · LightGBM
              <br />
              MLflow · Next.js · Docker · Terraform
            </div>
          </div>
        </aside>
      </section>

      <section className="band proof">
        <RuleDraw />
        <div>
          <div className="num">
            8<sup>PRS</sup>
          </div>
          <p>
            <Link href="/open-source">
              merged in Kuadrant MCP Gateway, a CNCF project
            </Link>
          </p>
        </div>
        <div>
          <div className="num">
            5<sup>MONTHS</sup>
          </div>
          <p>
            <ExtLink href={resumeUrl}>
              full-stack intern at Safcurl, {dates.safcurl}
            </ExtLink>
          </p>
        </div>
        <div>
          <div className="num">
            {/* TODO(rajat): Confirm Dagster ran the ~13M-row ingest. If not, use
                “NYC taxi trips the TripETA pipeline is built to ingest” below. */}
            ~13M<sup>ROWS</sup>
          </div>
          <p>
            <ExtLink href="https://github.com/rajatrsrivastav/TripETA">
              NYC taxi trips ingested by the TripETA pipeline
            </ExtLink>
          </p>
        </div>
        <div>
          <div className="num">
            33→52<sup>MIB/S</sup>
          </div>
          <p>
            <ExtLink href="https://github.com/rajatrsrivastav/termrent#measured-transfer-speed">
              TermRent JS-fallback transfer, 64 MiB local benchmark
            </ExtLink>
          </p>
        </div>
      </section>

      <section className="band" id="about">
        <RuleDraw />
        <div className="shead">
          <span className="label">§ 01</span>
          <h2>
            About <span className="serif">me</span>
          </h2>
        </div>
        <Reveal>
          <ul>
            <li>
              I'm an <b>AI, full-stack and DevOps engineer</b> — I build ML
              pipelines, payment flows and CLIs in Python and TypeScript.
            </li>
            <li>
              I interned as a <b>Full Stack Engineer at Safcurl</b> ({dates.safcurl}):
              Razorpay billing webhooks, authentication across backend
              services, and Terraform-provisioned AWS.
            </li>
            <li>
              I contribute upstream — <b>8 merged PRs in Kuadrant MCP Gateway</b>{" "}
              (CNCF) — and founded <b>OSS Grid</b>, a free directory of GSoC and
              LFX orgs.
            </li>
          </ul>
        </Reveal>
      </section>

      <section className="band" id="work">
        <RuleDraw />
        <div className="shead">
          <span className="label">§ 02</span>
          <h2>
            Selected <span className="serif">work</span>
          </h2>
        </div>

        <Reveal>
          <article className="proj">
            <div className="idx">
              <div className="n">01</div>
            </div>
            <div className="body">
              <h3>
                <Link href="/work/termrent">TermRent</Link>{" "}
                <span className="tag">
                  npm{version ? ` · v${version}` : ""}
                </span>
              </h3>
              <p className="what">
                Encrypted file transfer between terminals and browsers on the
                same network. Start a room, join from another terminal or scan
                the QR code with a phone.
              </p>
              <dl className="facts">
                <div>
                  <dt>Crypto</dt>
                  <dd>
                    AES-GCM per 256 KiB chunk, key stays in the URL fragment
                  </dd>
                </div>
                <div>
                  <dt>Resume</dt>
                  <dd>Reload a phone mid-transfer; it rejoins and continues</dd>
                </div>
                <div>
                  <dt>Tests</dt>
                  <dd>Playwright E2E on Chromium, Firefox, WebKit in CI</dd>
                </div>
              </dl>
              <div className="links">
                <ExtLink href="https://github.com/rajatrsrivastav/termrent">GitHub</ExtLink>
                <ExtLink href="https://www.npmjs.com/package/termrent">npm</ExtLink>
                <Link href="/work/termrent">Case study</Link>
                <a href="/terminal/?session=termrent">Share files</a>
              </div>
            </div>
            <div className="demo">
              <Demo kind="Terminal" />
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article className="proj">
            <div className="idx">
              <div className="n">02</div>
            </div>
            <div className="body">
              <h3>
                <Link href="/work/tripeta">TripETA</Link>{" "}
                <span className="tag prog">In progress</span>
              </h3>
              <p className="what">
                An MLOps pipeline that predicts NYC taxi trip duration. The
                point is the release process: a model only ships when it beats
                the current one on accuracy and latency.
              </p>
              <dl className="facts">
                <div>
                  <dt>Gate</dt>
                  <dd>
                    Promote only if MAE improves ≥0.25 min and p95 &lt; 10 ms
                  </dd>
                </div>
                <div>
                  <dt>Deploy</dt>
                  <dd>Approval-gated blue-green via GitHub Actions</dd>
                </div>
                <div>
                  <dt>Log</dt>
                  <dd>Decision records committed with the code</dd>
                </div>
              </dl>
              <div className="links">
                <ExtLink href="https://github.com/rajatrsrivastav/TripETA">GitHub</ExtLink>
                <ExtLink href="https://github.com/rajatrsrivastav/TripETA">
                  Decisions
                </ExtLink>
              </div>
            </div>
            <div className="demo">
              <Demo kind="Pipeline" />
            </div>
          </article>
        </Reveal>

        <div className="rowlist">
          <div className="r">
            <span className="k">03</span>
            <span className="t">
              Apna Hostel
              <small>
                Hostel fee portal with Cashfree server-side verification and
                idempotent webhooks
              </small>
            </span>
            <span className="m">Next.js · Drizzle · Neon</span>
            <ExtLink className="a" href="https://apna-hostel-zeta.vercel.app">
              Live ↗
            </ExtLink>
          </div>
          <div className="r">
            <span className="k">04</span>
            <span className="t">
              OSS Grid
              <small>
                Free directory of GSoC and LFX orgs, synced and verified by
                GitHub Actions
              </small>
            </span>
            <span className="m">Founder<br />{dates.ossGrid}</span>
            <ExtLink className="a" href="https://ossgrid.tech">
              ossgrid.tech ↗
            </ExtLink>
          </div>
        </div>
      </section>

      <section className="band" id="experience">
        <RuleDraw />
        <div className="shead">
          <span className="label">§ 03</span>
          <h2>
            Experience <span className="serif">& Education</span>
          </h2>
        </div>
        <Reveal>
          <ExperienceRows />
        </Reveal>
        <h3 className="record-subhead label">Education</h3>
        <Reveal>
          <EducationRows />
        </Reveal>
      </section>
      <section className="band" id="open-source">
        <RuleDraw />
        <div className="shead">
          <span className="label">§ 04</span>
          <h2>
            Kuadrant <span className="serif">ledger</span>
          </h2>
          <span className="aside mono">Kuadrant/mcp-gateway · CNCF</span>
        </div>
        <Ledger />
      </section>

      <section className="band" id="skills">
        <RuleDraw />
        <div className="shead">
          <span className="label">§ 05</span>
          <h2>
            Skills <span className="serif">& record</span>
          </h2>
        </div>
        <div className="rowlist" style={{ borderTop: "1px solid var(--rule)" }}>
          <Reveal>
            <SkillRows />
          </Reveal>
          <div className="r">
            <span className="k">Record</span>
            <span className="t">
              WorldQuant BRAIN
              <small>Research Consultant, quantitative alpha research</small>
            </span>
            <span className="m">2026</span>
            <span className="a"></span>
          </div>
          <div className="r">
            <span className="k">Grant</span>
            <span className="t">
              NST Excellence Grant
              <small>to attend ETHGlobal Mumbai and Devcon 8</small>
            </span>
            <span className="m">2026</span>
            <span className="a"></span>
          </div>
          <div className="r">
            <span className="k">Hackathons</span>
            <span className="t">
              Clutch<small>ETHGlobal Mumbai</small>  ·  EduNerve
              <small>NST</small>  ·  Munimji<small>Mumbai Hacks</small>
            </span>
            <span className="m">+ MLH Hack Weeks</span>
            <span className="a"></span>
          </div>
        </div>
      </section>

      <footer className="band" id="contact">
        <RuleDraw />
        <Reveal>
          <div className="foot">
            <div>
              <p className="label">Contact</p>
              <div className="big">
                <a href={`mailto:${email}`}>Say hello</a>
                {" — it’s "}
                <Clock initial={initialTime} compact />
                {" IST."}
              </div>
              <div className="contact-actions">
                <a className="mono" href={`mailto:${email}`}>
                  {email}
                </a>
                <CopyEmail />
            <a className="btn" href="/terminal/">Open terminal portfolio</a>
              </div>
            </div>
            <div className="meta">
              <ExtLink href={github}>GitHub ↗</ExtLink>
              <br />
              <ExtLink href={linkedin}>LinkedIn ↗</ExtLink>
            </div>
          </div>
          <Activity />
        </Reveal>
        <div className="colophon">
          <span>© 2026 Rajat Srivastav</span>
          <span>⌘K</span>
        </div>
      </footer>
    </main>
  );
}
