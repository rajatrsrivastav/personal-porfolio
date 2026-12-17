"use client";
import { email, github, linkedin, resumeUrl } from "../../content/site";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";

export function Tools() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const sequence = useRef(0);
  const manualTheme = useRef(false);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  function toggle() {
    manualTheme.current = true;
    const next = document.documentElement.dataset.theme !== "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next ? "dark" : "light";
      setDark(next);
      try {
        localStorage.setItem("portfolio-v2-theme", next ? "dark" : "light");
      } catch {}
    };
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }
    const rect = document.querySelector(".icon-btn")?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() =>
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 380,
            easing: "cubic-bezier(.2,.8,.2,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {});
  }
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    function followDevice() {
      if (manualTheme.current) return;
      try {
        const saved = localStorage.getItem("portfolio-v2-theme");
        if (saved === "dark" || saved === "light") return;
      } catch {}
      document.documentElement.dataset.theme = scheme.matches ? "dark" : "light";
      setDark(scheme.matches);
    }
    scheme.addEventListener("change", followDevice);
    function keys(event: KeyboardEvent) {
      if (event.repeat) return;
      const key = event.key.toLowerCase();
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
      if (key === "g") {
        sequence.current = Date.now();
        return;
      }
      if (Date.now() - sequence.current < 1000) {
        sequence.current = 0;
        const target = { w: "work", o: "open-source", s: "skills" }[key];
        if (target) {
          event.preventDefault();
          router.push("/#" + target);
          return;
        }
      }
      if (key === "t") toggle();
      if (event.key.toLowerCase() === "r")
        window.open(resumeUrl, "_blank", "noopener,noreferrer");
      if (event.key.toLowerCase() === "c")
        navigator.clipboard
          .writeText(email)
          .catch(() => location.assign("mailto:" + email));
    }
    document.addEventListener("keydown", keys);
    return () => {
      scheme.removeEventListener("change", followDevice);
      document.removeEventListener("keydown", keys);
    };
  }, [router]);
  const links = [
    ["Selected work", "/#work"],
    ["Explore in terminal", "/terminal/"],
    ["Open source", "/open-source"],
    ["Writing", "/writing"],
    ["Resume", resumeUrl],
    ["About", "/#about"],
    ["Contact", "/#contact"],
    ["Skills", "/#skills"],
    ["TermRent", "/work/termrent"],
    ["TripETA", "/work/tripeta"],
    ["Apna Hostel", "/work/apna-hostel"],
    ["GitHub", github],
    ["LinkedIn", linkedin],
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
        className="palette-launcher"
        ref={launcher}
        onClick={() => {
          dialog.current?.showModal();
          input.current?.focus();
        }}
      >
        <span className="shortcut">
          <span className="visually-hidden">Open command palette </span>⌘K
        </span>
        <span className="menu-label">Menu</span>
      </button>
      <dialog
        ref={dialog}
        className="command-menu"
        aria-label="Command palette"
        onClose={() => launcher.current?.focus()}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <Command label="Command palette" loop>
            <Command.Input
              ref={input}
              aria-label="Search commands"
              placeholder="Search commands…"
              value={query}
              onValueChange={setQuery}
            />
            <Command.List>
              <Command.Empty>No commands found.</Command.Empty>
              {links.map(([name, url]) => (
                <Command.Item
                  key={url}
                  value={name}
                  onSelect={() => {
                    dialog.current?.close();
                    if (url === "/terminal/") window.location.assign(url);
                    else if (url.startsWith("/")) router.push(url);
                    else window.open(url, "_blank", "noopener,noreferrer");
                  }}
                >
                  {name}
                  {url.startsWith("https://") && (
                    <span className="visually-hidden"> (opens in new tab)</span>
                  )}
                </Command.Item>
              ))}
              <Command.Item
                onSelect={() => {
                  toggle();
                  dialog.current?.close();
                }}
              >
                Toggle theme
              </Command.Item>
              <Command.Item
                onSelect={async () => {
                  try {
                    await navigator.clipboard.writeText(email);
                    setQuery("");
                    dialog.current?.close();
                  } catch {
                    location.assign("mailto:" + email);
                  }
                }}
              >
                Copy email
              </Command.Item>
            </Command.List>
          </Command>
          <button className="btn ghost" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </span>
  );
}
