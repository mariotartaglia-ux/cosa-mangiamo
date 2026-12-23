// Builds one static page per live recipe (/recipes/<id>/), the /recipes/ index and sitemap.xml.
// Runs on every Netlify build, so recipes.js and extra-recipes.js stay the only place to edit recipes.
// Drafts (pending-recipes.js) are never read. Recipes Mario removed in review mode are left out.
// Local run without the live site: MODERATION_FILE=state.json node scripts/build-recipe-pages.mjs
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://cosamangiamo.food";
const ID = /^[a-z0-9-]{2,60}$/;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const pageUrl = (r) => `${SITE}/recipes/${r.id}/`;
const commons = (f) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));

async function loadRecipes() {
  const win = { RECIPES: [] };
  for (const f of ["recipes.js", "extra-recipes.js"]) new Function("window", await readFile(path.join(ROOT, f), "utf8"))(win);
  const seen = new Set();
  for (const r of win.RECIPES) {
    if (!ID.test(r.id) || seen.has(r.id)) throw new Error(`Bad or duplicate recipe id: ${r.id}`);
    seen.add(r.id);
    for (const k of ["name", "region", "time", "tag", "img", "side"]) if (!r[k]) throw new Error(`${r.id} is missing ${k}`);
    if (!r.ing?.length || !r.steps?.length) throw new Error(`${r.id} needs ingredients and steps`);
  }
  return win.RECIPES;
}

