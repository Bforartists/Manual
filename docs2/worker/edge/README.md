# ☁️ Serve the website's files from Cloudflare (bfa-edge)

Webflow counts every image, icon, font, CSS and JS file it sends to a visitor against the site's **50 GB a month**
bandwidth plan. From Nov 21 to Dec 14, 2026, files alone used **40.8 GB** (pages are already cached by Cloudflare).
Every new visitor added more, one to one.

This Worker makes Webflow send **each file only once, ever**. After that, Cloudflare and our own R2 bucket serve it,
and Cloudflare does not charge for bandwidth.

```
Before:  visitor ─────────────────────────────────────────────▶ cdn.prod.website-files.com   (Webflow counts every load)
After:   visitor ─▶ img.bforartists.co ─▶ Cloudflare cache ─▶ R2 bucket ─▶ Webflow (first load of a file only)
```

## 🧭 What it does

| | |
|---|---|
| 🖼️ **On pages** (`www.bforartists.co`) | Changes the file links in the page from `cdn.prod.website-files.com/<our site>/…` to `img.bforartists.co/<our site>/…`. The page itself still comes from Webflow through the page cache. |
| 📦 **On files** (`img.bforartists.co`) | Looks for the file in Cloudflare's cache, then in the R2 bucket `bfa-web-files`, then asks Webflow once and saves it to R2. |
| 🔒 **Only our site** | Serves only files of the Bforartists Webflow site (`SITE_PREFIXES`). Anything else: 404. |
| 🎨 **CSS** | Webflow's CSS is saved with its font and background links already pointing to `img.bforartists.co`. |
| 🧑‍🎨 **Webflow stays the same** | Designer, CMS and publishing don't change. New uploads are picked up automatically on their first view. |
| ✳️ **Icons** | Website icons that are also in the Bforartists icon library show the library's copy from `assets.bforartists.co/icons/`, so they always match the repo. See **Icons** below. |
| 🌱 **Bonus** | R2 ends up holding a copy of every file the site uses, which helps if the site leaves Webflow later. |

## 🛟 Switches and undo

| Want | Do |
|---|---|
| 🧪 See a page without the change | Add `?edge=off` to its address |
| ⏸️ Stop changing pages, keep the Worker | Cloudflare → Workers & Pages → **bfa-edge** → Settings → Variables → `REWRITE` = `off` |
| ↩️ Turn it all off | Remove the `www.bforartists.co/*` route from the Worker. Pages load files from Webflow again, as before. |
| 🖼️ Show Webflow's uploaded icons again | Same Variables page → `ICONS` = `off` |

If the Worker fails on a page, Cloudflare sends the page unchanged.

## ✳️ Icons

The website's UI icons are copies uploaded to Webflow (**Assets → Icons**, 1,924 files in Sep 2025). The real icons live in
the Bforartists repo (`release/datafiles/icons_svg`), and every icon PR publishes them to
[assets.bforartists.co/icons](https://assets.bforartists.co/icons/). The Webflow copies never updated on their own.

| | |
|---|---|
| 🔁 **On pages** | A link to an Icons-folder file, e.g. `…/68b9bbb11bbae571f2de4ea6_trash.svg`, becomes `https://assets.bforartists.co/icons/trash.svg`. |
| ↪️ **Old addresses** | `img.bforartists.co/<site>/<id>_<name>.svg` answers with a redirect (302) to the library copy, so saved CSS and old pages update too. |
| 🗺️ **Which icons** | `icons.js` lists the Webflow asset ids whose file name matches a library icon (1,906 of 1,924). The rest (`hair.svg`, `menu.svg`, a few PNGs…) keep Webflow's copy. |
| ⏱️ **How fast** | A new icon shows on the site about an hour after its PR is merged (browser cache of the library). |
| ➕ **New uploads** | An icon uploaded to Webflow after Dec 27, 2026 is not in `icons.js` and shows as uploaded. Rebuild `icons.js` from the Webflow Icons folder to include it. Linking `assets.bforartists.co/icons/<name>.svg` directly in the Designer works too. |


## 👣 Switch it on (once, in order)

1. **R2 bucket:** Cloudflare → R2 → **Create bucket** → name `bfa-web-files` (location automatic). Private, no public access.
2. **Deploy:** merge this PR. The workflow *Docs 2.0 deploy edge* deploys the Worker **asleep**: it has no route yet,
   so nothing on the site changes.
3. **File address:** Workers & Pages → **bfa-edge** → Settings → Domains & Routes → **Add → Custom domain** →
   `img.bforartists.co`. Cloudflare creates the DNS record.
   - ✅ Test: open a file twice, e.g. `https://img.bforartists.co/650c5901cff33429a5e537f5/<a file name>`.
     The response header `x-bfa-edge` says `origin` the first time and nothing new afterwards (served from cache).
4. **Pages:** Domains & Routes → **Add → Route** → `www.bforartists.co/*`, zone `bforartists.co`.
   - ✅ Test: a page's source shows `img.bforartists.co` instead of `cdn.prod.website-files.com`, and the
     page header `x-bfa-edge: page` is present. Check Home, Art, a docs page and a release page on a phone too.
5. **Longer page cache:** Caching → Cache Rules → the page rule → Edge TTL **7 days**. This is safe because
   *bfa-purge-on-publish* clears the cache after every live publish. A purge does not make Webflow resend
   files: they come back from R2.
6. **After 3–7 days:** Webflow → Site settings → Usage should drop well under 1.6 GB a day. Then remove the
   bandwidth add-on in Webflow billing.

## 💵 Limits and cost

- 🆓 The Workers Free plan allows **100,000 requests a day** and 10 ms of CPU per request.
  - In late 2026 the site loaded about **36,000 files a day**, and pages come on top of that.
  - Files get a one-year browser cache, so returning visitors ask for them less often.
- ⚠️ If the free daily limit runs out, `img.bforartists.co` answers with an error until the next day, so images break.
  - **Workers Paid ($5/month, 10 million requests, 30 s CPU) removes that risk.** It is recommended before traffic grows.
- 🗄️ R2 costs nothing at this size (free tier: 10 GB stored, 1 million writes and 10 million reads a month), and R2 has no bandwidth fees.

## 🧪 Tests

`node docs2/worker/edge/test/test.mjs` runs the Worker against mocks of Webflow, the cache and R2, with no
Cloudflare account. It checks:
- Page links are rewritten.
- The switches work.
- Webflow is asked once per file, then the cache answers, then R2 answers after a purge.
- CSS is rewritten.
- Other sites' files are refused.

The deploy workflow runs it before every deploy.
