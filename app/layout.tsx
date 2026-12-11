import { MotionProvider } from "../components/motion/Reveal";
import ScrollRail from "../components/motion/ScrollRail";
import Link from "next/link";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Tools } from "./v2/Tools";
import "./globals.css";
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "optional",
});
const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "optional",
  preload: false,
});
const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "optional",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://rajatsrivastav.dev"),
  title: "Rajat Srivastav · AI Engineer · Full-Stack SDE · DevOps",
  description:
    "AI engineering, full-stack software and DevOps. ML pipelines, payment flows and command-line tools.",
};
const themeScript =
  "try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-v2-theme')==='dark'?'dark':'light'}catch{}";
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
      <body className="gutters">
        <MotionProvider>
          <ScrollRail />
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <div className="frame">
            <header className="top">
              <Link className="brand" href="/">
                <span className="mark">RS</span>
                <span className="brand-name">Rajat Srivastav</span>
              </Link>
              <nav className="nav" aria-label="Main navigation">
                <Link href="/#work">Work</Link>
                <Link href="/open-source">Open source</Link>
                <Link href="/writing">Writing</Link>
                <Link href="/resume">Resume</Link>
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