// Stops the build if the list can't be read: the current site stays up and a removed recipe can't come back.
async function loadModeration() {
  if (process.env.MODERATION_FILE) return JSON.parse(await readFile(process.env.MODERATION_FILE, "utf8"));
  let last;
  for (let i = 0; i < 4; i++) {
    try {
      const res = await fetch(`${SITE}/api/moderation`, { signal: AbortSignal.timeout(10000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) { last = e; await new Promise((s) => setTimeout(s, 1500 * (i + 1))); }
  }
  throw new Error(`Could not read the removed-recipes list: ${last.message}`);
}

// Same rounding as fmtQty in index.html.
const PLURAL = { cup: "cups", bunch: "bunches", "can (796 ml)": "cans (796 ml)", "jar (680 ml)": "jars (680 ml)", head: "heads", clamshell: "clamshells", pint: "pints", bag: "bags", box: "boxes", pack: "packs", stalk: "stalks", sprig: "sprigs" };
const SINGULAR = { cups: "cup", cloves: "clove", bunches: "bunch", sprigs: "sprig", slices: "slice", stalks: "stalk", cans: "can" };
function qty(q, unit) {
  if (unit === "g") return q >= 1000 ? `${Math.round(q / 100) / 10} kg` : `${Math.round(q)} g`;
  if (unit === "kg") return `${Math.round(q * 10) / 10} kg`;
  const whole = Math.floor(q), frac = q - whole;
  const fr = frac < 0.13 ? "" : frac < 0.38 ? "¼" : frac < 0.6 ? "½" : frac < 0.88 ? "¾" : "";
  const num = `${(frac >= 0.88 ? whole + 1 : whole) || ""}${fr}` || "1";
  return unit ? `${num} ${q > 1.01 ? PLURAL[unit] || unit : SINGULAR[unit] || unit}` : num;
}

const PROT_RX = [["chicken", /chicken|pollo/], ["fish", /fish|salmon|cod|shrimp|clam|mussel|tuna|seafood|prawn|swordfish/], ["lamb", /lamb|abbacchio/], ["beef", /beef|veal|steak|striploin|chuck|sirloin|ribeye/], ["pork", /pork|sausage|guanciale|pancetta|speck|prosciutto|salami/]];
function kind(r) {
  if (r.type === "carb") return "carb";
  if (r.protein) return r.protein;
  for (const i of r.ing.filter((x) => x[3] === "meat" || x[3] === "deli")) for (const [k, rx] of PROT_RX) if (rx.test(i[0].toLowerCase())) return k;
  return "veg";
}
const GROUPS = [["chicken", "Chicken"], ["beef", "Beef & veal"], ["pork", "Pork"], ["fish", "Fish & seafood"], ["lamb", "Lamb"], ["veg", "Veggie"], ["carb", "Pasta & rice"]];

// Same kind of dish first, then the ones that follow in the list, so every recipe gets linked.
function related(r, all) {
  const i = all.indexOf(r);
  const after = [...all.slice(i + 1), ...all.slice(0, i)];
  return [...after.filter((x) => kind(x) === kind(r)), ...after.filter((x) => kind(x) !== kind(r))].slice(0, 3);
}

const CSS = `:root{--red:#b23a2e;--green:#3d6b45;--cream:#fbf6ee;--ink:#2b2420;--muted:#6f645c;--line:#eadfce}
*{box-sizing:border-box}
body{margin:0;font-family:Georgia,"Iowan Old Style",serif;background:var(--cream);color:var(--ink);line-height:1.55}
header{padding:16px 20px 12px;text-align:center;border-bottom:6px solid;border-image:linear-gradient(90deg,var(--green) 33%,#fff 33% 66%,var(--red) 66%) 1;background:#fff}
header a{color:inherit;text-decoration:none;font-size:1.5rem;font-weight:700}
main{max-width:760px;margin:0 auto;padding:18px 18px 40px}
.wide{max-width:1100px}
nav,.meta,.credit,.btn,footer{font-family:system-ui,sans-serif}
nav{font-size:.9rem;margin-bottom:12px}
a{color:var(--green)}
h1{font-size:2rem;line-height:1.15;margin:0 0 6px}
h2{font-size:1.35rem;margin:28px 0 8px}
.meta{color:var(--muted);font-size:.92rem}
.lead{font-size:1.1rem}
.hero{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:14px;display:block;background:#eee}
.credit{font-size:.78rem;color:var(--muted);margin:6px 0 18px}
.box{background:#fff;border-radius:14px;padding:4px 18px;box-shadow:0 1px 3px rgba(0,0,0,.08);margin:0;list-style:none}
.box li{display:flex;gap:14px;padding:10px 0;border-bottom:1px solid var(--line)}
.box li:last-child{border:0}
.box b{flex:0 0 116px}
ol{padding-left:24px}
ol li{margin-bottom:12px;padding-left:4px}
.btn{display:inline-block;background:var(--green);color:#fff;text-decoration:none;font-weight:600;border-radius:10px;padding:12px 18px;margin-top:10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;padding:0;margin:0;list-style:none}
.grid a{display:block;height:100%;background:#fff;color:inherit;text-decoration:none;border-radius:14px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.grid img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;display:block;background:#eee}
.grid span{display:block;padding:0 12px 12px}
.grid .nm{padding:10px 12px 2px;font-weight:700}
footer{text-align:center;font-size:.85rem;padding:0 18px 32px}`;

const card = (r) => `<li><a href="/recipes/${r.id}/"><img src="${esc(r.img)}" alt="" loading="lazy" width="400" height="300"><span class="nm">${esc(r.name)}</span><span class="meta">${esc(r.region)} · ${r.time} min</span></a></li>`;

const shell = ({ title, desc, url, img, imgAlt, type, ld, body, wide }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Cosa Mangiamo?">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:alt" content="${esc(imgAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#3d6b45">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<style>${CSS}</style>
${ld}
</head>
<body>
<header><a href="/">🍝 Cosa Mangiamo?</a></header>
<main${wide ? ' class="wide"' : ""}>
${body}
</main>
<footer><a href="/">Plan five dinners for your week</a> · <a href="/recipes/">All recipes</a></footer>
</body>
</html>
`;

function recipePage(r, all) {
  const ings = r.ing.map(([n, q, u]) => [qty(q, u), n]);
  const ld = jsonLd({
    "@context": "https://schema.org", "@type": "Recipe", name: r.name, description: r.tag, url: pageUrl(r), image: [r.img],
    totalTime: `PT${r.time}M`, recipeYield: "4 servings", recipeCategory: "Dinner", recipeCuisine: "Italian",
    ...(r.added ? { datePublished: r.added } : {}),
    recipeIngredient: ings.map((i) => i.join(" ")),
    recipeInstructions: r.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
  }) + "\n" + jsonLd({
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Recipes", item: `${SITE}/recipes/` },
      { "@type": "ListItem", position: 2, name: r.name, item: pageUrl(r) }],
  });
  const credit = [
    r.file ? `Photo: <a href="${esc(commons(r.file))}" rel="noopener">Wikimedia Commons (photographer and licence)</a>` : "",
    r.source ? `Recipe source: <a href="${esc(r.source)}" rel="noopener">original post</a>` : "",
  ].filter(Boolean).join(" · ");
  return shell({
    title: `${r.name} Recipe (${r.time} min) | Cosa Mangiamo?`, desc: `${r.tag} ${r.region}, ${r.time} minutes, serves 4.`,
    url: pageUrl(r), img: r.img, imgAlt: r.name, type: "article", ld,
    body: `<nav><a href="/recipes/">← All recipes</a></nav>
<h1>${esc(r.name)}</h1>
<p class="meta">${esc(r.region)} · ${r.time} min · serves 4</p>
<p class="lead">${esc(r.tag)}</p>
<img class="hero" src="${esc(r.img)}" alt="${esc(r.name)}" width="960" height="720">
<p class="credit">${credit}</p>
<h2>Ingredients</h2>
<ul class="box">
${ings.map(([q, n]) => `<li><b>${esc(q)}</b><span>${esc(n)}</span></li>`).join("\n")}
</ul>
<h2>Method</h2>
<ol>
${r.steps.map((s) => `<li>${esc(s)}</li>`).join("\n")}
</ol>
<p><strong>Serve with:</strong> ${esc(r.side)}</p>
<a class="btn" href="/?recipe=${r.id}">Add to my week</a>
<h2>More dinners like this</h2>
<ul class="grid">
${related(r, all).map(card).join("\n")}
</ul>`,
  });
}

function indexPage(all) {
  const groups = GROUPS.map(([k, label]) => [label, all.filter((r) => kind(r) === k)]).filter(([, l]) => l.length);
  return shell({
    title: "Italian Weeknight Dinner Recipes | Cosa Mangiamo?",
    desc: `${all.length} Italian-inspired dinner recipes with photos, ingredients and simple steps. Pick five and get a shopping list for your week.`,
    url: `${SITE}/recipes/`, img: `${SITE}/og-image.png`, imgAlt: "Cosa Mangiamo? Five Italian dinners for your week", type: "website", wide: true,
    ld: jsonLd({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: groups.flatMap(([, l]) => l).map((r, i) => ({ "@type": "ListItem", position: i + 1, url: pageUrl(r) })) }),
    body: `<h1>Italian weeknight dinners</h1>
<p class="lead">${all.length} recipes, each for four. Pick five in the <a href="/">weekly planner</a> to get one shopping list.</p>
${groups.map(([label, l]) => `<h2>${esc(label)}</h2>\n<ul class="grid">\n${l.map(card).join("\n")}\n</ul>`).join("\n")}`,
  });
}

const [recipes, mod] = await Promise.all([loadRecipes(), loadModeration()]);
const live = recipes.filter((r) => mod[r.id]?.decision !== "remove");
const out = path.join(ROOT, "recipes");
await rm(out, { recursive: true, force: true });
for (const r of live) {
  await mkdir(path.join(out, r.id), { recursive: true });
  await writeFile(path.join(out, r.id, "index.html"), recipePage(r, live));
}
await writeFile(path.join(out, "index.html"), indexPage(live));
const urls = [`${SITE}/`, `${SITE}/recipes/`, ...live.map(pageUrl)];
await writeFile(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`Built ${live.length} recipe pages (${recipes.length - live.length} removed recipes left out).`);
