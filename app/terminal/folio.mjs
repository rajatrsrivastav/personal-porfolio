// Runs inside the visitor's WebContainer. Keep stdout usable by shell pipelines.
import { readFileSync } from "node:fs";

const { education, email, experience, github, linkedin, resumeUrl, skills, pages, contributions, featured, writing } =
  JSON.parse(readFileSync(new URL(".profile.json", import.meta.url), "utf8"));
const [command, page] = process.argv.slice(2);
const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const width = Math.min(process.stdout.columns || 40, 86) - 1;
const ink = code => text => tty ? "\x1b[" + code + "m" + text + "\x1b[0m" : text;
const peach = ink(31);
const sky = ink(34);
const mint = ink(32);
const soft = ink(90);
const dusk = ink("38;5;16");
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
  const groups = [
    ["Open source", ["oss", "PR overview"], ["prs merged", "Filter PRs"], ["pr 1478", "PR details"], ["kuadrant", "CNCF work"], ["timeline", "Merges"], ["shuffle", "Random merge"]],
    ["GitHub", ["stats", "Overview"], ["heatmap 12", "12 weeks"], ["streak", "Active days"], ["languages", "By repo"], ["repos", "Browse code"], ["repo ossgrid", "Repo link"]],
    ["Explore", ["about", "Meet Rajat"], ["work", "Experience"], ["projects", "My builds"], ["skills", "Toolkit"], ["education", "Studies"], ["now", "Current work"], ["writing", "Articles"]],
    ["Links & tools", ["github", "Profile"], ["contact", "Say hello"], ["resume", "Résumé"], ["pages", "Site index"], ["open <page>", "Show URL"], ["termrent", "File CLI"], ["share", "Pair by QR"]],
  ];
  const span = Math.floor(width / 2);
  const row = ([key, hint]) => "  " + (key === "open <page>" ? mint(key) : suggestion(key, mint)) + " ".repeat(14 - key.length) + soft(hint);
  for (let i = 0; i < groups.length;) {
    const [title, ...left] = groups[i++];
    const [other, ...right] = width >= 62 ? groups[i++] : [];
    print(peach("  " + title.padEnd(other ? span : 0) + (other || "")));
    left.forEach((pair, j) => print(row(pair) + (right[j] ? " ".repeat(span - 16 - pair[1].length) + row(right[j]) : "")));
  }
  tip("prs open · prs kuadrant · prs 2");
  tip("pwd · ls · node -v · projects | head -n 2");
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
  print("\n" + peach("↳ ") + ["projects", "work", "contact"].map(key => suggestion(key, mint)).join(soft(width < 32 ? " " : "  /  ")));
}

const projects = [
  ["OSSGrid", "Find GSoC and LFX mentorship projects"],
  ["Termrent", "Send encrypted files between devices"],
  ["TripETA", "MLOps pipeline for trip arrival estimates"],
  ["Apna Hostel", "Hostel management"],
];

const snapshot = contributions;
const { days, now } = JSON.parse(readFileSync(new URL(".activity.json", import.meta.url), "utf8"));
const args = process.argv.slice(3).map(arg => arg.toLowerCase());
const states = ["merged", "open", "closed"];
const external = snapshot.prs;
const approved = external.filter(item => item.merged);
const profileURL = name => github + "/" + name;
const pullURL = pr => "https://github.com/" + pr.repo + "/pull/" + pr.number;
const clickable = (text, url) => tty ? "\x1b]8;;" + url + "\x07\x1b[4m" + text + "\x1b[0m\x1b]8;;\x07" : url;
function suggestion(key, color = sky) {
  if (!tty || !/^[a-z]+( [a-z0-9.-]+){0,4}$/.test(key) || ["pwd", "ls", "node -v"].includes(key)) return color(key);
  return clickable(color(key), "folio:" + key);
}
const shade = state => state === "merged" ? mint : state === "open" ? sky : peach;
const number = value => value.toLocaleString("en-US");

function tip(text) {
  if (tty) print("\n" + peach("↳ ") + text.split(" · ").map(key => suggestion(key)).join(soft(" · ")));
}

function source() {
  paragraph("Public PRs outside my repos · " + snapshot.date, "  ");
  if (snapshot.totalPRs > external.length) paragraph("Latest " + external.length + " of " + snapshot.totalPRs + " by update.");
}

function counts(list) {
  const map = new Map();
  for (const key of list) map.set(key, (map.get(key) || 0) + 1);
  return [...map].sort((a, b) => b[1] - a[1]);
}

function bars(entries) {
  const max = Math.max(1, ...entries.map(([, count]) => count));
  const pad = Math.max(...entries.map(([key]) => key.length));
  const span = Math.min(24, width - pad - 9);
  for (const [key, count] of entries) {
    if (!tty || span < 4) { print(key + "  " + count); continue; }
    const length = Math.round(count / max * span);
    print("  " + key.padEnd(pad) + "  " + mint("━".repeat(length)) + dusk("─".repeat(span - length)) + "  " + count);
  }
}

