"use client";

import { flushSync } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { ArrowUpFromLine, QrCode, SquareTerminal } from "lucide-react";
import { compactMenu } from "../terminal/compactMenu";
import { browserMenu } from "../terminal/browserMenu";
import TransferPanel, { type TransferControls } from "../terminal/sharing/TransferPanel";
import "@xterm/xterm/css/xterm.css";
import styles from "./inline.module.css";

export default function InlineTermrent() {
  const card = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const controls = useRef<TransferControls>(null);
  const back = useRef<() => void>(() => {});
  const focus = useRef<() => void>(() => {});
  const [sharing, setSharing] = useState(false);
  const [run, setRun] = useState(0);
  const [status, setStatus] = useState("Ready");
  const active = status === "Running" || status === "Starting…";

  useEffect(() => {
    const element = host.current;
    if (!element || !run) return;
    const screen = element;
    let disposed = false;
    const cleanup: (() => void)[] = [];
    function release() {
      while (cleanup.length) cleanup.pop()?.();
    }
    async function launch() {
      if (!crossOriginIsolated) throw new Error();
      const [{ WebContainer }, { Terminal }, { FitAddon }] = await Promise.all([
        import("@webcontainer/api"), import("@xterm/xterm"), import("@xterm/addon-fit"),
      ]);
      if (disposed) return;
      const term = new Terminal({
        fontFamily: "Menlo, Consolas, Liberation Mono, monospace", fontSize: 12,
        lineHeight: 1.16, cursorBlink: true, theme: { background: "#0c0c0d", cyan: "#ff795d", brightCyan: "#ff795d", foreground: "#eeeae3" },
      });
      const fit = new FitAddon();
      term.loadAddon(fit);
      term.open(screen);
      cleanup.push(() => term.dispose());
      fit.fit();
      term.writeln("$ npx termrent");
      term.writeln("Starting Node.js in this tab…");
      const vm = await WebContainer.boot({ workdirName: "termrent-demo" });
      if (disposed) return vm.teardown();
      cleanup.push(() => vm.teardown());
      term.writeln("Installing termrent@1.1.0…");
      const install = await vm.spawn("npm", ["install", "--no-audit", "--no-fund", "termrent@1.1.0"]);
      if (await install.exit !== 0 || disposed) throw new Error();
      await compactMenu(vm);
      if (disposed) return;
      const size = () => ({ cols: term.cols, rows: term.rows });
      const proc = await vm.spawn("./node_modules/.bin/termrent", ["--port", "3000", "--no-qr"], { terminal: size() });
      if (disposed) return;
      const menu = browserMenu(term, action => controls.current?.choose(action));
      const input = proc.input.getWriter();
      const listener = term.onData(data => {
        if (!menu.handle(data)) void input.write(data).catch(() => {});
      });
      const observer = new ResizeObserver(() => {
        if (element?.clientWidth) { fit.fit(); proc.resize(size()); }
      });
      observer.observe(screen);
      back.current = () => term.input("\x1b", true);
      focus.current = () => { if (!matchMedia("(pointer: coarse)").matches) term.focus(); };
      cleanup.push(() => {
        back.current = () => {};
        focus.current = () => {};
        observer.disconnect();
        listener.dispose();
        menu.dispose();
        input.releaseLock();
      });
      window.clearTimeout(timeout);
      setStatus("Running");
      if (element?.clientWidth && document.activeElement === element) focus.current();
      await proc.output.pipeTo(new WritableStream({
        write(data) { if (!disposed) term.write(data); },
      }));
      const code = await proc.exit;
      if (!disposed) setStatus(code ? "Unavailable" : "Stopped");
    }
    const timeout = window.setTimeout(() => {
      disposed = true;
      release();
      setStatus("Unavailable");
    }, 45000);
    cleanup.push(() => window.clearTimeout(timeout));
    void launch().catch(() => {
      if (!disposed) setStatus("Unavailable");
    }).finally(release);
    return () => { disposed = true; release(); };
  }, [run]);

  return (
    <div ref={card} className={styles.console} role="region" aria-label="Try Termrent">
      <div hidden={sharing}>
        <div className={styles.bar}>
          <span><SquareTerminal size={16} /> termrent</span>
          <small role="status">{status}</small>
        </div>
        <div className={styles.screen} hidden={!active}>
          <div className={styles.host} ref={host} tabIndex={-1} aria-label="Termrent terminal" />
        </div>
        {!active && <div className={styles.start}>
          <code><b>❯</b> npx termrent <i /></code>
          <p>{status === "Unavailable" ? "The CLI couldn’t start here. You can still send a file or pair a phone below." : "Run the CLI here, or send a file straight from your browser."}</p>
          <button onClick={() => {
            setStatus("Starting…");
            setRun(value => value + 1);
            requestAnimationFrame(() => {
              card.current?.scrollIntoView({ block: "nearest" });
              host.current?.focus({ preventScroll: true });
            });
          }}>{status === "Ready" ? "Run Termrent" : "Restart Termrent"} <span>↵</span></button>
        </div>}
        <div className={styles.actions}>
          {active ? <button onClick={() => back.current()}>Esc · Back</button> :
            <button onClick={() => controls.current?.choose("send")}><ArrowUpFromLine size={15} /> Send a file</button>}
          <button onClick={() => controls.current?.choose("pair")}><QrCode size={15} /> Pair phone</button>
        </div>
        <div className={styles.hint}>{active ? "↑ ↓ Choose · Enter Select · q Quit" : "Same Wi-Fi · Up to 100 MiB per file"}</div>
      </div>
      <div hidden={!sharing}>
        <TransferPanel embedded ref={controls} visible={sharing} reveal={() => setSharing(true)}
          back={() => { flushSync(() => setSharing(false)); focus.current(); }} />
      </div>
    </div>
  );
}
