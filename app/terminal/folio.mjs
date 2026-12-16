// Runs inside the visitor's WebContainer. Keep stdout usable by shell pipelines.
import { readFileSync } from "node:fs";

const { education, email, experience, github, linkedin, resumeUrl, skills, pages } =
  JSON.parse(readFileSync(new URL(".profile.json", import.meta.url), "utf8"));
const [command, page] = process.argv.slice(2);
const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const width = Math.min(process.stdout.columns || 40, 86) - 1;
const ink = rgb => text => tty ? "\x1b[38;2;" + rgb + "m" + text + "\x1b[0m" : text;
const peach = ink("255;144;108");
const sky = ink("149;200;255");
const mint = ink("131;223;179");
const soft = ink("177;179;195");
const dusk = ink("92;100;128");
const print = console.log;

function heading(label) {
  if (tty) print("\n" + peach("  ▰ ") + label + dusk("  " + "─".repeat(Math.max(0, width - label.length - 6))));
}

function paragraph(text, indent = "    ") {
  if (!tty) return print(text);
  let line = "";
  for (const word of text.split(" ")) {
    if (line && line.length + word.length + indent.length >= width) {
      print(indent + line);
      line = "";
    }
    line += (line ? " " : "") + word;
  }
  print(indent + line);
}

function guide() {
  const left = [
    ["about", "Meet Rajat"], ["work", "Experience"], ["projects", "Things I built"],
    ["skills", "Tools I use"], ["education", "Studies"], ["contact", "Get in touch"], ["resume", "Résumé link"],
  ];
  const right = [
    ["pages", "Site index"], ["open <page>", "Show URL"], ["termrent", "File CLI"],
    ["share", "Pair by QR"], ["pwd", "Current path"], ["ls", "List files"], ["node -v", "Node version"],
  ];
  const row = ([key, hint]) => width < 30
    ? mint(key.padEnd(12)) + soft(hint)
    : "  " + mint(key.padEnd(13)) + soft(hint);
  if (tty && width >= 65) {
    const span = Math.floor(width / 2);
    print("  " + peach("Portfolio".padEnd(span)) + peach("Site & shell"));

    left.forEach((item, i) => print(row(item) + " ".repeat(span - 15 - item[1].length) + row(right[i])));
  } else {
    for (const [title, items] of [["Portfolio", left], ["Site & shell", right]]) {
      print(peach(title));
      items.forEach(item => print(row(item)));
    }
  }
  print("\n  " + sky("❯ ") + "projects " + peach("|") + " head -n 2" + (width >= 49 ? soft("    # first two projects") : ""));
}

function about() {
  if (!tty) return print("Rajat Srivastav · AI, full-stack and DevOps engineer based in India.");
  const art = [
    dusk("  ·         ✦  "),
    peach("     ▄███▄     "),
    peach("    ███████ ") + sky("▄  "),
    sky("  ▄██▄  ▄████▄ "),
    dusk("▄██████████████"),
  ];
  const bio = [mint("Rajat Srivastav"), soft("India  /  UTC+05:30"), "", "Full-stack engineering", sky("AI  ·  DevOps  ·  Open source")];
  if (width >= 50) art.forEach((line, i) => print("  " + line + "   " + bio[i]));
  else if (width < 32) {
    print(peach("▄█▄") + sky("▄▄") + "  " + bio[0]);
    print(soft("India / UTC+05:30"));
    print("Full-stack engineering");
    print(sky("AI · DevOps · Open source"));
  } else {
    print("  " + peach("▄█▄") + sky("▄▄") + "  " + bio[0]);
    print("  " + dusk("▀▀▀▀▀") + "  " + bio[1]);
    print("  " + bio[3] + "\n  " + bio[4]);
  }
  print("");
  paragraph("I built OSSGrid to help contributors find a project to join. I also made Termrent to move files between devices from the command line.", "  ");
  print("\n" + peach("↳ ") + ["projects", "work", "contact"].map(mint).join(soft(width < 32 ? " " : "  /  ")));
}

const projects = [
  ["OSSGrid", "Find GSoC and LFX mentorship projects"],
  ["Termrent", "Send encrypted files between devices"],
  ["TripETA", "MLOps pipeline for trip arrival estimates"],
  ["Apna Hostel", "Hostel management"],
];

switch (command) {
  case "help": guide(); break;
  case "about": about(); break;
  case "projects":
    if (!tty) {
      print(projects.map(item => item.join(" · ")).join("\n"));
      break;
    }
    heading("Selected projects");
    const wide = projects.every(([, detail]) => detail.length + 20 <= width);
    projects.forEach(([name, detail], i) => {
      const label = "  " + dusk("0" + (i + 1)) + "  " + mint(wide ? name.padEnd(14) : name);
      if (wide) print(label + detail);
      else { print(label); paragraph(detail, "      "); }
    });
    print("\n  " + peach("↳ ") + sky("open work") + soft("  /  ") + sky("open termrent"));
    break;
  case "work":
    heading("Experience");
    for (const job of experience) {
      print("\n  " + peach("◆ ") + sky(job.date));
      print("    " + mint(job.title));
      paragraph(job.org);
      for (const point of job.bullets) paragraph("· " + point, "      ");
    }
    break;
  case "skills":
  case "education":
    heading(command === "skills" ? "Toolkit" : "Education");
    for (const [name, detail] of command === "skills" ? skills : education) {
      print("  " + mint(name));
      paragraph(detail.replaceAll(" / ", " · "));
    }
    break;
  case "contact":
  case "pages":
  case "resume": {
    const links = command === "pages" ? pages : command === "resume" ? { Resume: resumeUrl } : { Email: email, GitHub: github, LinkedIn: linkedin };
    heading(command === "pages" ? "Site index" : command === "resume" ? "Résumé" : "Get in touch");
    const pad = Math.max(...Object.keys(links).map(key => key.length)) + 2;
    for (const [name, url] of Object.entries(links)) {
      if (!tty) print(command === "pages" ? name : url);
      else if (url.length + pad + 2 <= width) print("  " + mint(name.padEnd(pad)) + sky(url));
      else print("  " + mint(name) + "\n" + sky(url));
    }
    break;
  }
  // jsh aliases open to xdg-open. Preserve the system handler for files and URLs.
  case "xdg-open":
  case "open":
    if (Object.hasOwn(pages, page)) print(sky(pages[page]));
    else if (command === "xdg-open" && page) {
      const { spawn } = await import("node:child_process");
      spawn("/usr/local/bin/xdg-open", process.argv.slice(3), { stdio: "inherit" })
        .on("exit", code => { process.exitCode = code ?? 1; });
    } else print("Type pages to list available pages.");
    break;
  case "share":
  case "termrent":
    process.stdout.write("\x1b]777;" + (page === "--webrtc" ? "share" : command) + "\x07");
}
