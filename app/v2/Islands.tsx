"use client";
import { useEffect, useState } from "react";

export function Clock({
  initial,
  compact = false,
}: {
  initial: string;
  compact?: boolean;
}) {
  const [time, setTime] = useState(initial);
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className={compact ? "mono" : "clock"}>
      {time}
      {!compact && <small>IST · UTC+5:30</small>}
    </span>
  );
}
const email = "rajatrsrivastav810@gmail.com";
export function CopyEmail() {
  const [message, setMessage] = useState("Copy email");
  useEffect(() => {
    if (message === "Copy email") return;
    const timer = setTimeout(() => setMessage("Copy email"), 1600);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <button
      className="btn ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setMessage("Copied");
        } catch {
          setMessage(email);
        }
      }}
    >
      <span aria-live="polite">{message}</span>
      <span className="kbd">C</span>
    </button>
  );
}
