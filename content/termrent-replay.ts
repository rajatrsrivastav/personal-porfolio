// TODO(rajat): add an actual CLI capture to accompany this README walkthrough.
const link = "'<shared-link>'";
export const termrentCommands = [
  {
    label: "npx termrent",
    command: "npx termrent",
    output: [
      "Start a relay on the local network.",
      "Scan the QR code or open the printed link on your phone.",
    ],
  },
  {
    label: "--join",
    command: `npx termrent --join ${link}`,
    output: ["Open an existing room using its full shared link."],
  },
  {
    label: "--send ./archive.tar",
    command: `npx termrent --join ${link} --send ./archive.tar`,
    output: ["Send archive.tar to the existing room, then exit."],
  },
];
