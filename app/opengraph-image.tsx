import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const alt = "Rajat Srivastav — Full-stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const [geist, serif] = await Promise.all([
    readFile(join(process.cwd(), "app/v2/fonts/Geist-Medium.ttf")),
    readFile(join(process.cwd(), "app/v2/fonts/InstrumentSerif-Italic.ttf")),
  ]);
  return new ImageResponse(
    <div
      style={{
        fontFamily: "Geist",
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#FAF9F6",
        color: "#1A1917",
        padding: "40px 72px",
        flexDirection: "column",
        border: "24px solid #E4E1DA",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 24,
          borderBottom: "1px solid #CFCBC2",
          paddingBottom: 20,
        }}
      >
        RS · Rajat Srivastav
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 64,
          letterSpacing: -3,
          lineHeight: 1.05,
          marginTop: 32,
        }}
      >
        <span>AI, full-stack & DevOps engineer</span>
        <span style={{ fontStyle: "italic", fontFamily: "Instrument Serif" }}>
          Shipping to production and upstream.
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #CFCBC2",
          paddingTop: 25,
          marginTop: 40,
          fontSize: 38,
        }}
      >
        {["8 PRs", "5 months", "~13M rows", "33→52 MiB/s"].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div style={{ display: "flex", marginTop: 28, fontSize: 20 }}>
        rajatsrivastav.dev
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist", data: geist, weight: 500, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
