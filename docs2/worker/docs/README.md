# 📚 The docs on Cloudflare (bfa-docs)

Step 🅱️ of `plan_webflow_bandwidth_offload`: the manual served from Cloudflare, built straight from this repo,
as an **exact copy of the Webflow docs pages**. No Webflow CMS needed for the content.

## 🧬 How the copy is made (`docs2/tools/clone.py`)
```
Webflow docs template, as published on staging  ──frame──▶  nav, sidebar, layout, footer, scripts, styles
Repo (docs2/content, same fields sync.py sends)  ──fills──▶  title, summary, chips, body, page info, JSON-LD
docs2/tools/clone_snapshot.json                   ──icons──▶  the few section/page icons kept only in the CMS
                                       ▼
                 336 pages + pictures as files  →  Cloudflare (bfa-docs)
```
- 🖌️ **Design stays in the Webflow Designer:** each build copies the current template from the staging site,
  so a design change there shows here at the next build.
- 💾 **The repo keeps the design too:** the frame is saved as `docs2/webflow/docs-frame.html` whenever it changes.
  If Webflow can't be reached, the build uses that saved frame, so the repo alone can always rebuild the docs.
- 🔓 **Content doesn't need the CMS:** it comes from the repo, like the PR previews.
- 🖼️ **Pictures** are served with the pages (`/docs/_repo/docs2/images/...`).
- 🌐 Webflow file addresses become `img.bforartists.co`, the same as bfa-edge does on the rest of the site.

## ✅ Checks
| Tool | What it checks |
|---|---|
| `clone_check.py <webflow pages> <copy>` | The HTML of each page compared with Webflow's, ignoring things that can't be seen (file addresses, attribute order) |
| `clone_shots.py <webflow url> <copy url> <out> <slugs>` | Screenshots on desktop and phone, side by side, and the share of pixels that differ |
| `clone_serve.py <copy folder>` | Serves the copy locally with clean addresses (`/docs/<slug>`), like Cloudflare, for the screenshots |

On Dec 15, 2026:
- 🧾 **HTML: 333 of 336 pages identical.** 230 were exactly the same; 103 differ only in the name of a picture file,
  because Webflow reuses identical uploads. The other 3 are pages whose content changed between the repo and
  Webflow's last sync.
- 👁️ **Screenshots** of 11 pages on desktop and phone: same page heights, and under 0.6 % of pixels differ
  (the random grain texture, plus content that changed between the two builds).

## 🗺️ Steps
1. ✅ **Review copy** on `bfa-docs.trinumedia.workers.dev`, hidden from search engines (`HOLD` in the workflow).
2. 🔀 **Switch:** publish the site live first, so the template matches. Then add a route `www.bforartists.co/docs/*`
   to bfa-docs and set `HOLD` to off. Addresses stay the same. Undo = remove the route.
3. 🧹 **Later:** stop syncing docs to the Webflow CMS (the template page stays, as the design source).

## Limits
- The Workers free plan allows 20,000 files per Worker. The docs are about 10,900 (mostly screenshots).
- Static files are free to serve and don't count toward the daily request limit.
