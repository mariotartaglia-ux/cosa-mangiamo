// Recipe moderation: Mario approves/rejects drafts from pending-recipes.js.
// GET  -> { id: {decision:"approve"|"reject", at} }  (public, the page uses it)
// POST {key, id, decision:"approve"|"reject"|"remove"|"undo"}  (remove hides any recipe; photo asks for a new picture, kept in state._photo {id: img url at request time}) -> only with Mario's private key (sha256 checked).
import { getStore } from "@netlify/blobs";
import { createHash } from "node:crypto";

const KEY_SHA256 = "230cb1295d84d990fa3006226ed537b255c220246cda12dc1ce7c2237190a604";
const ID = /^[a-z0-9-]{2,60}$/;
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default async (req) => {
  const store = getStore({ name: "moderation", consistency: "strong" });
  const state = (await store.get("state", { type: "json" })) || {};
  if (req.method === "GET") return json(state);
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let body; try { body = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  const { key, id, decision } = body || {};
  if (createHash("sha256").update(String(key || "")).digest("hex") !== KEY_SHA256) return json({ error: "not allowed" }, 403);
  if (decision === "check") return json({ ok: true });
  if (!ID.test(id || "") || !["approve", "reject", "remove", "undo", "photo", "photo-undo"].includes(decision)) return json({ error: "bad input" }, 400);
  const at = new Date().toISOString().slice(0, 10);
  if (decision === "photo") { state._photo = { ...(state._photo || {}), [id]: String(body.img || at).slice(0, 600) }; }
  else if (decision === "photo-undo") { if (state._photo) delete state._photo[id]; }
  else if (decision === "undo") delete state[id]; else state[id] = { decision, at };
  await store.setJSON("state", state);
  return json(state);
};

export const config = { path: "/api/moderation" };