function oss() {
  const groups = counts(external.map(item => item.repo));
  heading("Open source");
  source();
  print("\n  " + mint(external.length) + " PRs  /  " + sky(groups.length) + " repos");
  const totals = states.map(state => external.filter(item => item.state === state).length);
  if (tty) {
    const span = Math.min(58, width - 4);
    let end = 0, sum = 0;
    print("  " + totals.map((count, index) => {
      sum += count;
      const next = Math.round(sum / external.length * span);
      const bar = shade(states[index])("█".repeat(next - end));
      end = next;
      return bar;
    }).join(""));
  }
  print("  " + states.map((state, i) => shade(state)(totals[i] + " " + state)).join(width < 34 ? "\n  " : "  "));
  heading("Most PRs");
  for (const [repo, count] of groups.slice(0, 4)) {
    const label = repo.length > width - 8 ? repo.slice(0, width - 9) + "…" : repo;
    print("  " + peach(String(count).padStart(2)) + "  " + clickable(label, "https://github.com/" + repo));
  }
  tip("prs merged · prs open · kuadrant");
}

function detail(pr) {
  if (!pr) return print("No match. Try pr 1478 or prs open.");
  const url = pullURL(pr);
  heading("PR #" + pr.number + " · " + pr.state);
  print("  " + sky(pr.repo));
  paragraph(pr.title, "  ");
  print("  " + soft("Opened  " + pr.created));
  if (pr.merged) print("  " + mint("Merged  " + pr.merged));
  const entry = featured.find(item => item[1] === pr.number && pr.repo === "Kuadrant/mcp-gateway");
  if (entry) print("  " + peach("Kuadrant  /  " + entry[3]));
  print("\n" + clickable(sky(url), url));
  tip("shuffle · prs " + pr.state);
}

function listPRs() {
  const filters = args.filter(arg => !/^\d+$/.test(arg));
  const pageIndex = Math.max(1, Number(args.find(arg => /^\d+$/.test(arg))) || 1);
  const items = external.filter(pr => filters.every(word => states.includes(word)
    ? pr.state === word : (pr.repo + " " + pr.title).toLowerCase().includes(word)));
  if (!items.length) return print("No matches. Try prs merged, prs open or prs kuadrant.");
  if (!tty) return print(items.map(pr => [pr.state, pr.repo, "#" + pr.number, pr.title, pullURL(pr)].join("\t")).join("\n"));
  const size = width < 52 ? 4 : 6;
  const pages = Math.ceil(items.length / size);
  const index = Math.min(pages, pageIndex);
  heading(items.length + " PRs · " + index + "/" + pages);
  source();
  for (const pr of items.slice((index - 1) * size, index * size)) {
    print("\n  " + shade(pr.state)(pr.state.padEnd(7)) + clickable(sky("#" + pr.number + " ↗"), pullURL(pr)) + soft("  " + pr.created));
    const repoLabel = pr.repo.length + 2 > width ? "…" + pr.repo.slice(3 - width) : pr.repo;
    print("  " + clickable(repoLabel, pullURL(pr)));
    paragraph(pr.title, "  ");
  }
  const next = ["prs", ...filters, index + 1].join(" ");
  const first = items[(index - 1) * size];
  const unique = external.filter(item => item.number === first.number).length === 1;
  tip((index < pages ? next + " · " : "") + (unique ? "pr " + first.number : "shuffle"));
}

function calendar() {
  const weeks = Math.max(1, Math.min(53, Math.floor(Number(page) || 53), width - 7));
  const endDay = new Date(days.at(-1)[0]).getUTCDay();
  const recent = days.slice(command === "heatmap" ? -Math.min(365, 7 * (weeks - 1) + endDay + 1) : -365);
  let run = 0, best = 0, total = 0, active = 0;
  for (const [, count] of recent) {
    total += count;
    if (count) active++;
    run = count ? run + 1 : 0;
    best = Math.max(best, run);
  }
  heading("GitHub activity");
  print("  " + soft(recent[0][0] + " → " + recent.at(-1)[0]));
  print("  " + mint(number(total)) + " contributions");
  print("  " + sky(active) + " active days");
  if (command === "streak" || command === "stats") {
    print("  " + peach(best) + " days · longest streak");
    print("  " + sky(run) + " days · at period end");
    const peak = recent.reduce((a, b) => b[1] > a[1] ? b : a);
    print("  Peak  " + peak[0] + " · " + peak[1]);
  }
  if (command === "streak") return;
  const limit = weeks;
  const offset = new Date(recent[0][0]).getUTCDay();
  const grid = [...Array(offset).fill(null), ...recent];
  while (grid.length % 7) grid.push(null);
  const cells = grid.slice(-limit * 7);
  if (tty) {
    const start = cells.find(Boolean);
    paragraph("Grid from " + start[0], "  ");
    const glyph = [dusk("·"), sky("░"), sky("▒"), mint("▓"), mint("█")];
    let months = "";
    for (let i = 0; i < cells.length; i += 7) {
      const sunday = cells[i]?.[0];
      if (sunday && Number(sunday.slice(8)) <= 7 && i / 7 + 3 <= cells.length / 7) {
        const month = new Date(sunday).toLocaleString("en-US", { month: "short", timeZone: "UTC" });
        months = months.padEnd(i / 7) + month;
      }
    }
    print("      " + soft(months));
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((label, row) => {
      let line = "";
      for (let i = row; i < cells.length; i += 7) line += cells[i] ? glyph[cells[i][2]] : " ";
      print("  " + soft(label) + " " + line);
    });
    print("      Less " + glyph.join("") + " More");
  } else if (command === "heatmap") print(cells.filter(Boolean).map(day => day.slice(0, 2).join(" ")).join("\n"));
  if (command === "stats") {
    heading("Public repos · " + snapshot.date);
    print("  " + snapshot.totalRepos + " original repositories");
    if (snapshot.repos.length === snapshot.totalRepos) {
      const sum = key => snapshot.repos.reduce((n, repo) => n + repo[key], 0);
      print("  " + sum("stars") + " stars · " + sum("forks") + " forks");
    }
    tip("oss · languages · repos");
  }
}

