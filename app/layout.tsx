import PageViews from "./PageViews";
import { MotionProvider } from "../components/motion/Reveal";
import ScrollRail from "../components/motion/ScrollRail";
import Link from "next/link";
import type { Metadata } from "next";
import { geist, mono, serif } from "./fonts";
import { Tools } from "./v2/Tools";
import ExtLink from "../components/ExtLink";
import { resumeUrl } from "../content/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://rajatsrivastav.dev"),
  title: "Rajat Srivastav · AI Engineer · Full-Stack SDE · DevOps",
  description:
    "AI engineering, full-stack software and DevOps. ML pipelines, payment flows and command-line tools.",
};
const themeScript = `(() => {
  let saved;
  try { saved = localStorage.getItem('portfolio-v2-theme'); } catch {}
  document.documentElement.dataset.theme = saved === 'dark' || saved === 'light'
    ? saved
    : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geist.variable} ${mono.variable} ${serif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="gutters"><PageViews/>
        <MotionProvider>
          <ScrollRail />
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <div className="frame">
            <header className="top">
              <Link className="brand" href="/" prefetch={false}>
                <span className="mark">RS</span>
                <span className="brand-name">Rajat Srivastav</span>
              </Link>
              <nav className="nav" aria-label="Main navigation">
                <Link href="/#work">Work</Link>
                <Link href="/open-source">Open source</Link>
                <Link href="/writing">Writing</Link>
                <ExtLink href={resumeUrl}>Resume</ExtLink>
                <Tools />
              </nav>
            </header>
            {children}
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
