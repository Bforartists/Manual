// Bforartists website · serve Webflow's files from Cloudflare instead of Webflow.
//
// Webflow counts every image, icon, font, CSS and JS file it sends to a visitor against the 50 GB monthly
// bandwidth plan. This Worker makes Webflow send each file only once:
//
// 1. Pages (www.bforartists.co): every link to cdn.prod.website-files.com/<our site>/... in the HTML is
//    changed to img.bforartists.co/<our site>/...  The page itself still comes from Webflow through the
//    normal Cloudflare page cache.
// 2. Files (img.bforartists.co): each file is looked up in this order
//       Cloudflare cache  →  our R2 bucket (bfa-web-files)  →  Webflow (first time only, then saved to R2)
//    Webflow file addresses never change (a new upload gets a new address), so a saved copy is kept forever.
//
// Safety:
// - Only files of our own Webflow site are served (SITE_PREFIXES). Anything else gets a 404.
// - REWRITE = "off" stops changing pages at once; pages then load files from Webflow again, as before.
// - If this Worker fails on a page, Cloudflare sends the page unchanged (passThroughOnException).
// - Add ?edge=off to any page address to see it without the rewrite (for testing).
//
// Icons: the website's UI icons are copies uploaded to Webflow (Assets → Icons). When one of them also exists
// in the Bforartists icon library (icons.js), pages link the library's copy at assets.bforartists.co/icons/
// instead, so the site always shows the icon as it is in the Bforartists repo. ICONS = "off" turns this off.

import ICON_MAP from "./icons.js";

const YEAR = 31536000;
const ICON_TTL = 3600; // the library re-publishes on every icon change; same browser cache as assets.bforartists.co

function config(env) {
  const origin = env.ORIGIN_HOST || "cdn.prod.website-files.com";
  const files = env.FILES_HOST || "img.bforartists.co";
  const prefixes = String(env.SITE_PREFIXES || "").split(",").map((s) => s.trim()).filter(Boolean);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // https://cdn.prod.website-files.com/<prefix>/  (also protocol-relative //cdn..., \/ escaped in JSON, and
  // <prefix>%2F… as Webflow writes the addresses of registered custom scripts)
  const find = new RegExp(`(https?:)?(\\\\?/\\\\?/)${esc(origin)}(\\\\?/)(${prefixes.map(esc).join("|")})(?=\\\\?/|%2[Ff])`, "g");
  const iconSite = String(env.ICONS_SITE || prefixes[0] || "");
  const icons = env.ICONS !== "off" && iconSite ? {
    url: String(env.ICONS_URL || "https://assets.bforartists.co/icons").replace(/\/$/, ""),
    site: iconSite,
    map: env.ICON_MAP || ICON_MAP,
    // <files host>/<site>/<24-hex asset id>_<file>.svg, after the rewrite above (also with \/ escaping)
    find: new RegExp(`https:(\\\\?/\\\\?/)${esc(files)}\\\\?/${esc(iconSite)}\\\\?/([0-9a-f]{24})_[^"'\\s)<>?#\\\\]+\\.svg`, "g"),
  } : null;
  return { origin, files, prefixes: new Set(prefixes), find, icons };
}

// Library address of a website icon, or null when the icon is not in the library.
function iconUrl(cfg, id) {
  const name = cfg.icons && Object.prototype.hasOwnProperty.call(cfg.icons.map, id) ? cfg.icons.map[id] : null;
  return name ? `${cfg.icons.url}/${encodeURIComponent(name)}.svg` : null;
}

