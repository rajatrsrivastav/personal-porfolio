// Only encrypted session descriptions pass through this endpoint.
export async function pair(request, env) {
  const url = new URL(request.url);
  const match = /^\/api\/pair\/([a-f0-9]{64})\/(offer|answer)$/.exec(url.pathname);
  if (!match) return new Response(null, { status: 404 });
  if (request.method !== "POST" || request.headers.get("Origin") !== url.origin) {
    return new Response(null, { status: 403 });
  }
  const length = Number(request.headers.get("Content-Length"));
  if (!Number.isInteger(length) || length < 1 || length > 24000) {
    return new Response(null, { status: 413 });
  }
  const { success } = await env.PAIR_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") || "local" });
  if (!success) return new Response(null, { status: 429 });
  const payload = await request.text();
  const read = payload === "read";
  if (!read && !/^[A-Za-z0-9+/]{60,23998}={0,2}$/.test(payload)) {
    return new Response(null, { status: 400 });
  }
  const key = "termrent:pair:" + match[1] + ":" + match[2];
  const command = read ? ["GET", key] : ["SET", key, payload, "NX", "EX", 120];
  const response = await fetch(env.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: { Authorization: "Bearer " + env.UPSTASH_REDIS_REST_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  if (!response.ok) return new Response(null, { status: 503 });
  const { result, error } = await response.json();
  if (error) return new Response(null, { status: 503 });
  if (!read && !result) return new Response(null, { status: 409 });
  return new Response(result || "", { headers: { "Cache-Control": "no-store" } });
}
