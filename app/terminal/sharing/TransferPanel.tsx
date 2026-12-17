"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { QRCodeSVG } from "qrcode.react";
import { connect } from "./connect";
import type { MenuAction } from "../browserMenu";
import { limit, transfers, type Transfer } from "./transfer";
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

export type TransferControls = { choose: (action: MenuAction) => void };

type Props = {
  ref: Ref<TransferControls>;
  visible: boolean;
  embedded?: boolean;
  reveal: () => void;
  back: () => void;
};

export default function TransferPanel({ ref, visible, reveal, back, embedded = false }: Props) {
  const picker = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<File | null>(null);
  const [warning, setWarning] = useState("");
  const controller = useRef<AbortController | null>(null);
  const session = useRef<ReturnType<typeof transfers> | null>(null);
  const [invite, setInvite] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [phase, setPhase] = useState<"idle" | "starting" | "pairing" | "connected">("idle");
  const [transfer, setTransfer] = useState<Transfer>({ stage: "idle" });
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    setInvite(embedded ? "" : location.hash.slice(1));
    return () => controller.current?.abort();
  }, [embedded]);

  useEffect(() => {
    if (!visible) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") back();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [visible, back]);

  useImperativeHandle(ref, () => ({
    choose(action) {
      if (action === "send" && transfer.stage === "idle") {
        picker.current?.click();
        return;
      }
      reveal();
      if (phase === "idle" && !invite && transfer.stage === "idle") start();
    },
  }));

  function chooseFile(file: File) {
    reveal();
    if (file.size > limit) {
      setWarning("Choose a file up to 100 MiB.");
      return;
    }
    setWarning("");
    setPending(file);
    if (phase === "idle" && !invite) start();
  }

  function stop(reason: string) {
    setPending(null);
    setWarning("");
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
    if (controller.current) return;
    const abort = new AbortController();
    controller.current = abort;
    const fail = (reason: string) => { if (!abort.signal.aborted) stop(reason); };
    setPhase("starting");
    setMessage("");
    if (!embedded) history.replaceState(history.state, "", location.pathname + location.search);
    void connect(invite, abort.signal, url => {
      setLink(url);
      setPhase("pairing");
    }, () => setPhase("starting"), channel => {
      session.current = transfers(channel, value => {
        if (abort.signal.aborted) return;
        setTransfer(value);
        if (value.stage === "offer" || value.stage === "received") reveal();
      }, () => fail("Transfer interrupted. Please reconnect."));
      setPhase("connected");
      setLink("");
    }, fail).catch(error => fail(error instanceof Error && error.constructor === Error
      ? error.message : "Connection failed. Use a current browser and try again."));
  }

  return (
    <div className={styles.share}>
      <div className={styles.top}>Termrent <span>/ {phase === "connected" ? "File transfer" : "Pair devices"}</span>
        <button type="button" onClick={back}>Esc · Menu</button>
      </div>
      <input hidden ref={picker} type="file" aria-label="Choose a local file" onChange={event => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file) chooseFile(file);
      }} />
      <section className={styles.panel} aria-live="polite">
        {warning && <strong role="alert">{warning}</strong>}
        {pending && transfer.stage === "idle" && <>
          <h2>{pending.name}</h2>
          <p>{pending.size.toLocaleString("en-US")} bytes · Selected on this device</p>
          {phase === "connected" && <button className={styles.primary} onClick={() => {
            session.current?.offer(pending);
            setPending(null);
          }}>Send file</button>}
          <button onClick={() => setPending(null)}>Remove file</button>
        </>}
        {phase === "idle" && transfer.stage === "received" && <>
          <h2>{transfer.file.name}</h2>
          <p>Disconnected. Your file is ready to save.</p>
          <Download blob={transfer.blob} name={transfer.file.name} />
          <button onClick={() => setTransfer({ stage: "idle" })}>Clear received file</button>
        </>}
        {phase === "idle" && transfer.stage !== "received" && <>
          <h2>{invite ? "Join this device?" : "Pair two devices"}</h2>
          <p>{invite ? "Join only if you trust the person who shared this code. Pairing opens a direct connection and can reveal your network address." :
            "Create a code here. Scan it with your phone on the same Wi-Fi."}</p>
          {message && <strong>{message}</strong>}
          <button className={styles.primary} disabled={invite === null} onClick={start}>{invite === null ? "Loading…" : invite ? "Join device" : "Create QR code"}</button>
        </>}
        {phase === "starting" && <h2>Connecting…</h2>}
        {phase === "pairing" && <>
          <QRCodeSVG value={link} size={224} marginSize={4} title="Pair another device" />
          <h2>Scan with your phone</h2>
          <p>The first device to join can send and receive files. This private link expires in two minutes.</p>
          <button className={styles.primary} onClick={async () => {
            try { await navigator.clipboard.writeText(link); setCopied(true); }
            catch { window.prompt("Copy this private link", link); }
          }}>{copied ? "Link copied" : "Copy pairing link"}</button>
        </>}
        {phase === "connected" && <>
          <strong className={styles.connected}>● Connected</strong>
          {transfer.stage === "idle" ? <>
            {!pending && <>
              <p>{transfer.note || "Either device can send. The receiver approves each file."}</p>
              <button className={styles.primary} onClick={() => picker.current?.click()}>Send a file</button>
            </>}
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
    </div>
  );
}
