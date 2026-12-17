import type { Terminal } from "@xterm/xterm";
import styles from "./menu.module.css";

export type MenuAction = "send" | "receive" | "pair";
const labels = ["Send a file", "Receive files", "Connect a phone", "Nearby devices", "Settings"];
const shortcuts: Record<string, MenuAction> = { "1": "send", "2": "receive", "3": "pair", f: "send", l: "pair" };

// The CLI paints the menu. Mirror each row's bounds to a native button so a
// tap anywhere in the row retains user activation for the local file picker.
export function browserMenu(term: Terminal, choose: (action: MenuAction) => void) {
  const screen = term.element!.querySelector<HTMLElement>(".xterm-screen")!;
  const buttons = labels.map((label, index) => {
    const button = document.createElement("button");
    button.className = styles.target;
    button.type = "button";
    button.hidden = true;
    button.setAttribute("aria-label", label);
    button.addEventListener("mousedown", event => event.stopPropagation());
    button.addEventListener("click", () => {
      if (!matchMedia("(pointer: coarse)").matches) term.focus();
      const key = String(index + 1);
      if (shortcuts[key]) choose(shortcuts[key]);
      else term.input(key, true);
    });
    screen.append(button);
    return button;
  });
  let selected = "";
  function sync() {
    selected = "";
    const buffer = term.buffer.active;
    const lines = buffer.type === "alternate" ? Array.from({ length: term.rows }, (_, index) =>
      buffer.getLine(buffer.viewportY + index)?.translateToString(true) ?? "") : [];
    const styled = lines[0]?.includes("↗ termrent");
    const home = styled || lines.some(line => line.includes("What would you like to do?"));
    buttons.forEach((button, index) => {
      const row = home ? lines.findIndex(line => line.includes((index + 1) + ". " + labels[index])) : -1;
      button.hidden = row < 0;
      if (row < 0) return;
      if (/^[>❯]/.test(lines[row])) selected = String(index + 1);
      let start = row, end = row + 1;
      if (styled) {
        while (start > 0 && !lines[start - 1].startsWith("─")) start--;
        while (end < term.rows && !lines[end].startsWith("─")) end++;
        if (end < term.rows) end++;
      }
      button.style.top = (100 * start / term.rows) + "%";
      button.style.height = (100 * (end - start) / term.rows) + "%";
    });
  }
  const parsed = term.onWriteParsed(sync);
  return {
    handle(data: string) {
      if (!selected) return false;
      const action = shortcuts[data === "\r" ? selected : data];
      if (!action) return false;
      choose(action);
      return true;
    },
    dispose() {
      parsed.dispose();
      buttons.forEach(button => button.remove());
    },
  };
}
