import type { Terminal } from "@xterm/xterm";

// Change the palette in place so scrollback, input and running processes survive.
export function followTheme(term: Terminal) {
  const root = document.documentElement;
  function apply() {
    const style = getComputedStyle(root);
    const token = (name: string) => style.getPropertyValue(name).trim();
    const dark = root.dataset.theme === "dark";
    const background = token("--paper");
    const foreground = token("--ink");
    const accent = token("--signal-ink");
    const blue = dark ? "#95c8ff" : "#235b96";
    const green = dark ? "#83dfb3" : "#146744";
    const gold = dark ? "#ebc77b" : "#855500";
    const purple = dark ? "#e4a9ec" : "#814280";
    term.options.theme = {
      background, foreground, cursor: accent, cursorAccent: background,
      selectionBackground: dark ? "#754333" : "#f3c6b7",
      black: dark ? "#141412" : "#24231f", brightBlack: token("--ink-2"),
      white: foreground, brightWhite: foreground,
      red: accent, brightRed: accent, cyan: accent, brightCyan: accent,
      green, brightGreen: green, blue, brightBlue: blue,
      yellow: gold, brightYellow: gold, magenta: purple, brightMagenta: purple,
      // Slots 16–18 are the CLI's border, selected row and secondary text.
      extendedAnsi: [token("--rule-strong"), dark ? "#301f1a" : "#fbe5dc", dark ? "#e0bcab" : "#704335"],
    };
  }
  apply();
  const observer = new MutationObserver(apply);
  observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
