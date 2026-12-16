"use client";

import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { connect } from "./connect";
import { transfers, type Transfer } from "./transfer";
import styles from "./share.module.css";

function Download({ blob, name }: { blob: Blob; name: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => {
    const link = URL.createObjectURL(blob);
    setUrl(link);
    return () => URL.revokeObjectURL(link);
  }, [blob]);
  return url && <a className={styles.primary} href={url} download={name}>Save file</a>;
}

export default function Share() {
  const controller = useRef<AbortController | null>(null);
  const session = useRef<ReturnType<typeof transfers> | null>(null);
  const [invite, setInvite] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [phase, setPhase] = useState<"idle" | "starting" | "pairing" | "connected">("idle");
  const [transfer, setTransfer] = useState<Transfer>({ stage: "idle" });
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setInvite(location.hash.slice(1));
    return () => controller.current?.abort();
  }, []);

  function stop(reason: string) {
    controller.current?.abort();
    controller.current = null;
    session.current = null;
    setTransfer(previous => previous.stage === "received" ? previous : { stage: "idle" });
    setPhase("idle");
    setInvite("");
    setLink("");
    setMessage(reason);
    setCopied(false);
  }

  function start() {
    const abort = new AbortController();
    controller.current = abort;
    const fail = (reason: string) => { if (!abort.signal.aborted) stop(reason); };
    setPhase("starting");
    setMessage("");
    history.replaceState(null, "", location.pathname);
    void connect(invite, abort.signal, url => {
      setLink(url);
      setPhase("pairing");
    }, () => setPhase("starting"), channel => {
      session.current = transfers(channel, value => { if (!abort.signal.aborted) setTransfer(value); }, () => fail("Transfer interrupted. Please reconnect."));
      setPhase("connected");
      setLink("");
    }, fail).catch(error => fail(error instanceof Error && error.constructor === Error
      ? error.message : "Connection failed. Use a current browser and try again."));
  }

  return (
    <main id="main-content" className={styles.share}>
      <div className={styles.top}><span>Termrent / WebRTC</span><a href="/terminal/?session=termrent">Open CLI ↗</a></div>
      <h1>Share files<span>.</span></h1>
      <section className={styles.panel} aria-live="polite">
        {phase === "idle" && transfer.stage === "received" && <>
          <h2>{transfer.file.name}</h2>
          <p>Disconnected. Your file is ready to save.</p>
          <Download blob={transfer.blob} name={transfer.file.name} />
          <button onClick={() => setTransfer({ stage: "idle" })}>Clear received file</button>
        </>}
        {phase === "idle" && transfer.stage !== "received" && <>
          <h2>{invite ? "Join this device?" : "Pair two devices"}</h2>
          <p>{invite ? "Join only if you trust the person who shared this code. Pairing opens a direct connection and can reveal your network address." :
            "Open this page on one device, then scan its code with the other device’s camera. Same Wi-Fi works best."}</p>
          {message && <strong>{message}</strong>}
          <button className={styles.primary} disabled={invite === null} onClick={start}>{invite === null ? "Loading…" : invite ? "Join device" : "Create QR code"}</button>
        </>}
        {phase === "starting" && <h2>Connecting…</h2>}
        {phase === "pairing" && <>
          <QRCodeSVG value={link} size={224} marginSize={4} title="Pair another device" />
          <h2>Scan to connect</h2>
          <p>Keep this tab open. The first device to join can send and receive files. This private link expires in two minutes.</p>
          <button className={styles.primary} onClick={async () => {
            try { await navigator.clipboard.writeText(link); setCopied(true); }
            catch { window.prompt("Copy this private link", link); }
          }}>{copied ? "Link copied" : "Copy pairing link"}</button>
        </>}
        {phase === "connected" && <>
          <strong className={styles.connected}>● Connected</strong>
          {transfer.stage === "idle" ? <>
            <h2>Choose a file to send</h2>
            <p>{transfer.note || "Either device can send. The receiver approves each file."}</p>
            <label className={styles.primary}>Choose file
              <input type="file" onChange={event => {
                const file = event.target.files?.[0];
                if (file) session.current?.offer(file);
                event.target.value = "";
              }} />
            </label>
          </> : <>
            <h2>{transfer.file.name}</h2>
            <p>{transfer.file.size.toLocaleString("en-US")} bytes</p>
            {transfer.stage === "offer" && <>
              <button className={styles.primary} onClick={() => session.current?.respond(true)}>Accept file</button>
              <button onClick={() => session.current?.respond(false)}>Decline</button>
            </>}
            {transfer.stage === "waiting" && <p>Waiting for approval…</p>}
            {(transfer.stage === "sending" || transfer.stage === "receiving") && <>
              <p>{transfer.stage === "sending" ? "Sending" : "Receiving"} · {Math.floor(100 * transfer.bytes / (transfer.file.size || 1))}%</p>
              <progress value={transfer.bytes} max={transfer.file.size || 1} />
            </>}
            {transfer.stage === "received" && <>
              <Download blob={transfer.blob} name={transfer.file.name} />
              <button onClick={() => session.current?.done()}>Clear received file</button>
            </>}
          </>}
        </>}
        {phase !== "idle" && <button onClick={() => stop("Session ended.")}>{phase === "connected" ? "Disconnect" : "Cancel"}</button>}
      </section>
      <p>Up to 100 MiB per file. Files travel directly between browsers over encrypted WebRTC. Keep both tabs open until you save the file.</p>
    </main>
  );
}
