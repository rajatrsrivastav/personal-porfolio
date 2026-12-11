"use client";
import { useRef, useState } from "react";
import { stages } from "../../content/tripeta-stages";
import { termrentCommands } from "../../content/termrent-replay";
export function Terminal() {
  const [command, setCommand] = useState("npx termrent");
  // TODO(rajat): supply recorded CLI output before enabling a timed replay.
  return (
    <div className="term">
      <div className="term-bar">~/projects — termrent</div>
      <div className="cmds">
        {termrentCommands.map(({ command: item }) => (
          <button
            key={item}
            className={"cmd " + (command === item ? "on" : "")}
            aria-pressed={command === item}
            onClick={() => setCommand(item)}
          >
            {item.replace("npx termrent ", "")}
          </button>
        ))}
      </div>
      <pre aria-live="polite">
        $ {command}
        <br />
        <br />
        Recorded CLI output pending.
        <br />
        Select a command to inspect its syntax.
      </pre>
    </div>
  );
}
export function Pipeline() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // TODO(rajat): supply each stage status and evidence commit URL.
  return (
    <div className="pipe">
      <div className="pipe-head">
        <span className="label">Pipeline topology</span>
      </div>
      <div className="stages" role="tablist" aria-label="TripETA stages">
        {stages.map(([name], index) => (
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
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="stage-panel"
        aria-labelledby={"stage-" + selected}
        tabIndex={0}
      >
        <dl className="pipe-note">
          <dt>Stage 0{selected + 1}</dt>
          <dd>{stages[selected][1]}</dd>
          <dt>Status</dt>
          <dd>Evidence and implementation status awaiting confirmation.</dd>
        </dl>
      </div>
    </div>
  );
}
