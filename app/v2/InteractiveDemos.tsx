"use client";
import ExtLink from "../../components/ExtLink";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import StageLabel from "./StageLabel";
import { stages } from "../../content/tripeta-stages";
import { termrentCommands } from "../../content/termrent-replay";

function TermRentSandbox() {
  return (
    <div className="sandbox-launch">
      <a className="cmd" href="/terminal/?session=share">Share files with QR →</a>
      <a href="/terminal/?session=termrent">Try the CLI</a>
      <a href="/terminal/">Open terminal portfolio</a>
    </div>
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
