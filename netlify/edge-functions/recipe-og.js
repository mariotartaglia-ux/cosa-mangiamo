// Gives shared recipe links (/?recipe=<id>) a preview with that dish's name, line and photo.
// Any failure falls back to the normal page.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default async (req, context) => {
  const url = new URL(req.url);
  const id = url.searchParams.get("recipe");
  if (!id || !/^[a-z0-9-]{2,60}$/.test(id)) return;
  const res = await context.next();
  const html = await res.text();
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  try {
    const win = { RECIPES: [] };
    for (const p of ["/recipes.js", "/extra-recipes.js"]) {
      const src = await (await fetch(new URL(p, url))).text();
      new Function("window", src)(win);
    }
    const r = win.RECIPES.find((x) => x.id === id);
    if (!r) return new Response(html, { status: res.status, headers });
    const title = `${r.name} · Cosa Mangiamo?`;
    const desc = `${r.tag} ${r.region} · ${r.time} min.`;
    const link = `${url.origin}/?recipe=${id}`;
    const set = (attr, key, val) => (h) =>
      h.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(val)}$2`);
    let out = [
      set("property", "og:title", title), set("property", "og:description", desc),
      set("property", "og:url", link), set("property", "og:image", r.img),
      set("property", "og:image:secure_url", r.img), set("property", "og:image:alt", r.name),
      set("name", "twitter:title", title), set("name", "twitter:description", desc),
      set("name", "twitter:image", r.img), set("name", "description", desc),
    ].reduce((h, f) => f(h), html);
    out = out.replace(/<meta property="og:image:(type|width|height)"[^>]*>\n?/g, "")
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
    return new Response(out, { status: res.status, headers });
  } catch {
    return new Response(html, { status: res.status, headers });
  }
};

export const config = { path: "/" };
