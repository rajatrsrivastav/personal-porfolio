import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import TerminalFolio from "./TerminalFolio";

export const metadata: Metadata = {
  title: "Terminal Portfolio",
  description: "Explore Rajat Srivastav’s portfolio from a browser terminal.",
};

export default function TerminalPage() {
  const folioScript = readFileSync("app/terminal/folio.mjs", "utf8");
  return <TerminalFolio folioScript={folioScript} />;
}
