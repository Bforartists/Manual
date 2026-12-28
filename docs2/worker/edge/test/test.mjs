// Tests for ../worker.js without Cloudflare: run `node docs2/worker/edge/test/test.mjs`. Shims HTMLRewriter, cache, R2 and fetch.
import assert from "node:assert/strict";
const S = "650c5901cff33429a5e537f5", C = "681d2459933b947ad169c45e";
const CDN = "https://cdn.prod.website-files.com";

// --- minimal HTMLRewriter shim (enough for these handlers)
function matches(sel, tag, attrs) {
  const m = sel.match(/^([a-z0-9]*)(?:\.([\w-]+))?(?:\[([\w-]+)\])?$/i);
  if (!m) throw new Error("selector " + sel);
  const [, t, cls, attr] = m;
  if (t && t !== tag) return false;
  if (cls && !(attrs.class || "").split(/\s+/).includes(cls)) return false;
  if (attr && !(attr in attrs)) return false;
  return true;
}
globalThis.HTMLRewriter = class {
  constructor() { this.h = []; }
  on(sel, handler) { this.h.push([sel, handler]); return this; }
  transform(res) {
    const hs = this.h;
    const p = res.text().then((html) => html.replace(/<([a-z0-9]+)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*(\/?)>((?<=<(?:style|script)\b[^>]*>)[^<]*)?/gi, (all, tag, attrStr, sc, inner) => {
      const attrs = {}; const order = [];
      attrStr.replace(/([\w-]+)(?:="([^"]*)")?/g, (_, k, v) => { attrs[k] = v ?? ""; order.push(k); });
      let text = inner;
      const el = { getAttribute: (k) => (k in attrs ? attrs[k] : null), setAttribute: (k, v) => { if (!(k in attrs)) order.push(k); attrs[k] = v; }, removeAttribute: (k) => { delete attrs[k]; } };
      for (const [sel, h] of hs) if (matches(sel, tag, attrs)) {
        if (h.element) h.element(el);
        if (h.text && inner !== undefined) { let out = null; h.text({ text: inner, lastInTextNode: true, replace: (t) => { out = t; }, remove: () => { out = ""; } }); if (out !== null) text = out; }
      }
      const a = order.filter((k) => k in attrs).map((k) => `${k}="${attrs[k]}"`).join(" ");
      return `<${tag}${a ? " " + a : ""}${sc ? "/" : ""}>${text ?? ""}`;
    }));
    const body = new ReadableStream({ async start(c) { c.enqueue(new TextEncoder().encode(await p)); c.close(); } });
    return new Response(body, { status: res.status, headers: res.headers });
  }
};
// --- cache, R2, fetch mocks
const cacheStore = new Map();
globalThis.caches = { default: {
  match: async (r) => { const v = cacheStore.get(r.url); return v ? v.clone() : undefined; },
  put: async (r, res) => { cacheStore.set(r.url, new Response(await res.arrayBuffer(), res)); },
}};
const r2 = new Map();
const FILES = {
  get: async (k) => { const v = r2.get(k); return v ? { body: v.body, httpMetadata: v.meta, httpEtag: '"r2"' } : null; },
  put: async (k, body, o) => { r2.set(k, { body: new Uint8Array(body), meta: o.httpMetadata }); },
};
let originCalls = [];
const PAGE = `<html><head><link href="${CDN}/${S}/css/bforartists.webflow.shared.abc.css" rel="stylesheet" type="text/css" integrity="sha384-x" crossorigin="anonymous"><meta property="og:image" content="${CDN}/${C}/og.webp"><style>.h{background:url(${CDN}/${S}/bg.webp)}</style></head><body><img src="${CDN}/${S}/logo.svg" loading="lazy" srcset="${CDN}/${C}/a-p-500.webp 500w, ${CDN}/${C}/a.webp 1200w"><img src="https://example.com/x.png"><img src="${CDN}/999/other.png"><div style="background-image:url(&quot;${CDN}/${C}/hero.webp&quot;)"></div><script type="application/json" class="w-json">{"url":"https:\\/\\/cdn.prod.website-files.com\\/${C}\\/light.webp"}</script><script src="${CDN}/${S}%2F689e%2F6ac8%2Fbfa_prefs-1.0.0.js" type="text/javascript"></script><script src="${CDN}/${S}/js/webflow.schunk.1.js" type="text/javascript" integrity="sha384-y" crossorigin="anonymous"></script></body></html>`;
globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input.url;
  originCalls.push(url);
  if (url.startsWith("https://www.bforartists.co/")) return new Response(url.endsWith(".xml") ? "<xml/>" : PAGE, { headers: { "content-type": url.endsWith(".xml") ? "application/xml" : "text/html; charset=utf-8", link: `<${CDN}/${S}/css/site.css>; rel=preload; as=style; integrity="sha384-abc"; crossorigin, <https://fonts.example/x.css>; rel=preload; integrity="sha384-keep"` } });
  if (url.includes("/missing.png")) return new Response("nope", { status: 404 });
  if (url.endsWith(".css")) return new Response(`@font-face{src:url('${CDN}/${S}/font.woff2')}.a{background:url(${CDN}/${C}/b.webp)}`, { headers: { "content-type": "text/css", etag: '"e1"' } });
  if (url.startsWith(CDN)) return new Response(new Uint8Array([1, 2, 3, 4]), { headers: { "content-type": "image/webp" } });
  throw new Error("unexpected fetch " + url);
};

