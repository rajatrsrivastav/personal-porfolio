"use client";

import { useRef, useState, type FormEvent } from "react";
import { education, email, experience, github, linkedin, resumeUrl, skills } from "../../content/site";

const routes = {
  home: "/", work: "/#work", writing: "/writing/", blog: "/blog/",
  "open-source": "/open-source/", contributions: "/contributions/",
  resume: "/resume/", termrent: "/work/termrent/",
};

const commands: Record<string, string> = {
  about: "Rajat Srivastav · AI, full-stack and DevOps engineer based in India.",
  work: experience.map(item => `${item.title} · ${item.org}\n${item.bullets.join("\n")}`).join("\n\n"),
  projects: "OSSGrid · Open-source mentorship directory\nTermrent · Encrypted file transfer\nTripETA · MLOps pipeline\nApna Hostel · Hostel management\n\nUse open work or open termrent to explore.",
  skills: skills.map(([label, tools]) => `${label}\n${tools}`).join("\n\n"),
  education: education.map(item => item.join(" · ")).join("\n"),
  contact: [email, github, linkedin].join("\n"),
  resume: resumeUrl,
  termrent: "Launch the browser sandbox to try the CLI. To transfer files between devices, run npx termrent on your own network.",
  help: "about · work · projects · skills · education · contact · resume · termrent\nls · clear · open <page>\nUse run termrent to launch the CLI. Use ↑ and ↓ to recall commands.",
};

const sandboxPackage = JSON.stringify({
  name: "termrent-browser-demo",
  private: true,
  scripts: { start: "termrent --port 3000 --no-qr" },
  dependencies: { termrent: "1.1.0" },
});

const folioPackage = JSON.stringify({
  name: "rajat-terminal-folio",
  private: true,
  scripts: { start: "node folio.mjs", termrent: "termrent --port 3000 --no-qr" },
  dependencies: { termrent: "1.1.0" },
});

const folioScript = `import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";

const commands = ${JSON.stringify(commands)};
const pages = ${JSON.stringify(Object.fromEntries(
  Object.entries(routes).map(([name, path]) => [name, new URL(path, "https://rajatsrivastav.dev").href]),
))};
const terminal = createInterface({ input: stdin, output: stdout, prompt: "rajat@portfolio $ " });

console.log("Rajat Srivastav · Terminal portfolio");
console.log("Type help to explore. Type exit to return to the shell.");
terminal.prompt();
terminal.on("line", line => {
  const command = line.trim();
  if (command === "exit") {
    terminal.close();
    return;
  }
  if (command === "clear") console.clear();
  else if (command === "help") console.log("about · work · projects · skills · education · contact · resume · termrent · ls · open <page> · clear · exit");
  else if (command === "ls") console.log(Object.keys(pages).join("  "));
  else if (command.startsWith("open ") && Object.hasOwn(pages, command.slice(5).trim())) {
    console.log(pages[command.slice(5).trim()]);
  }
  else if (command === "termrent" || command === "run termrent") {
    console.log("Type exit, then npm run termrent in the shell. Return with npm start.");
  }
  else if (Object.hasOwn(commands, command)) console.log(commands[command]);
  else if (command) console.log("Unknown command. Type help for available commands.");
  terminal.prompt();
});
`;

export default function TerminalFolio() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<{ command: string; output: string }[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);
  const prompt = useRef<HTMLInputElement>(null);
  const launch = useRef<HTMLButtonElement>(null);

  function run(command: string) {
    const value = command.trim();
    if (!value) return;
    setHistory([...history, value]);
    setPosition(history.length + 1);
    setInput("");
    if (value === "clear") {
      setEntries([]);
      return;
    }
    const page = value.startsWith("open ") ? value.slice(5).trim() : "";
    if (Object.hasOwn(routes, page)) {
      window.location.assign(routes[page as keyof typeof routes]);
      return;
    }
    if (value === "run termrent") launch.current?.click();
    const output = value === "ls" ? Object.keys(routes).join("  ")
      : value === "run termrent" ? "Opening the Termrent sandbox in a new tab."
      : Object.hasOwn(commands, value) ? commands[value]
      : "Unknown command. Type help for available commands.";
    setEntries(previous => [...previous, { command: value, output }]);
    prompt.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(input);
  }

  return (
    <main id="main-content" style={{ paddingBlock: "2rem" }}>
      <h1>Terminal portfolio</h1>
      <div className="term">
        <div className="term-bar">rajat@portfolio</div>
        <nav className="cmds" aria-label="Terminal commands">
          {["about", "projects", "work", "skills", "contact", "help"].map(command =>
            <button className="cmd" key={command} onClick={() => run(command)}>{command}</button>
          )}
        </nav>
        <div role="log" aria-label="Terminal output">
          <pre>Type help for commands. Type ls for pages.</pre>
          {entries.map(({ command, output }, index) => (
            <pre key={index} style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{`$ ${command}\n${output}`}</pre>
          ))}
        </div>
        <form onSubmit={submit} className="cmds">
          <label htmlFor="folio-command">$</label>
          <input ref={prompt} id="folio-command" aria-label="Portfolio command" value={input}
            autoComplete="off" autoCapitalize="none" spellCheck={false}
            onChange={event => setInput(event.target.value)}
            onKeyDown={event => {
              if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
              event.preventDefault();
              const next = Math.max(0, Math.min(history.length, position + (event.key === "ArrowUp" ? -1 : 1)));
              setPosition(next);
              setInput(history[next] ?? "");
            }}
          />
          <button className="cmd" type="submit">Run</button>
        </form>
      </div>
      <form className="sandbox-launch" action="https://stackblitz.com/run?view=editor&terminalHeight=80"
        method="post" target="_blank" rel="noopener noreferrer">
        <input type="hidden" name="project[template]" value="node" />
        <input type="hidden" name="project[title]" value="Rajat Srivastav · Terminal portfolio" />
        <input type="hidden" name="project[files][package.json]" value={folioPackage} />
        <input type="hidden" name="project[files][folio.mjs]" value={folioScript} />
        <button className="cmd" type="submit">Open full portfolio in a real terminal ↗</button>
        <span>StackBlitz runs Node.js in your browser. Run <code>npm start</code> to open the folio and type <code>exit</code> to return to the shell.</span>
      </form>
      <form className="sandbox-launch" action="https://stackblitz.com/run?view=editor&terminalHeight=80"
        method="post" target="_blank" rel="noopener noreferrer">
        <input type="hidden" name="project[template]" value="node" />
        <input type="hidden" name="project[title]" value="Termrent CLI" />
        <input type="hidden" name="project[files][package.json]" value={sandboxPackage} />
        <button ref={launch} className="cmd" type="submit">Run Termrent in browser ↗</button>
        <span>StackBlitz runs Node.js in your browser. Run <code>npm start</code> in its terminal if needed.</span>
      </form>
    </main>
  );
}
