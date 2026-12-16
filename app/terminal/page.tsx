import type { Metadata } from "next";
import TerminalFolio from "./TerminalFolio";

export const metadata: Metadata = {
  title: "Terminal Portfolio",
  description: "Explore Rajat Srivastav’s portfolio from a browser terminal.",
};

export default function TerminalPage() {
  return <TerminalFolio />;
}
