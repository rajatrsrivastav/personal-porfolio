"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export function Clock({
  initial,
  compact = false,
}: {
  initial: string;
  compact?: boolean;
}) {
  const [time, setTime] = useState(initial);
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className={compact ? "mono" : "clock"}>
      {time}
      {!compact && <small>IST · UTC+5:30</small>}
    </span>
  );
}
const email = "rajatrsrivastav810@gmail.com";
export function CopyEmail() {
  const [message, setMessage] = useState("Copy email");
  useEffect(() => {
    if (message === "Copy email") return;
    const timer = setTimeout(() => setMessage("Copy email"), 1600);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <button
      className="btn ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setMessage("Copied");
        } catch {
          setMessage(email);
        }
      }}
    >
      <span aria-live="polite">{message}</span>
      <span className="kbd">C</span>
    </button>
  );
}
export function Tools() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  function toggle() {
    const next = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
    try {
      localStorage.setItem("portfolio-v2-theme", next ? "dark" : "light");
    } catch {}
  }
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    function keys(event: KeyboardEvent) {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input,textarea,select,[contenteditable=true]")
      )
        return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        dialog.current?.showModal();
        input.current?.focus();
        return;
      }
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        dialog.current?.open
      )
        return;
      if (event.key.toLowerCase() === "t") toggle();
      if (event.key.toLowerCase() === "r") router.push("/resume");
      if (event.key.toLowerCase() === "c")
        navigator.clipboard
          .writeText(email)
          .catch(() => location.assign("mailto:" + email));
    }
    document.addEventListener("keydown", keys);
    return () => document.removeEventListener("keydown", keys);
  }, [router]);
  const links = [
    ["Selected work", "/#work"],
    ["Open source", "/open-source"],
    ["Skills", "/#skills"],
    ["Writing", "/blog"],
    ["Résumé", "/resume"],
    ["TermRent", "/work/termrent"],
    ["TripETA", "/work/tripeta"],
    ["Apna Hostel", "/work/apna-hostel"],
    ["GitHub", "https://github.com/rajatrsrivastav"],
  ];
  return (
    <span className="tools">
      <button
        className="icon-btn"
        aria-label="Dark theme"
        aria-pressed={dark}
        onClick={toggle}
      >
        ◐
      </button>
      <button
        className="kbd"
        aria-label="Open command palette"
        onClick={() => {
          dialog.current?.showModal();
          input.current?.focus();
        }}
      >
        ⌘K
      </button>
      <dialog
        ref={dialog}
        className="command-menu"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <label htmlFor="command-query">Search pages</label>
          <input
            ref={input}
            id="command-query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <nav aria-label="Command palette">
            {links
              .filter(([name]) =>
                name.toLowerCase().includes(query.toLowerCase()),
              )
              .map(([name, url]) => (
                <a key={url} href={url} onClick={() => dialog.current?.close()}>
                  {name}
                </a>
              ))}
          </nav>
          <button className="btn ghost" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </span>
  );
}
export function Terminal() {
  const [command, setCommand] = useState("npx termrent");
  // TODO(rajat): supply recorded CLI output before enabling a timed replay.
  return (
    <div className="term">
      <div className="term-bar">~/projects — termrent</div>
      <div className="cmds">
        {[
          "npx termrent",
          "npx termrent --join",
          "npx termrent --send ./archive.tar",
        ].map((item) => (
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
const stages = [
  ["Dagster ingest", "Ingest approximately 13 million NYC taxi trips."],
  ["Schema gate", "Validate contracts and quality before training."],
  ["LightGBM train", "Train the duration model and evaluate MAE."],
  [
    "MLflow gate",
    "Require MAE improvement of at least 0.25 minutes and p95 below 10 ms.",
  ],
  ["Blue-green deploy", "Require approval and retain a rollback path."],
];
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
