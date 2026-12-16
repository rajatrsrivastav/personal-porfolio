export const limit = 100 * 1024 * 1024;
type Details = { name: string; size: number };
export type Transfer =
  | { stage: "idle"; note?: string }
  | { stage: "offer" | "waiting" | "sending" | "receiving"; file: Details; bytes: number }
  | { stage: "received"; file: Details; blob: Blob };

export function transfers(channel: RTCDataChannel, update: (value: Transfer) => void, fail: () => void) {
  let state: Transfer = { stage: "idle" };
  let source: File | undefined;
  let chunks: ArrayBuffer[] = [];
  channel.binaryType = "arraybuffer";
  channel.bufferedAmountLowThreshold = 128 * 1024;
  const change = (value: Transfer) => { state = value; update(value); };
  const send = (type: string, file?: Details) => channel.send(JSON.stringify({ type, file }));

  async function stream(file: File) {
    change({ stage: "sending", file, bytes: 0 });
    for (let offset = 0; offset < file.size; offset += 16384) {
      const data = await file.slice(offset, offset + 16384).arrayBuffer();
      if (channel.bufferedAmount > 512 * 1024) {
        await new Promise<void>((resolve, reject) => {
          const closed = () => reject(Error("Closed"));
          channel.addEventListener("close", closed, { once: true });
          channel.onbufferedamountlow = () => {
            channel.removeEventListener("close", closed);
            resolve();
          };
        });
      }
      channel.send(data);
      const bytes = offset + data.byteLength;
      if (bytes % 262144 === 0 || bytes === file.size) change({ stage: "sending", file, bytes });
    }
    send("end");
  }

  channel.onmessage = ({ data }) => {
    try {
      if (data instanceof ArrayBuffer) {
        if (state.stage !== "receiving" || !data.byteLength || data.byteLength > 16384) return fail();
        const bytes = state.bytes + data.byteLength;
        if (bytes > state.file.size || (bytes < state.file.size && data.byteLength !== 16384)) return fail();
        chunks.push(data);
        state = { ...state, bytes };
        if (bytes % 262144 === 0 || bytes === state.file.size) update(state);
        return;
      }
      if (typeof data !== "string" || data.length > 2048) return fail();
      const { type, file } = JSON.parse(data);
      if (type === "offer") {
        if (state.stage !== "idle") return send("busy");
        if (!Number.isSafeInteger(file.size) || file.size < 0 || file.size > limit ||
            typeof file.name !== "string" || !file.name || file.name.length > 255) return fail();
        change({ stage: "offer", file, bytes: 0 });
      } else if (type === "accept" && state.stage === "waiting" && source) {
        void stream(source).catch(fail);
      } else if ((type === "decline" || type === "busy") && state.stage === "waiting") {
        source = undefined;
        change({ stage: "idle", note: type === "busy" ? "Other device is busy. Try again." : "File declined." });
      } else if (type === "end" && state.stage === "receiving" && state.bytes === state.file.size) {
        const blob = new Blob(chunks, { type: "application/octet-stream" });
        chunks = [];
        change({ stage: "received", file: state.file, blob });
        send("received");
      } else if (type === "received" && state.stage === "sending" && state.bytes === state.file.size) {
        source = undefined;
        change({ stage: "idle", note: "File received by the other device." });
      } else fail();
    } catch { fail(); }
  };
  return {
    offer(file: File) {
      if (state.stage !== "idle") return;
      if (file.size > limit) return change({ stage: "idle", note: "Choose a file up to 100 MiB." });
      source = file;
      change({ stage: "waiting", file, bytes: 0 });
      send("offer", { name: file.name, size: file.size });
    },
    respond(accept: boolean) {
      if (state.stage !== "offer") return;
      change(accept ? { ...state, stage: "receiving" } : { stage: "idle" });
      send(accept ? "accept" : "decline");
    },
    done() { if (state.stage === "received") change({ stage: "idle" }); },
  };
}