function repositories() {
  const items = snapshot.repos.filter(item => args.every(word =>
    (item.name + " " + (item.language || "")).toLowerCase().includes(word)));
  if (!items.length) return print("No match. Try repos python or repo ossgrid.");
  if (command === "repo" && page) {
    const item = items.find(repo => repo.name.toLowerCase() === args[0]) || items[0];
    heading(item.name);
    print("  " + mint(item.language || "Unclassified") + " · " + item.stars + " stars · " + item.forks + " forks");
    const url = profileURL(item.name);
    return print(clickable(sky(url), url));
  }
  heading("Original repos · " + items.length);
  print("  " + soft(snapshot.date + " · by stars"));
  if (snapshot.totalRepos > snapshot.repos.length) print("  Top " + snapshot.repos.length + " by stars");
  if (!tty) return print(items.map(item => profileURL(item.name)).join("\n"));
  for (const item of items) {
    print("  " + peach("★ " + item.stars) + "  " + clickable(mint(item.name), profileURL(item.name)) + soft("  " + (item.language || "—")));
  }
  tip("repo ossgrid · repos python");
}


switch (command) {
  case "oss": oss(); break;
  case "prs": listPRs(); break;
  case "pr": {
    const matches = external.filter(item => String(item.number) === args[0]?.replace(/^#/, "") &&
      (!args[1] || item.repo.toLowerCase() === args[1]));
    if (matches.length > 1) {
      heading("Choose a repository");
      for (const pr of matches) print(clickable(sky("pr " + pr.number + " " + pr.repo), pullURL(pr)));
    }
    else detail(matches[0]);
    break;
  }
  case "shuffle": detail(approved[Math.floor(Math.random() * approved.length)]); break;
  case "kuadrant":
    heading("Kuadrant · MCP Gateway");
    print("  " + mint(featured.length) + " featured merges");
    for (const [date, id, title, kind] of featured) {
      print("\n  " + clickable(sky("#" + id + " ↗"), "https://github.com/Kuadrant/mcp-gateway/pull/" + id) + "  " + peach(kind) + "  " + soft(date));
      paragraph(title, "  ");
    }
    tip("pr 1478 · prs kuadrant");
    break;
  case "stats":
  case "streak":
  case "heatmap": calendar(); break;
  case "repo":
  case "repos": repositories(); break;
  case "languages":
    heading("Primary languages");
    paragraph("Public non-fork repos · " + snapshot.date, "  ");
    bars(counts(snapshot.repos.map(item => item.language || "Other")));
    tip("repos typescript");
    break;
  case "timeline":
    heading("PR merges by month");
    source();
    bars(counts(approved.map(item => item.merged.slice(0, 7))).sort(([a], [b]) => a.localeCompare(b)));
    break;
  case "github": print(clickable(sky(github), github)); tip("oss · stats · repos"); break;
  case "now": heading("On my desk"); paragraph(now); tip("projects · writing"); break;
  case "writing":
    heading("Writing");
    for (const post of writing) {
      print("  " + peach(post.source));
      paragraph(post.title, "  ");
      paragraph(post.summary, "  ");
      print(clickable(sky(post.url), post.url));
    }
    tip("open writing · open blog");
    break;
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
      const label = "  " + soft("0" + (i + 1)) + "  " + mint(wide ? name.padEnd(14) : name);
      if (wide) print(label + detail);
      else { print(label); paragraph(detail, "      "); }
    });
    print("\n  " + peach("↳ ") + suggestion("open work") + soft("  /  ") + suggestion("open termrent"));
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
      const visible = url.length + 2 > width ? url.replace(/^https:\/\/(www\.)?/, "") : url;
      const link = clickable(sky(visible), name === "Email" ? "mailto:" + url : url);
      if (!tty) print(command === "pages" ? name : url);
      else if (url.length + pad + 2 <= width) print("  " + mint(name.padEnd(pad)) + link);
      else print("  " + mint(name) + "\n  " + link);
    }
    break;
  }
  // jsh aliases open to xdg-open. Preserve the system handler for files and URLs.
  case "xdg-open":
  case "open":
    if (Object.hasOwn(pages, page)) print(clickable(sky(pages[page]), pages[page]));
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
