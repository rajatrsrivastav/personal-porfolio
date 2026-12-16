function hex(bytes: Uint8Array) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function connect(
  invite: string,
  signal: AbortSignal,
  showCode: (url: string) => void,
  connecting: () => void,
  ready: (channel: RTCDataChannel) => void,
  fail: (message: string) => void,
) {
  if (invite && !/^[a-f0-9]{64}$/.test(invite)) throw Error("Invalid invitation. Scan a new QR code.");
  const secret = invite || hex(crypto.getRandomValues(new Uint8Array(32)));
  const bytes = Uint8Array.from(secret.match(/../g)!, part => parseInt(part, 16));
  const key = await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["encrypt", "decrypt"]);
  const id = hex(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
  const encoder = new TextEncoder();
  signal.throwIfAborted();
  const peer = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.cloudflare.com:3478" }] });
  signal.addEventListener("abort", () => peer.close(), { once: true });
  const timeout = (ms: number, message: string) => {
    const timer = setTimeout(() => fail(message), ms);
    signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
    return timer;
  };
  const deadline = timeout(150000, "Pairing timed out. Create a new QR code.");
  function watch(channel: RTCDataChannel) {
    channel.onopen = () => {
      clearTimeout(deadline);
      if (!signal.aborted) ready(channel);
    };
    channel.onclose = () => fail("The other device disconnected.");
  }
  peer.onconnectionstatechange = () => {
    if (peer.connectionState === "failed") fail("Direct connection failed. Try the same Wi-Fi without a VPN.");
  };

  async function exchange(role: string, body = "read") {
    const response = await fetch("/api/pair/" + id + "/" + role, { method: "POST", body, signal });
    if (response.status === 409) throw Error("Invitation already used. Create a new QR code.");
    if (!response.ok) throw Error("Pairing service unavailable. Please retry.");
    return response.text();
  }

  async function publish(role: "offer" | "answer") {
    await peer.setLocalDescription();
    // Send the candidates together so only two signaling messages are needed.
    if (peer.iceGatheringState !== "complete") {
      await new Promise<void>(resolve => {
        const timer = setTimeout(resolve, 5000);
        peer.onicegatheringstatechange = () => {
          if (peer.iceGatheringState === "complete") {
            clearTimeout(timer);
            resolve();
          }
        };
        signal.addEventListener("abort", () => { clearTimeout(timer); resolve(); }, { once: true });
      });
    }
    signal.throwIfAborted();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv, additionalData: encoder.encode(role) }, key,
      encoder.encode(peer.localDescription!.sdp),
    );
    await exchange(role, btoa(String.fromCharCode(...iv, ...new Uint8Array(ciphertext))));
  }

  async function receive(type: "offer" | "answer", payload: string) {
    const packet = Uint8Array.from(atob(payload), char => char.charCodeAt(0));
    const sdp = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: packet.slice(0, 12), additionalData: encoder.encode(type) },
      key, packet.slice(12),
    );
    await peer.setRemoteDescription({ type, sdp: new TextDecoder().decode(sdp) });
  }

  if (invite) {
    const offer = await exchange("offer");
    if (!offer) throw Error("This code expired. Scan a new QR code.");
    peer.ondatachannel = event => watch(event.channel);
    await receive("offer", offer);
    await publish("answer");
  } else {
    watch(peer.createDataChannel("termrent"));
    await publish("offer");
    showCode(location.origin + "/terminal/?session=termrent#" + secret);
    const expires = Date.now() + 120000;
    while (true) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      signal.throwIfAborted();
      if (Date.now() >= expires) throw Error("Code expired. Create a new QR code.");
      const answer = await exchange("answer");
      if (answer) {
        connecting();
        await receive("answer", answer);
        break;
      }
    }
  }
  if (peer.connectionState !== "connected") {
    const timer = timeout(25000, "Could not pair. Try the same Wi-Fi and scan a fresh code.");
    peer.addEventListener("connectionstatechange", () => {
      if (peer.connectionState === "connected") clearTimeout(timer);
    });
  }
}