const mod = await import(process.argv[2] ? new URL(process.argv[2], "file://" + process.cwd() + "/").href : new URL("../worker.js", import.meta.url).href);
const env = { FILES, FILES_HOST: "img.bforartists.co", ORIGIN_HOST: "cdn.prod.website-files.com", SITE_PREFIXES: `${S},${C}`, REWRITE: "on" };
const waits = [];
const ctx = { waitUntil: (p) => waits.push(p), passThroughOnException() {} };
const run = async (url, init) => { const r = await mod.default.fetch(new Request(url, init), env, ctx); await Promise.all(waits.splice(0)); return r; };

// 1. page rewrite
let r = await run("https://www.bforartists.co/");
let html = await r.text();
assert.equal(r.headers.get("x-bfa-edge"), "page");
assert.ok(!html.includes(`cdn.prod.website-files.com/${S}`) && !html.includes(`cdn.prod.website-files.com/${C}`), "all our CDN links rewritten:\n" + html);
assert.ok(!html.includes(`cdn.prod.website-files.com\\/${C}`), "escaped JSON rewritten");
assert.ok(html.includes(`https:\\/\\/img.bforartists.co\\/${C}\\/light.webp`), "JSON keeps its escaping");
assert.ok(html.includes(`https://img.bforartists.co/${C}/a-p-500.webp 500w, https://img.bforartists.co/${C}/a.webp 1200w`), "srcset");
assert.ok(html.includes(`${CDN}/999/other.png`), "other sites untouched");
assert.ok(html.includes("https://example.com/x.png"));
assert.ok(!html.includes("integrity="), "integrity removed on rewritten css/js");
assert.ok(html.includes(`content="https://img.bforartists.co/${C}/og.webp"`));
assert.ok(html.includes(`src="https://img.bforartists.co/${S}%2F689e%2F6ac8%2Fbfa_prefs-1.0.0.js"`), "custom script with %2F");
assert.equal(r.headers.get("link"), `<https://img.bforartists.co/${S}/css/site.css>; rel=preload; as=style; crossorigin, <https://fonts.example/x.css>; rel=preload; integrity="sha384-keep"`, "Link header: rewritten entries lose integrity, others keep it");
assert.ok(html.includes(`url(https://img.bforartists.co/${S}/bg.webp)`), "inline style block");
assert.ok(html.includes(`url(&quot;https://img.bforartists.co/${C}/hero.webp&quot;)`), "style attribute");
console.log("✓ page rewrite");

// 2. switches
r = await run("https://www.bforartists.co/?edge=off"); assert.ok((await r.text()).includes(`${CDN}/${S}/logo.svg`)); 
r = await run("https://www.bforartists.co/sitemap.xml"); assert.equal(await r.text(), "<xml/>");
env.REWRITE = "off"; r = await run("https://www.bforartists.co/"); assert.ok((await r.text()).includes(`${CDN}/${S}/logo.svg`)); env.REWRITE = "on";
console.log("✓ ?edge=off, non-HTML and REWRITE=off leave pages alone");

// 3. files: origin once, then cache, then R2 after a purge
originCalls = [];
r = await run(`https://img.bforartists.co/${C}/a.webp`);
assert.equal(r.status, 200); assert.equal(r.headers.get("x-bfa-edge"), "origin"); assert.equal(r.headers.get("access-control-allow-origin"), "*");
assert.match(r.headers.get("cache-control"), /immutable/); assert.deepEqual([...new Uint8Array(await r.arrayBuffer())], [1, 2, 3, 4]);
r = await run(`https://img.bforartists.co/${C}/a.webp?v=2`); assert.equal(r.headers.get("x-bfa-edge"), "cache"); await r.arrayBuffer();
assert.equal(originCalls.length, 1, "second load served from cache, query string ignored");
assert.ok(r2.has(`${C}/a.webp`), "saved to R2");
cacheStore.clear(); // like Purge Everything after a publish
r = await run(`https://img.bforartists.co/${C}/a.webp`); assert.equal(r.headers.get("x-bfa-edge"), "r2"); assert.equal(r.headers.get("content-type"), "image/webp"); await r.arrayBuffer();
assert.equal(originCalls.length, 1, "after a purge Webflow is still not asked");
console.log("✓ files: Webflow once → cache → R2 after purge");

