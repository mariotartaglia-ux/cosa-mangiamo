// Shared thumbs-up counts. No accounts: each browser remembers its own likes locally.
import { getStore } from "@netlify/blobs";

const ID = /^[a-z0-9-]{2,60}$/;
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default async (req) => {
  const store = getStore({ name: "likes", consistency: "strong" });
  if (req.method === "GET") {
    const { blobs } = await store.list();
    const counts = {};
    await Promise.all(blobs.map(async ({ key }) => { counts[key] = Number(await store.get(key)) || 0; }));
    return json(counts);
  }
  if (req.method === "POST") {
    let body;
    try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
    const { id, delta } = body || {};
    if (!ID.test(id || "") || (delta !== 1 && delta !== -1)) return json({ error: "bad input" }, 400);
    const n = Math.max(0, (Number(await store.get(id)) || 0) + delta);
    await store.set(id, String(n));
    return json({ id, count: n });
  }
  return json({ error: "method" }, 405);
};

export const config = { path: "/api/likes" };
