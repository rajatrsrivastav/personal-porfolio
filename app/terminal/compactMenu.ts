import type { WebContainer } from "@webcontainer/api";

// Termrent 1.1.0 truncates each line before rendering. Shorten the browser
// copy in the ephemeral install, preserving the numbered menu and handlers.
export async function compactMenu(vm: WebContainer) {
  const file = "node_modules/termrent/lib/terminal-ui.js";
  const source = await vm.fs.readFile(file, "utf8");
  await vm.fs.writeFile(file, source
    .replace("Waiting - only this computer is connected. Connect another device.", "Pair a device to begin.")
    .replace("Send files securely between your devices.", "Device-to-device transfer")
    .replace("Choose a file, connect a device, then confirm.", "Pick a local file.")
    .replace("Choose where incoming files are saved.", "Pair and accept.")
    .replace("Scan a QR code on your phone.", "Scan a QR code.")
    .replace("Find shared rooms on your network.", "Find local rooms.")
    .replace("Change the receive folder for this session.", "Session options."));
}
