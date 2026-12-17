"use client";

import { GitPullRequest, ChartNoAxesColumn, CalendarDays, BookOpen, ArrowUpRight, ChevronsUpDown, CornerDownLeft, FolderGit2, HelpCircle, Maximize2, Minimize2, Send, SquareTerminal, UserRound, Wrench, Mail } from "lucide-react";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState } from "react";
import contributions from "../../content/terminal-github.json";
import featured from "../../content/kuadrant-prs.json";
import { writing } from "../../content/writing";
import { education, email, experience, github, linkedin, resumeUrl, skills } from "../../content/site";

import type { WebContainer, WebContainerProcess } from "@webcontainer/api";
import type { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { followTheme } from "./theme";
import { compactMenu } from "./compactMenu";
import { browserMenu } from "./browserMenu";
import TransferPanel, { type TransferControls } from "./sharing/TransferPanel";
import styles from "./terminal.module.css";

const routes = {
  home: "/", work: "/#work", writing: "/writing/", blog: "/blog/",
  "open-source": "/open-source/", contributions: "/contributions/",
  resume: "/resume/", termrent: "/work/termrent/",
};

const commandNames = [
  "oss", "prs", "pr", "kuadrant", "stats", "heatmap", "streak", "repos", "repo",
  "languages", "writing", "now", "github", "timeline", "shuffle",
  "about", "work", "projects", "skills", "education", "contact", "resume",
  "help", "open", "xdg-open", "pages", "share", "termrent",
];
const sitePages = Object.fromEntries(Object.entries(routes).map(([name, path]) =>
  [name, new URL(path, "https://rajatsrivastav.dev").href]));
const destinations = new Set([github, linkedin, resumeUrl, "mailto:" + email, ...Object.values(sitePages),
  ...writing.map(post => post.url),
  ...contributions.repos.map(repo => github + "/" + repo.name),
  ...contributions.prs.flatMap(pr => ["https://github.com/" + pr.repo, "https://github.com/" + pr.repo + "/pull/" + pr.number]),
  ...featured.map(([, id]) => "https://github.com/Kuadrant/mcp-gateway/pull/" + id),
]);
const profile = JSON.stringify({
  education, email, experience, github, linkedin, resumeUrl, skills, contributions, featured, writing,
  pages: sitePages,
});

const folioPackage = JSON.stringify({
  name: "rajat-terminal-folio",
  private: true,
  scripts: { start: "node folio.mjs help", termrent: "termrent --port 3000 --no-qr" },
  dependencies: { termrent: "1.1.0" },
});

// Each command runs as a Node executable inside the browser filesystem.
const installCommands = `
const fs = require("node:fs");
fs.mkdirSync(".folio", { recursive: true });
for (const name of ${JSON.stringify(commandNames)}) {
  const script = "#!/usr/bin/env node" + String.fromCharCode(10) + "process.argv.splice(2, 0, " + JSON.stringify(name) + "); import('../folio.mjs');";
  fs.writeFileSync(".folio/" + name, script, { mode: 0o755 });
}
`;

const sessions = ["Explore", "Shell", "Termrent"] as const;
const sessionIcons = { Explore: UserRound, Shell: SquareTerminal, Termrent: Send };
const shortcuts = [
  ["about", UserRound], ["projects", FolderGit2], ["oss", GitPullRequest], ["prs", BookOpen], ["stats", ChartNoAxesColumn],
  ["heatmap", CalendarDays], ["writing", BookOpen], ["skills", Wrench],
  ["contact", Mail], ["help", HelpCircle],
] as const;

type Session = typeof sessions[number];

export default function TerminalFolio({ folioScript, activity }: { folioScript: string; activity: string }) {
  const [welcome, setWelcome] = useState(true);
  const runShortcut = useRef<(command: string) => void>(() => {});
  const [promptReady, setPromptReady] = useState(false);
  const root = useRef<HTMLElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Session>("Explore");
  const [sharing, setSharing] = useState(false);
  const controls = useRef<TransferControls>(null);
  const [origin, setOrigin] = useState<Session>("Termrent");
  const inTransfer = sharing && active === origin;
  const [status, setStatus] = useState("Starting Node.js…");
  const [error, setError] = useState("");
  const [canExpand, setCanExpand] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const menuInput = useRef<(key: string) => void>(() => {});
  const select = useRef<(name: Session) => void>(() => {});

  useEffect(() => {
    setCanExpand(document.fullscreenEnabled);
    const host = panels.current!;
    let disposed = false;
    let runtime: WebContainer | undefined;
    const initial = new URLSearchParams(location.search).get("session");
    setSharing(initial === "share" || !!location.hash);
    let current: Session = initial === "termrent" || initial === "share" || !!location.hash
      ? "Termrent" : "Explore";
    setActive(current);
    const terminals = new Map<Session, Terminal>();
    const observer = new ResizeObserver(() => resize());
    let resize = () => {};
    const updateFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    const viewport = window.visualViewport;
    const sizeWorkspace = () => {
      if (viewport && root.current) root.current.style.setProperty("--view", viewport.height + "px");
    };
    sizeWorkspace();
    viewport?.addEventListener("resize", sizeWorkspace);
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
        ".activity.json": { file: { contents: activity } },
        ".profile.json": { file: { contents: profile } },
        "folio.mjs": { file: { contents: folioScript } },
      });
      if (disposed) return;
      const setup = await vm.spawn("node", ["-e", installCommands]);
      if (await setup.exit !== 0) throw Error("Command installation failed");
      if (disposed) return;
      window.clearTimeout(timeout);
      setError("");
      const fits = new Map<Session, InstanceType<typeof FitAddon>>();
      const processes = new Map<Session, WebContainerProcess>();
      const dimensions = (term: Terminal) => ({ cols: term.cols, rows: term.rows });
      resize = () => {
        const term = terminals.get(current);
        if (!term || !host.clientWidth || !host.clientHeight) return;
        term.options.fontSize = host.clientWidth < 600 ? 13 : 15;
        fits.get(current)?.fit();
        processes.get(current)?.resize(dimensions(term));
      };
      observer.observe(host);

      async function run(name: Session, term: Terminal, program: string, args: string[]) {
        const proc = await vm.spawn(program, args, {
          terminal: dimensions(term),
          env: program === "jsh" ? { PATH: vm.workdir + "/.folio:/bin:/usr/bin:/usr/local/bin" } : undefined,
        });
        if (disposed) return;
        processes.set(name, proc);
        const input = proc.input.getWriter();
        const menu = program === "jsh" || (program === "npm" && args[0] === "run")
          ? browserMenu(term, action => {
              setOrigin(name);
              controls.current?.choose(action);
            })
          : undefined;
        if (name === "Explore" && program === "jsh") {
          runShortcut.current = command => {
            if (!matchMedia("(pointer: coarse)").matches) term.focus();
            if (term.buffer.active.type === "alternate") return;
            term.input("\x15" + command + "\r", true);
          };
          setPromptReady(true);
        }
        const listener = term.onData(data => {
          if (name === "Explore" && data.includes("\r")) setWelcome(false);
          if (!menu?.handle(data)) void input.write(data).catch(() => {});
        });
        const output = proc.output.pipeTo(new WritableStream({
          write(data) { if (!disposed) term.write(data); },
        }));
        try {
          const [code] = await Promise.all([proc.exit, output]);
          return code;
        } finally {
          processes.delete(name);
          if (name === "Explore" && !disposed) setPromptReady(false);
          menu?.dispose();
          listener.dispose();
          input.releaseLock();
        }
      }

      async function start(name: Session, term: Terminal) {
        if (name === "Termrent") {
          term.writeln("Installing Termrent 1.1.0 in this browser…");
          const code = await run(name, term, "npm", ["install", "--no-audit", "--no-fund"]);
          if (disposed) return;
          if (code === 0) await compactMenu(vm);
          if (disposed) return;
          if (code === 0) await run(name, term, "npm", ["run", "termrent"]);
          else term.writeln("Install failed. Retry with npm install && npm run termrent");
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
            linkHandler: {
              allowNonHttpProtocols: true,
              activate(_, url) {
                if (destinations.has(url)) {
                  if (url.startsWith("mailto:")) window.location.href = url;
                  else window.open(url, "_blank", "noopener,noreferrer");
                } else if (url.startsWith("folio:") && name === "Explore") {
                  const command = url.slice(6);
                  // Only explicit portfolio commands and simple arguments can run.
                  const base = command.split(" ")[0];
                  if (commandNames.includes(base) && base !== "xdg-open" &&
                      /^[a-z]+( [a-z0-9.-]+){0,4}$/.test(command) &&
                      (base !== "open" || Object.hasOwn(sitePages, command.slice(5)))) {
                    runShortcut.current(command);
                  }
                }
              },
            },
            cursorBlink: true, lineHeight: 1.18, fontFamily: "Menlo, Consolas, Liberation Mono, monospace",
          });
          const fit = new FitAddon();
          term.loadAddon(fit);
          term.open(host);
          term.parser.registerOscHandler(777, action => {
            if (name !== current) return false;
            if (action === "share") {
              setOrigin("Termrent");
              show("Termrent");
              controls.current?.choose("pair");
            } else if (action === "termrent") show("Termrent");
            else return false;
            return true;
          });
          terminals.set(name, term);
          fits.set(name, fit);
          resize();
          const session = term;
          const stopTheme = followTheme(session);
          let failed = false;
          void start(name, session).catch(() => {
            failed = true;
            if (!disposed) setError("Session interrupted. Restart the terminal to reconnect.");
          }).finally(() => {
            stopTheme();
            if (disposed) return;
            session.dispose();
            terminals.delete(name);
            fits.delete(name);
            if (!failed && current === name) show(name === "Explore" ? "Shell" : "Explore");
          });
        }
        if (host.clientHeight) {
          resize();
          if (name === "Termrent") menuInput.current = key => term?.input(key, true);
          if (name === "Shell" || !matchMedia("(pointer: coarse)").matches) term.focus();
        }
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
      viewport?.removeEventListener("resize", sizeWorkspace);
      observer.disconnect();
      document.removeEventListener("fullscreenchange", updateFullscreen);
      terminals.forEach(term => term.dispose());
      runtime?.teardown();
    };
  }, [folioScript, activity]);

  function backToMenu() {
    flushSync(() => setSharing(false));
    select.current(origin);
  }

  return (
    <main id="main-content" className={styles.workspace} ref={root}>
      <header className={styles.header}>
        <nav className={styles.tabs} aria-label="Terminal sessions">
          {sessions.map(name => {
            const Icon = sessionIcons[name];
            return <button key={name} aria-pressed={active === name}
              onClick={() => {
                if (name === origin && inTransfer) return backToMenu();
                select.current(name);
              }}>
              <Icon size={16} aria-hidden="true" />{name}
            </button>;
          })}
        </nav>
        <div className={styles.tools}>
          <span className={styles.status} role="status" data-ready={inTransfer || (!error && status === "Node.js ready")}>
            {inTransfer ? "WebRTC" : error ? "Disconnected" : status}
          </span>
          {canExpand && <button title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"} onClick={() => {
              if (document.fullscreenElement) void document.exitFullscreen();
              else void root.current?.requestFullscreen?.().catch(() => {});
            }}>{fullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</button>}
        </div>
      </header>
      <div className={styles.console}>
        {active === "Explore" && !inTransfer && welcome && <section className={styles.intro}>
          <h1>Rajat <em>Srivastav</em></h1>
          <p>AI engineer &amp; full-stack developer</p>
          <div className={styles.commands} aria-label="Quick commands">
            {shortcuts.map(([command, Icon]) => (
              <button key={command} disabled={!promptReady} onClick={() => runShortcut.current(command)}>
                <Icon size={14} aria-hidden="true" />{command}
              </button>
            ))}
          </div>
        </section>}
      {active === "Explore" && !welcome && !inTransfer && promptReady &&
        <nav className={styles.trail} aria-label="Explore GitHub">
          {["oss", "prs", "prs merged", "prs open", "kuadrant", "stats", "heatmap", "repos", "languages", "shuffle", "help"].map(command =>
            <button key={command} aria-label={command} onClick={() => runShortcut.current(command)}>{command}</button>)}
        </nav>}
      {!inTransfer && status.startsWith("Starting") && !error && <div className={styles.loading} role="status">Starting the browser shell…</div>}
      <div hidden={inTransfer} className={styles.screen}>
        <div className={styles.viewport} ref={panels} aria-label={active + " terminal"} />
      </div>
      <div hidden={!inTransfer} className={styles.transfer}>
        <TransferPanel ref={controls} visible={inTransfer} reveal={() => setSharing(true)} back={backToMenu} />
      </div>
      {!inTransfer && error && <div className={styles.error} role="alert">{error}
        <button className="cmd" onClick={() => location.reload()}>Restart</button>
      </div>}
      <footer className={styles.footer}>
        <div className={styles.keys}>
          {inTransfer ? <><kbd>Esc</kbd> Menu <kbd>Tab</kbd> Move</> : active === "Termrent" ?
            <><kbd>↑ ↓</kbd> Choose <kbd>Enter</kbd> Select <kbd>q</kbd> Quit</> :
            <><kbd><ChevronsUpDown size={13} /></kbd> History <kbd>Tab</kbd> Complete <kbd><CornerDownLeft size={12} /></kbd> Run</>}
        </div>
        {inTransfer ? <span>WebRTC</span> : active === "Termrent" ?
          <div className={styles.actions}>
            <button onClick={() => menuInput.current("\x1b")}>Esc · Back</button>
            <button aria-label="Move up" onClick={() => menuInput.current("\x1b[A")}>↑</button>
            <button aria-label="Move down" onClick={() => menuInput.current("\x1b[B")}>↓</button>
            <button onClick={() => menuInput.current("\r")}>Select</button>
            <button onClick={() => { setOrigin("Termrent"); controls.current?.choose("pair"); }}>Pair phone</button>
          </div> : active === "Explore" &&
          <button onClick={() => setWelcome(value => !value)} aria-expanded={welcome} title={welcome ? "Hide shortcuts" : "Show shortcuts"}>
            {welcome ? "Hide shortcuts" : "Shortcuts"} <ArrowUpRight size={14} />
          </button>}
      </footer>
      </div>
    </main>
  );
}
