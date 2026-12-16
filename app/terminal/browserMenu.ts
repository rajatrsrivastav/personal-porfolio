import type { Terminal } from "@xterm/xterm";

export type MenuAction = "send" | "receive" | "pair";

// Read the pinned Termrent menu from xterm's screen buffer. Using the visible
// selection keeps the native picker in the initiating key or pointer event.
export function browserMenu(term: Terminal, choose: (action: MenuAction) => void) {
  const shortcuts: Record<string, MenuAction> = { "1": "send", "2": "receive", "3": "pair", f: "send", l: "pair" };
  const screen = term.element!.querySelector<HTMLElement>(".xterm-screen")!;
  const bufferLine = (row: number) =>
    term.buffer.active.getLine(term.buffer.active.viewportY + row)?.translateToString(true) ?? "";

  function homeScreen() {
    if (term.buffer.active.type !== "alternate") return;
    const lines = Array.from({ length: term.rows }, (_, index) => bufferLine(index));
    return lines.some(line => line.includes("What would you like to do?")) ? lines : undefined;
  }

  function actionFor(line?: string): MenuAction | undefined {
    if (line?.includes("1. Send a file")) return "send";
    if (line?.includes("2. Receive files")) return "receive";
    if (line?.includes("3. Connect a phone")) return "pair";
  }

  function click(event: MouseEvent) {
    const bounds = screen.getBoundingClientRect();
    const row = Math.floor((event.clientY - bounds.top) * term.rows / bounds.height);
    const action = actionFor(homeScreen()?.[row]);
    if (action && !term.hasSelection()) choose(action);
  }
  screen.addEventListener("click", click);
  return {
    handle(data: string) {
      if (!["\r", "1", "2", "3", "f", "l"].includes(data)) return false;
      const lines = homeScreen();
      if (!lines) return false;
      const action = data === "\r"
        ? actionFor(lines.find(line => line.startsWith(">")))
        : shortcuts[data];
      if (!action) return false;
      choose(action);
      return true;
    },
    dispose() { screen.removeEventListener("click", click); },
  };
}
