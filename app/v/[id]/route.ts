// Streams a portfolio video from Google Drive so a plain <video> tag can play it.
// Drive refuses cross-site requests made by browsers, so the browser asks this
// route (same site) and the server fetches the file, passing Range through.

// Only the portfolio's own files can be streamed, so this is not an open proxy.
const ALLOWED = new Set([
  "1zUS_IBZ4GpCwsVhWVDbMc2TNF_v-Gka1",
  "1Th7CPhBAgpzj45kc_l4bz8HhphCpu_tp",
  "1pX2DgRN_AkW32bEbWrQenUhyJi6yZB7z",
  "1izbLf9_75VJm5pE9FzpW0a9mmaWEy3uS",
  "1tI0s3_AqkAEYVjzQSgbs04XZI3lh9mmp",
  "15QF5v_BOJRt1jwuT8xFAY9fXdmj0CswF",
  "1aVeay1xTE03yL5iD_WzTvZE0BNFeDNUP",
  "1wF3JOHd2ki3qFQ4i2sEJr6LXwTYUtVlF",
  "1oLCwiGihlUNx2z65FjWQyprzA-z5EM5g",
  "1y2diOzowrjTtdDrzml46--iqOj10PmkO",
  "1EKMlZkqWuWH2zyEYea7TRCQCqcpfnLH4",
  "1wbt5kD64Vpligv3RFwmsB7FeSYqkvM0G",
  "1njHo6esQsy0MxSMACgtbp9YoqVXfDU0I",
  "13at75v-hWXYNwzSk4-J-knaX6LuKqULV",
]);

const PASS = ["content-type", "content-length", "content-range", "accept-ranges", "last-modified", "etag"];

async function stream(request: Request, id: string, head: boolean) {
  if (!ALLOWED.has(id)) return new Response("Not found", { status: 404 });
  const headers: Record<string, string> = {};
  const range = request.headers.get("range");
  if (range) headers.range = range;
  const upstream = await fetch(
    `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
    { headers, method: head ? "HEAD" : "GET", signal: request.signal, cache: "no-store" },
  );
  const type = upstream.headers.get("content-type") || "";
  if (!upstream.ok || !type.startsWith("video/")) {
    upstream.body?.cancel();
    return new Response("Video unavailable", { status: 502 });
  }
  const out = new Headers({ "cache-control": "public, max-age=3600", "accept-ranges": "bytes" });
  for (const k of PASS) {
    const v = upstream.headers.get(k);
    if (v) out.set(k, v);
  }
  return new Response(head ? null : upstream.body, { status: upstream.status, headers: out });
}

export async function GET(request: Request, ctx: { params: Promise<{ id: string }> }) {
  return stream(request, (await ctx.params).id, false);
}

export async function HEAD(request: Request, ctx: { params: Promise<{ id: string }> }) {
  return stream(request, (await ctx.params).id, true);
}