function rewriteText(text, cfg) {
  if (!text || !cfg.prefixes.size) return text;
  cfg.find.lastIndex = 0;
  let out = text.replace(cfg.find, (m, proto, slashes, slash, prefix) => `https:${slashes}${cfg.files}${slash}${prefix}`);
  if (cfg.icons) {
    cfg.icons.find.lastIndex = 0;
    out = out.replace(cfg.icons.find, (m, slashes, id) => {
      const u = iconUrl(cfg, id);
      return u ? (slashes.length > 2 ? u.replace(/\//g, "\\/") : u) : m; // keep JSON's \/ escaping
    });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------- pages

class Attrs {
  constructor(cfg, names, dropIntegrity) { this.cfg = cfg; this.names = names; this.drop = dropIntegrity; }
  element(el) {
    let changed = false;
    for (const name of this.names) {
      const v = el.getAttribute(name);
      if (!v) continue;
      const n = rewriteText(v, this.cfg);
      if (n !== v) { el.setAttribute(name, n); changed = true; }
    }
    // Webflow adds integrity hashes to its CSS and JS. The CSS is rewritten on the way (fonts, background
    // images), so its hash no longer matches. The file still comes from our own Webflow site.
    if (changed && this.drop) el.removeAttribute("integrity");
  }
}

class InlineText {
  // <style> blocks and Webflow's JSON islands (lightbox items) can carry file addresses too.
  constructor(cfg) { this.cfg = cfg; this.buf = ""; }
  text(chunk) {
    this.buf += chunk.text;
    // html: true puts the text back raw, exactly as it came (html: false would escape < > & in scripts).
    if (chunk.lastInTextNode) { chunk.replace(rewriteText(this.buf, this.cfg), { html: true }); this.buf = ""; }
    else chunk.remove();
  }
}

async function page(request, env, cfg) {
  const url = new URL(request.url);
  const res = await fetch(request);
  const type = res.headers.get("content-type") || "";
  if (env.REWRITE === "off" || url.searchParams.get("edge") === "off" || !type.includes("text/html")) return res;

  const out = new HTMLRewriter()
    .on("img", new Attrs(cfg, ["src", "srcset", "data-src"]))
    .on("source", new Attrs(cfg, ["src", "srcset"]))
    .on("video", new Attrs(cfg, ["src", "poster", "data-poster-url"]))
    .on("link[href]", new Attrs(cfg, ["href"], true))
    .on("script[src]", new Attrs(cfg, ["src"], true))
    .on("meta[content]", new Attrs(cfg, ["content"]))
    .on("a[href]", new Attrs(cfg, ["href"]))
    .on("[style]", new Attrs(cfg, ["style"]))
    .on("[data-src]", new Attrs(cfg, ["data-src"]))
    .on("[data-video-urls]", new Attrs(cfg, ["data-video-urls"]))
    .on("style", new InlineText(cfg))
    .on("script.w-json", new InlineText(cfg))
    .transform(res);
  const headers = new Headers(out.headers);
  headers.set("x-bfa-edge", "page");
  // Preload hints (Link header, also used for Cloudflare Early Hints) point to the CSS: change them too.
  // Each rewritten entry loses its integrity hash, like the <link> tags: the CSS is rewritten on the way, so
  // the old hash would make the browser block the stylesheet (the whole site shows unstyled).
  const link = headers.get("link");
  if (link) {
    headers.set("link", link.split(/,(?=\s*<)/).map((entry) => {
      const out = rewriteText(entry, cfg);
      return out === entry ? entry : out.replace(/;\s*integrity=("[^"]*"|[^;,]*)/gi, "");
    }).join(","));
  }
  return new Response(out.body, { status: out.status, statusText: out.statusText, headers });
}

// ---------------------------------------------------------------------------------------------- files

function fileHeaders(type, source, etag) {
  const h = new Headers();
  h.set("content-type", type || "application/octet-stream");
  h.set("cache-control", `public, max-age=${YEAR}, immutable`);
  h.set("access-control-allow-origin", "*"); // fonts and crossorigin CSS/JS need it
  h.set("timing-allow-origin", "*");
  h.set("x-bfa-edge", source);
  if (etag) h.set("etag", etag);
  return h;
}

async function file(request, env, ctx, cfg) {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("GET only", { status: 405 });
  const prefix = url.pathname.slice(1).split(/\/|%2F/i)[0];
  if (!cfg.prefixes.has(prefix)) return new Response("Not found", { status: 404 });

  // A website icon that is in the library: send the browser to the library's copy. This covers addresses
  // that were saved before (CSS in R2, pages in browser caches). 302 so a change here is never stuck.
  const icon = prefix === (cfg.icons && cfg.icons.site) && url.pathname.match(/^\/[^/]+\/([0-9a-f]{24})_[^/]+\.svg$/);
  const target = icon && iconUrl(cfg, icon[1]);
  if (target) {
    return new Response(null, { status: 302, headers: {
      location: target, "cache-control": `public, max-age=${ICON_TTL}`, "access-control-allow-origin": "*", "x-bfa-edge": "icon",
    } });
  }

  const originUrl = `https://${cfg.origin}${url.pathname}`;
  // Videos ask for parts (Range): pass those straight through, nothing is saved.
  if (request.headers.has("range")) {
    return fetch(originUrl, { headers: { range: request.headers.get("range") } });
  }

  const key = url.pathname.slice(1); // R2 key = path as it appears in the address, query string ignored
  const cacheKey = new Request(`https://${cfg.files}${url.pathname}`, { method: "GET" });
  const cache = caches.default;
  const head = (r) => (request.method === "HEAD" ? new Response(null, r) : r);

  // 1. Cloudflare cache in this data centre
  const hit = await cache.match(cacheKey);
  if (hit) {
    const h = new Headers(hit.headers);
    h.set("x-bfa-edge", "cache"); // so a test can tell cache, R2 and Webflow apart
    return head(new Response(hit.body, { status: hit.status, headers: h }));
  }

  // 2. Our saved copy in R2
  if (env.FILES) {
    const obj = await env.FILES.get(key);
    if (obj) {
      const res = new Response(obj.body, { headers: fileHeaders(obj.httpMetadata && obj.httpMetadata.contentType, "r2", obj.httpEtag) });
      ctx.waitUntil(cache.put(cacheKey, res.clone()));
      return head(res);
    }
  }

  // 3. Webflow, once: then save to R2 and the cache
  const o = await fetch(originUrl);
  if (!o.ok) {
    const h = new Headers(o.headers);
    h.set("cache-control", "public, max-age=60");
    h.set("x-bfa-edge", "origin-" + o.status);
    return new Response(o.body, { status: o.status, headers: h });
  }
  const type = o.headers.get("content-type") || "";
  let body;
  if (type.includes("text/css")) body = new TextEncoder().encode(rewriteText(await o.text(), cfg));
  else body = await o.arrayBuffer();

  const res = new Response(body, { headers: fileHeaders(type, "origin", o.headers.get("etag")) });
  if (env.FILES) ctx.waitUntil(env.FILES.put(key, body, { httpMetadata: { contentType: type } }).catch((e) => console.log(`R2 save failed ${key}: ${e}`)));
  ctx.waitUntil(cache.put(cacheKey, res.clone()));
  return head(res);
}

// ---------------------------------------------------------------------------------------------- entry

export default {
  async fetch(request, env, ctx) {
    const cfg = config(env);
    const host = new URL(request.url).hostname;
    if (host === cfg.files) return file(request, env, ctx, cfg);
    if (host.endsWith(".workers.dev")) {
      return new Response("Bforartists edge: serves the website's Webflow files from Cloudflare. Nothing to see here.");
    }
    ctx.passThroughOnException();
    return page(request, env, cfg);
  },
};
