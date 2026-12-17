import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import { getActivity } from "../v2/data";
import TerminalFolio from "./TerminalFolio";

export const metadata: Metadata = {
  title: "Terminal",
  description: "Explore Rajat’s work, run shell commands and try Termrent in your browser.",
};

export default async function TerminalPage() {
  const folioScript = readFileSync("app/terminal/folio.mjs", "utf8");
  const activity = await getActivity();
  const now = readFileSync("content/now.md", "utf8").trim();
  return <TerminalFolio folioScript={folioScript} activity={JSON.stringify({ ...activity, now })} />;
}
