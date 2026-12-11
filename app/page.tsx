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
          <div className="eyebrow">
            <span className="label">Index · 2026</span>
            <span className="dash"></span>
            <span className="label">Software engineer · India</span>
          </div>
          <h1>
            Full-stack engineer who ships{" "}
            <span className="serif">to production</span> and{" "}
            <span className="serif">
              upstream<span className="sig">.</span>
            </span>
          </h1>
          <p className="lede">
            I build payment flows, CLIs and data pipelines. Studying at{" "}
            <b>Newton School of Technology, Rishihood University</b> and{" "}
            <b>IIT Guwahati</b>. Previously full-stack intern at <b>Safcurl</b>;
            8 merged PRs in <b>Kuadrant MCP Gateway</b> (CNCF); founder of{" "}
            <b>OSS Grid</b>.
          </p>
          <div className="cta">
            <Link className="btn solid" href="/resume">
              Read résumé <span className="kbd">R</span>
            </Link>
            <CopyEmail />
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
              <span>Looking for SDE / full-stack internships</span>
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
              <span>Education</span>
              <span>03</span>
            </div>
            <div className="tb-val">
              B.Tech Data Science, NST Rishihood
              <br />
              BS AI & ML, IIT Guwahati{" "}
              <span className="mono" style={{ color: "var(--ink-3)" }}>
                ’24–’28
              </span>
            </div>
          </div>
          <div className="tb-row">
            <div className="label">
              <span>Now</span>
              <span>04</span>
            </div>
            <div className="tb-val">{now.trim()}</div>
          </div>
          <div className="tb-row">
            <div className="label">
              <span>Stack</span>
              <span>05</span>
            </div>
            <div
              className="tb-val mono"
              style={{ fontSize: "12.5px", color: "var(--ink-2)" }}
            >
              TypeScript · Next.js · Node
              <br />
              PostgreSQL · Docker · Terraform
            </div>
          </div>
        </aside>
      </section>

      <section className="band proof">
        <span className="full-rule"></span>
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
            5<sup>MO</sup>
          </div>
          <p>
            <Link href="/resume">
              full-stack intern at Safcurl, Apr–Aug 2026
            </Link>
          </p>
        </div>
        <div>
          <div className="num">
            ~13M<sup>ROWS</sup>
          </div>
          <p>
            <Link href="https://github.com/rajatrsrivastav/TripETA">
              NYC taxi trips ingested by the TripETA pipeline
            </Link>
          </p>
        </div>
        <div>
          <div className="num">
            33→52<sup>MIB/S</sup>
          </div>
          <p>
            <Link href="https://github.com/rajatrsrivastav/termrent#readme">
              TermRent JS-fallback transfer, 64 MiB benchmark
            </Link>
          </p>
        </div>
      </section>

      <section className="band" id="work">
        <span className="full-rule"></span>
        <div className="shead">
          <span className="label">§ 01</span>
          <h2>
            Selected <span className="serif">work</span>
          </h2>
          <span className="aside">4 projects · explore the work</span>
        </div>

        <article className="proj">
          <div className="idx">
            <div className="n">01</div>
          </div>
          <div className="body">
            <h3>
              <Link href="/work/termrent">TermRent</Link>{" "}
              <span className="tag">npm{version ? ` · v${version}` : ""}</span>
            </h3>
            <p className="what">
              Encrypted file transfer between terminals and browsers on the same
              network. Start a room, join from another terminal or scan the QR
              code with a phone.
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
              <a href="https://github.com/rajatrsrivastav/termrent">GitHub</a>
              <a href="https://www.npmjs.com/package/termrent">npm</a>
              <Link href="/work/termrent">Case study</Link>
            </div>
          </div>
          <div className="demo">
            <Demo kind="Terminal" />
          </div>
        </article>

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
              An MLOps pipeline that predicts NYC taxi trip duration. The point
              is the release process: a model only ships when it beats the
              current one on accuracy and latency.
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
              <a href="https://github.com/rajatrsrivastav/TripETA">GitHub</a>
              <a href="https://github.com/rajatrsrivastav/TripETA">Decisions</a>
            </div>
          </div>
          <div className="demo">
            <Demo kind="Pipeline" />
          </div>
        </article>

        <div className="rowlist">
          <div className="r">
            <span className="k">03</span>
            <span className="t">
              Apna Hostel
              <small>Fee portal with Cashfree and idempotent webhooks</small>
            </span>
            <span className="m">Next.js · Drizzle · Neon</span>
            <a className="a" href="https://apna-hostel-zeta.vercel.app">
              Live ↗
            </a>
          </div>
          <div className="r">
            <span className="k">04</span>
            <span className="t">
              OSS Grid
              <small>Directory of GSoC and LFX orgs, synced by CI</small>
            </span>
            <span className="m">Founder · 2026–</span>
            <a className="a" href="https://ossgrid.tech">
              ossgrid.tech ↗
            </a>
          </div>
        </div>
      </section>

      <section className="band" id="open-source">
        <span className="full-rule"></span>
        <div className="shead">
          <span className="label">§ 02</span>
          <h2>
            Kuadrant <span className="serif">ledger</span>
          </h2>
          <span className="aside mono">Kuadrant/mcp-gateway · CNCF</span>
        </div>
        <Ledger />
      </section>

      <section className="band" id="skills">
        <span className="full-rule"></span>
        <div className="shead">
          <span className="label">§ 03</span>
          <h2>
            Skills <span className="serif">& record</span>
          </h2>
          <span className="aside">Only what I have shipped with</span>
        </div>
        <div className="rowlist" style={{ borderTop: "1px solid var(--rule)" }}>
          <div className="sk">
            <span className="k">Languages</span>
            <span className="v">
              TypeScript<span>/</span>JavaScript<span>/</span>Python
              <span>/</span>SQL<span>/</span>Bash
            </span>
          </div>
          <div className="sk">
            <span className="k">Product</span>
            <span className="v">
              React<span>/</span>Next.js<span>/</span>Node.js<span>/</span>
              Express<span>/</span>Tailwind<span>/</span>Zustand
            </span>
          </div>
          <div className="sk">
            <span className="k">Data</span>
            <span className="v">
              PostgreSQL<span>/</span>MongoDB<span>/</span>Prisma<span>/</span>
              Drizzle<span>/</span>MLflow<span>/</span>LightGBM
            </span>
          </div>
          <div className="sk">
            <span className="k">Infra</span>
            <span className="v">
              Docker<span>/</span>GitHub Actions<span>/</span>Terraform
              <span>/</span>AWS EC2<span>/</span>Playwright
            </span>
          </div>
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

      <footer className="band">
        <span className="full-rule"></span>
        <div className="foot">
          <div>
            <div className="label" style={{ marginBottom: "16px" }}>
              § 04 — Contact
            </div>
            <div className="big">
              <a href="mailto:rajatrsrivastav810@gmail.com">Say hello</a> — it’s{" "}
              <Clock initial={initialTime} compact /> here, IST.
            </div>
          </div>
          <div className="meta">
            <a href="https://github.com/rajatrsrivastav">GitHub</a>
            <br />
            <a href="https://www.linkedin.com/in/rajatrsrivastav/">LinkedIn</a>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "end",
            gap: "24px",
            padding: "0 var(--pad) 28px",
          }}
        >
          <Activity />
          <div className="label" style={{ lineHeight: "1.8" }}>
            GitHub · last 12 months
            <br />
            <span style={{ color: "var(--signal)" }}>■</span> today
          </div>
        </div>
        <div className="colophon">
          <span>⌘K command · T theme · R résumé</span>
          <span>Set in Geist & Instrument Serif · Built with Next.js</span>
        </div>
      </footer>
    </main>
  );
}
