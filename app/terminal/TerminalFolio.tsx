"use client";

import { useEffect, useRef, useState } from "react";
import { education, email, experience, github, linkedin, resumeUrl, skills } from "../../content/site";

import type { WebContainer, WebContainerProcess } from "@webcontainer/api";
import type { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import styles from "./terminal.module.css";

const routes = {
  home: "/", work: "/#work", writing: "/writing/", blog: "/blog/",
  "open-source": "/open-source/", contributions: "/contributions/",
  resume: "/resume/", termrent: "/work/termrent/",
};

const commands: Record<string, string> = {
  about: "Rajat Srivastav · AI, full-stack and DevOps engineer based in India.",
  work: experience.map(item => `${item.title} · ${item.org}\n${item.bullets.join("\n")}`).join("\n\n"),
  projects: "OSSGrid · Open-source mentorship directory\nTermrent · Encrypted file transfer\nTripETA · MLOps pipeline\nApna Hostel · Hostel management\n\nUse open work or open termrent to explore.",
  skills: skills.map(([label, tools]) => `${label}\n${tools}`).join("\n\n"),
  education: education.map(item => item.join(" · ")).join("\n"),
  contact: [email, github, linkedin].join("\n"),
  resume: resumeUrl,
  termrent: "Select Termrent above to run the CLI.",
  help: "about · work · projects · skills · education · contact · resume · termrent\nls · clear · open <page>\nSelect Termrent above to launch the CLI. Use ↑ and ↓ to recall commands.",
};

const folioPackage = JSON.stringify({
  name: "rajat-terminal-folio",
  private: true,
  scripts: { start: "node folio.mjs", termrent: "termrent --port 3000 --no-qr" },
  dependencies: { termrent: "1.1.0" },
});

const folioScript = `import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";

const commands = ${JSON.stringify(commands)};
const pages = ${JSON.stringify(Object.fromEntries(
  Object.entries(routes).map(([name, path]) => [name, new URL(path, "https://rajatsrivastav.dev").href]),
))};
const terminal = createInterface({ input: stdin, output: stdout, prompt: "rajat@portfolio $ " });

console.log("Rajat Srivastav · Terminal portfolio");
console.log("Type help to explore. Type exit for the shell.");
terminal.prompt();
terminal.on("line", line => {
  const command = line.trim();
  if (command === "exit") {
    terminal.close();
    return;
  }
  if (command === "clear") console.clear();
  else if (command === "help") console.log("about · work · projects · skills · education · contact · resume · termrent · ls · open <page> · clear · exit");
  else if (command === "ls") console.log(Object.keys(pages).join("  "));
  else if (command.startsWith("open ") && Object.hasOwn(pages, command.slice(5).trim())) {
    console.log(pages[command.slice(5).trim()]);
  }
  else if (command === "termrent" || command === "run termrent") {
    terminal.close();
    process.exitCode = 42;
    return;
  }
  else if (Object.hasOwn(commands, command)) console.log(commands[command]);
  else if (command) console.log("Unknown command. Type help for available commands.");
  terminal.prompt();
});
`;

const sessions = ["Portfolio", "Shell", "Termrent"] as const;
type Session = typeof sessions[number];

export default function TerminalFolio() {
  const root = useRef<HTMLElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Session>("Portfolio");
  const [status, setStatus] = useState("Starting Node.js…");
  const [error, setError] = useState("");
  const [canExpand, setCanExpand] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const select = useRef<(name: Session) => void>(() => {});

  useEffect(() => {
    setCanExpand(document.fullscreenEnabled);
    const host = panels.current!;
    let disposed = false;
    let runtime: WebContainer | undefined;
    let current: Session = new URLSearchParams(location.search).get("session") === "termrent"
      ? "Termrent" : "Portfolio";
    setActive(current);
    const terminals = new Map<Session, Terminal>();
    const observer = new ResizeObserver(() => resize());
    let resize = () => {};
    const updateFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    const timeout = window.setTimeout(() => {
      if (!disposed) setError("Startup is taking longer than expected. Check WebContainer access in your browser.");
    }, 45000);

    async function boot() {
      if (!window.crossOriginIsolated) throw new Error("Isolation unavailable");
      const [{ WebContainer }, { Terminal }, { FitAddon }] = await Promise.all([
        import("@webcontainer/api"), import("@xterm/xterm"), import("@xterm/addon-fit"),
        document.fonts.ready,
      ]);
      if (disposed) return;
      const vm = await WebContainer.boot({ workdirName: "rajat" });
      if (disposed) return vm.teardown();
      runtime = vm;
      await vm.mount({
        "package.json": { file: { contents: folioPackage } },
        "folio.mjs": { file: { contents: folioScript } },
      });
      if (disposed) return;
      window.clearTimeout(timeout);
      setError("");
      const fits = new Map<Session, InstanceType<typeof FitAddon>>();
      const processes = new Map<Session, WebContainerProcess>();
      const colors = getComputedStyle(host);
      const dimensions = (term: Terminal) => ({ cols: term.cols, rows: term.rows });
      resize = () => {
        const term = terminals.get(current);
        if (!term || !host.clientWidth || !host.clientHeight) return;
        term.options.fontSize = host.clientWidth < 600 ? 13 : 16;
        fits.get(current)?.fit();
        processes.get(current)?.resize(dimensions(term));
      };
      observer.observe(host);

      async function run(name: Session, term: Terminal, program: string, args: string[]) {
        const proc = await vm.spawn(program, args, { terminal: dimensions(term) });
        if (disposed) return;
        processes.set(name, proc);
        const input = proc.input.getWriter();
        const listener = term.onData(data => { void input.write(data).catch(() => {}); });
        const output = proc.output.pipeTo(new WritableStream({
          write(data) { if (!disposed) term.write(data); },
        }));
        try {
          const [code] = await Promise.all([proc.exit, output]);
          return code;
        } finally {
          processes.delete(name);
          listener.dispose();
          input.releaseLock();
        }
      }

      async function start(name: Session, term: Terminal) {
        if (name === "Termrent") {
          term.writeln("Installing Termrent 1.1.0 in this browser…");
          const code = await run(name, term, "npm", ["install", "--no-audit", "--no-fund"]);
          if (disposed) return;
          if (code === 0) await run(name, term, "npm", ["run", "termrent"]);
          else term.writeln("Install failed. Retry with npm install && npm run termrent");
        } else if (name === "Portfolio") {
          const code = await run(name, term, "node", ["folio.mjs"]);
          if (disposed) return;
          if (code === 42) {
            show("Termrent");
            return;
          }
          show("Shell");
          return;
        }
        if (!disposed) await run(name, term, "jsh", []);
      }

      function show(name: Session) {
        current = name;
        setActive(name);
        setStatus("Node.js ready");
        for (const [key, term] of terminals) term.element!.hidden = key !== name;
        let term = terminals.get(name);
        if (!term) {
          term = new Terminal({
            cursorBlink: true, lineHeight: 1.3, fontFamily: getComputedStyle(host).fontFamily,
            theme: { background: colors.backgroundColor, foreground: "#ece9e2", cursor: "#ff765d",
              selectionBackground: "#754333", green: "#8ace9c", blue: "#97bfff" },
          });
          const fit = new FitAddon();
          term.loadAddon(fit);
          term.open(host);
          terminals.set(name, term);
          fits.set(name, fit);
          resize();
          const session = term;
          let failed = false;
          void start(name, session).catch(() => {
            failed = true;
            if (!disposed) setError("Session interrupted. Restart the terminal to reconnect.");
          }).finally(() => {
            if (disposed) return;
            session.dispose();
            terminals.delete(name);
            fits.delete(name);
            if (!failed && current === name) show("Portfolio");
          });
        }
        resize();
        term.focus();
      }
      select.current = show;
      show(current);
    }
    select.current = name => { current = name; setActive(name); };
    void boot().catch(() => {
      window.clearTimeout(timeout);
      if (!disposed) setError("Node.js could not start. Try Chrome or Edge with WebContainers enabled.");
    });
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      observer.disconnect();
      document.removeEventListener("fullscreenchange", updateFullscreen);
      terminals.forEach(term => term.dispose());
      runtime?.teardown();
    };
  }, []);

  return (
    <main id="main-content" className={styles.workspace} ref={root}>
      <header className={styles.header}>
        {/* A document navigation leaves the isolated browser context. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="brand"><span className="mark">RS</span>Rajat Srivastav</a>
        <span className={styles.status} role="status">{error ? "Disconnected" : status}</span>
        {canExpand && <button className="cmd" onClick={() => {
          if (document.fullscreenElement) void document.exitFullscreen();
          else void root.current?.requestFullscreen?.().catch(() => {});
        }}>{fullscreen ? "Exit fullscreen" : "Fullscreen"}</button>}
      </header>
      <nav className={styles.tabs} aria-label="Terminal sessions">
        {sessions.map(name => <button key={name} aria-pressed={active === name}
          onClick={() => select.current(name)}>{name}</button>)}
        <a href="/share/" style={{ color: "var(--signal-ink)", marginLeft: "auto" }}>Share files ↗</a>
      </nav>
      {status.startsWith("Starting") && !error && <div className={styles.loading} role="status">Preparing your browser sandbox…</div>}
      <div className={styles.screen} ref={panels} aria-label={active + " terminal"} />
      {error && <div className={styles.error} role="alert">{error}
        <button className="cmd" onClick={() => location.reload()}>Restart</button>
      </div>}
      <footer className={styles.footer}>
        <span>{active === "Portfolio" ? "help · projects · skills · contact · exit" :
          active === "Shell" ? "Try node -v or npm start" : "↑ ↓ Choose · Enter Select · q Quit"}</span>
        <span>Browser sandbox · WebContainers</span>
      </footer>
    </main>
  );
}
