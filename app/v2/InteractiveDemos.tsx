"use client";
import ExtLink from "../../components/ExtLink";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import StageLabel from "./StageLabel";
import { stages } from "../../content/tripeta-stages";
import { termrentCommands } from "../../content/termrent-replay";

const sandboxPackage = JSON.stringify({
  name: "termrent-demo",
  private: true,
  scripts: { start: "termrent --help" },
  dependencies: { termrent: "1.1.0" },
}, null, 2);

function TermRentSandbox() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [session, setSession] = useState(0);
  return (
    <>
      <form
        id="termrent-launch"
        className="sandbox-launch"
        action="https://stackblitz.com/run?embed=1&view=editor&terminalHeight=80&hideExplorer=1"
        method="post"
        target="termrent-sandbox"
        onSubmit={() => dialog.current?.showModal()}
      >
        <input type="hidden" name="project[template]" value="node" />
        <input type="hidden" name="project[title]" value="TermRent CLI" />
        <input type="hidden" name="project[files][package.json]" value={sandboxPackage} />
        <button type="submit" className="cmd" aria-haspopup="dialog">
          Try in browser ↗
        </button>
        <span>StackBlitz sandbox</span>
      </form>
      <dialog
        ref={dialog}
        className="sandbox"
        aria-label="TermRent browser terminal"
        onClose={() => setSession((value) => value + 1)}
      >
        <div className="term-bar">
          <span>TermRent · StackBlitz</span>
          <button
            className="cmd"
            form="termrent-launch"
            formTarget="_blank"
            formAction="https://stackblitz.com/run?view=editor&terminalHeight=80"
          >
            Open in new tab ↗
          </button>
          <button className="cmd" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <p>
          <a href="/terminal/">Open the full terminal portfolio</a>.{" "}

          Try <code>npx termrent --help</code>. If the terminal is hidden, open it in a new tab.
          For transfers between devices, run <code>npx termrent</code> on your own network.
        </p>
        <iframe
          key={session}
          name="termrent-sandbox"
          title="TermRent Node.js terminal on StackBlitz"
          allow="cross-origin-isolated"
        />
      </dialog>
    </>
  );
}

export function Terminal() {
  const [selected, setSelected] = useState(0);
  const [frame, setFrame] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const reduced = useReducedMotion();
  const { command, output } = termrentCommands[selected];
  useEffect(() => {
    if (!run || reduced) return;
    let position = 0;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      setFrame(++position);
      if (position < command.length + output.length)
        timer = setTimeout(tick, position < command.length ? 28 : 60);
    }
    setFrame(0);
    timer = setTimeout(tick, 28);
    return () => clearTimeout(timer);
  }, [run, command, output, reduced]);
  function play(index: number) {
    setSelected(index);
    setFrame(reduced ? null : 0);
    setRun((value) => value + 1);
  }
  return (
    <div
      className="term"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setRun(0);
          setFrame(null);
        }
      }}
    >
      <div className="term-bar">
        <span>Interactive CLI preview</span>
        <button className="cmd" onClick={() => play(selected)}>
          ↻ Replay
        </button>
      </div>
      <div className="cmds">
        {termrentCommands.map(({ label }, index) => (
          <button
            className={selected === index ? "cmd on" : "cmd"}
            key={label}
            aria-pressed={selected === index}
            onClick={() => play(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <m.pre
          key={selected}
          aria-hidden="true"
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {"$ " + (frame === null ? command : command.slice(0, frame))}
          {"\n\n"}
          {output
            .slice(
              0,
              frame === null
                ? output.length
                : Math.max(0, frame - command.length),
            )
            .join("\n")}
        </m.pre>
      </AnimatePresence>
      <span className="visually-hidden" aria-live="polite">
        {frame === null || frame >= command.length + output.length
          ? output.join(" ")
          : ""}
      </span>
      <p className="terminal-caption">
        Scripted from the README · local relay walkthrough
      </p>
      <TermRentSandbox />
    </div>
  );
}
export function Pipeline() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // TODO(rajat): supply each stage status and evidence commit URL.
  return (
    <div className="pipe">
      <div className="pipe-head">
        <span className="label">Pipeline topology</span>
      </div>
      <div className="stages" role="tablist" aria-label="TripETA stages">
        {stages.map(({ name }, index) => (
          <button
            ref={(node) => {
              tabs.current[index] = node;
            }}
            key={name}
            className={"st " + (selected === index ? "on" : "")}
            role="tab"
            id={"stage-" + index}
            aria-controls="stage-panel"
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(e) => {
              if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key))
                return;
              e.preventDefault();
              const next =
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? 4
                    : (index + (e.key === "ArrowRight" ? 1 : 4)) % 5;
              setSelected(next);
              tabs.current[next]?.focus();
            }}
          >
            <span className="node">0{index + 1}</span>
            <StageLabel index={index} />
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="stage-panel"
        aria-labelledby={"stage-" + selected}
        tabIndex={0}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.dl
            key={selected}
            className="pipe-note"
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <dt>Stage</dt>
            <dd>{stages[selected].name}</dd>
            <dt>What it does</dt>
            <dd>{stages[selected].description}</dd>
            <dt>Status</dt>
            <dd>
              {stages[selected].status}{" "}
              {stages[selected].commit && (
                <ExtLink href={stages[selected].commit}>Commit ↗</ExtLink>
              )}
            </dd>
          </m.dl>
        </AnimatePresence>
      </div>
    </div>
  );
}
