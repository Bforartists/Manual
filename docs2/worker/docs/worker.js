// Bforartists docs on Cloudflare (bfa-docs): the pages and pictures are static files (see docs2/tools/clone.py).
// This code only runs when no file matches the address.
//
// - On www.bforartists.co (route /docs/*, after the switch): Webflow answers, as before. That keeps Webflow's
//   redirects for old docs addresses and any /docs/ page that isn't in the repo.
// - On the review address (bfa-docs.<account>.workers.dev): other pages of the site open on the live site.

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname.endsWith(".workers.dev")) {
      if (["/", "/docs", "/docs/"].includes(url.pathname)) return Response.redirect(`${url.origin}/docs/home`, 302);
      if (!url.pathname.startsWith("/docs/")) return Response.redirect(`https://www.bforartists.co${url.pathname}${url.search}`, 302);
      return new Response("Not in the docs copy", { status: 404 });
    }
    return fetch(request); // Webflow (the origin)
  },
};