// 4. CSS gets its font/image links rewritten
r = await run(`https://img.bforartists.co/${S}/css/site.css`); const css = await r.text();
assert.ok(css.includes(`https://img.bforartists.co/${S}/font.woff2`) && css.includes(`https://img.bforartists.co/${C}/b.webp`), css);
assert.ok(new TextDecoder().decode(r2.get(`${S}/css/site.css`).body).includes("img.bforartists.co"));
console.log("✓ CSS rewritten and saved");

// 4b. registered custom script address with %2F
originCalls = [];
r = await run(`https://img.bforartists.co/${S}%2F689e%2F6ac8%2Fbfa_prefs-1.0.0.js`); assert.equal(r.status, 200); await r.arrayBuffer();
assert.equal(originCalls[0], `${CDN}/${S}%2F689e%2F6ac8%2Fbfa_prefs-1.0.0.js`, "fetched from Webflow with the same encoded path");
console.log("✓ custom scripts (%2F addresses) and Link header");

// 5. guards
r = await run(`https://img.bforartists.co/999/x.png`); assert.equal(r.status, 404);
assert.ok(!originCalls.some((u) => u.includes("/999/")), "foreign prefix never fetched");
r = await run(`https://img.bforartists.co/${C}/missing.png`); assert.equal(r.status, 404); assert.ok(!r2.has(`${C}/missing.png`), "404 not saved");
r = await run(`https://img.bforartists.co/${C}/a.webp`, { method: "POST", body: "x" }); assert.equal(r.status, 405);
r = await run(`https://img.bforartists.co/${C}/a.webp`, { method: "HEAD" }); assert.equal(r.status, 200); assert.equal(r.body, null);
r = await run("https://bfa-edge.trinumedia.workers.dev/"); assert.match(await r.text(), /Nothing to see/);
console.log("✓ guards: other sites 404, misses not saved, POST 405, HEAD ok, workers.dev answers");

// 6. icons: website icons that are in the library point to assets.bforartists.co/icons
const ID = "68b9bbb11bbae571f2de4ea6", ID2 = "aaaaaaaaaaaaaaaaaaaaaaaa"; // trash (in the map), and an icon not in the library
const { default: realMap } = await import(new URL("../icons.js", import.meta.url).href);
assert.equal(realMap[ID], "trash", "icons.js maps the trash icon");
env.ICON_MAP = { [ID]: "trash" };
const iconPage = `<html><body><img src="${CDN}/${S}/${ID}_trash.svg" loading="lazy"><img src="${CDN}/${S}/${ID2}_hair.svg"><img src="${CDN}/${C}/${ID}_trash.svg"><div style="background-image:url(&quot;${CDN}/${S}/${ID}_trash.svg&quot;)"></div><script type="application/json" class="w-json">{"url":"https:\\/\\/cdn.prod.website-files.com\\/${S}\\/${ID}_trash.svg"}</script></body></html>`;
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => ((typeof input === "string" ? input : input.url) === "https://www.bforartists.co/icons-test" ? new Response(iconPage, { headers: { "content-type": "text/html" } }) : realFetch(input, init));
html = await (await run("https://www.bforartists.co/icons-test")).text();
assert.ok(html.includes(`src="https://assets.bforartists.co/icons/trash.svg"`), "icon in the library → library copy:\n" + html);
assert.ok(html.includes(`src="https://img.bforartists.co/${S}/${ID2}_hair.svg"`), "icon not in the library stays on img.");
assert.ok(html.includes(`src="https://img.bforartists.co/${C}/${ID}_trash.svg"`), "only the site's Icons, not CMS files");
assert.ok(html.includes(`url(&quot;https://assets.bforartists.co/icons/trash.svg&quot;)`), "style attribute");
assert.ok(html.includes(`"url":"https:\\/\\/assets.bforartists.co\\/icons\\/trash.svg"`), "JSON keeps its escaping");
originCalls = [];
r = await run(`https://img.bforartists.co/${S}/${ID}_trash.svg`);
assert.equal(r.status, 302); assert.equal(r.headers.get("location"), "https://assets.bforartists.co/icons/trash.svg"); assert.equal(r.headers.get("x-bfa-edge"), "icon");
assert.equal(originCalls.length, 0, "old icon addresses redirect without asking Webflow");
r = await run(`https://img.bforartists.co/${S}/${ID2}_hair.svg`); assert.equal(r.status, 200); await r.arrayBuffer();
env.ICONS = "off";
html = await (await run("https://www.bforartists.co/icons-test")).text();
assert.ok(!html.includes("assets.bforartists.co") && html.includes(`img.bforartists.co/${S}/${ID}_trash.svg`), "ICONS=off");
r = await run(`https://img.bforartists.co/${S}/${ID}_trash.svg`); assert.equal(r.status, 200); await r.arrayBuffer();
delete env.ICONS; delete env.ICON_MAP; globalThis.fetch = realFetch;
console.log("✓ icons: library copy on pages, old addresses redirect, others untouched, ICONS=off");
console.log("ALL OK");
