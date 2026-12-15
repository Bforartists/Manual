# 📚 The docs on Cloudflare (bfa-docs)

Step 🅱️ of `plan_webflow_bandwidth_offload`: the manual served from Cloudflare, built straight from this repo.
No Webflow publish, no CMS sync, no Webflow bandwidth.

| | |
|---|---|
| 🧱 **Built by** | `docs2/tools/render.py` (the same builder as the pull request previews), all pages |
| ☁️ **Served by** | A Cloudflare Worker with static files only (`bfa-docs`), no code |
| 🔗 **Address now** | `https://bfa-docs.trinumedia.workers.dev`, a **review copy**, hidden from search engines |
| 🔄 **Updates** | After every merge that changes `docs2/` (workflow *Docs 2.0 deploy docs site*), or by hand |
| 🌐 **Live site** | Unchanged: the docs on www.bforartists.co still come from Webflow |

## 🗺️ Steps to make it the real docs
1. ✅ **Review copy** on workers.dev (this folder).
2. 🎨 **Site mode** for `render.py`: the website's header and footer instead of the preview bar, plus search, and the same addresses as now (`/docs/...`).
3. 🔀 **Switch:** a route `www.bforartists.co/docs/*` to this Worker, so the addresses stay the same and nothing is lost for search engines.
   Undo = remove the route.
4. 🧹 **Later:** stop syncing docs to the Webflow CMS.

## Limits
- The Workers free plan allows 20,000 files per Worker. The docs are about 11,000 (mostly screenshots).
- Static files cost nothing to serve and don't count toward the daily request limit.
