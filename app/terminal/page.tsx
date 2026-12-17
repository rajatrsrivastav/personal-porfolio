import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import TerminalFolio from "./TerminalFolio";

export const metadata: Metadata = {
  title: "Terminal",
  description: "Explore Rajat’s work, run shell commands and try Termrent in your browser.",
};

export default function TerminalPage() {
  const folioScript = readFileSync("app/terminal/folio.mjs", "utf8");
  return <TerminalFolio folioScript={folioScript} />;
}
