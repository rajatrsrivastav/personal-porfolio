import type { WebContainer } from "@webcontainer/api";

// Render inside the pinned CLI so its own selection, resize and incremental
// redraw logic remain authoritative. Small split screens keep the stock menu.
const home = String.raw`
    if (mode === 'home' && !busy && !notice && !connectionError && !transfers.size &&
        height >= 18 && width >= 26) {
      const menu = menuItems();
      const rows = [];
      const ink = (rgb, text) => color ? '\x1b[38;2;' + rgb + 'm' + text + '\x1b[0m' : text;
      const coral = text => ink('255;121;93', text);
      const muted = text => ink('174;168;158', text);
      const line = ink('65;61;55', '─'.repeat(width));
      const hints = ['Pick a local file', 'Accept a file', 'Show a QR code',
        'Find local rooms', 'Session preferences'];
      const stride = Math.min(6, Math.floor((height - 3) / menu.length));
      const space = height - stride * menu.length;
      const title = 'termrent';
      rows.push(coral('↗ ') + title + ' '.repeat(width - title.length - 8) + muted('v1.1.0'));
      if (space >= 5) rows.push('', '  ' + muted('File transfer  /  WebRTC'));
      if (space >= 7) rows.push('');
      rows.push(line);
      menu.forEach(([label], i) => {
        const start = rows.length;
        const active = selected === i;
        const lead = active ? '❯' : ' ';
        const name = '0' + (i + 1) + '. ' + label;
        const pad = Math.floor((stride - 2) / 2);
        const band = (body, shade) => {
          const text = (shade || !body ? ' ' : lead) + body.padEnd(width - 1);
          if (!color) return text;
          if (!active) return shade ? muted(text) : text;
          return '\x1b[48;2;47;31;26m\x1b[38;2;255;121;93m' + text[0] +
            (shade ? '\x1b[38;2;224;188;171m' : '\x1b[1m') + text.slice(1) + '\x1b[0m';
        };
        if (pad) rows.push(band('', false));
        rows.push(band(' ' + name.padEnd(width - 4) + '› ', false));
        rows.push(band('     ' + hints[i].slice(0, width - 6), true));
        while (rows.length < start + stride - 1)
          rows.push(band('', false));
        rows.push(line);
      });
      if (height - rows.length >= 3) rows.push('');
      if (height - rows.length >= 2) rows.push(coral('  ↳ ') + muted('Same Wi-Fi · 100 MiB'.slice(0, width - 4)));
      if (rows.length < height) rows.push(muted('  Tap a row or press 1–5'));
      draw(rows, width, height);
      return;
    }
`;

export async function compactMenu(vm: WebContainer) {
  const file = "node_modules/termrent/lib/terminal-ui.js";
  const source = await vm.fs.readFile(file, "utf8");
  const marker = "    const footer = plain(";
  if (!source.includes(marker) || source.includes("const stride =")) return;
  await vm.fs.writeFile(file, source
    .replace(marker, home + marker)
    .replace("Waiting - only this computer is connected. Connect another device.", "Pair a device to begin.")
    .replace("Send files securely between your devices.", "Device-to-device transfer")
    .replace("Choose a file, connect a device, then confirm.", "Pick a local file.")
    .replace("Choose where incoming files are saved.", "Pair and accept.")
    .replace("Scan a QR code on your phone.", "Scan a QR code.")
    .replace("Find shared rooms on your network.", "Find local rooms.")
    .replace("Change the receive folder for this session.", "Session options."));
}
