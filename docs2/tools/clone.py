#!/usr/bin/env python3
"""Build the docs as plain HTML files that are a copy of the Webflow docs pages, for Cloudflare.

    python3 docs2/tools/clone.py [repo root] --shell shell.html --out _site [--only <slug> ...]

How it works
- The frame comes from Webflow: --shell is one published docs page (the Doc Pages template, as Webflow renders
  it on the staging site). Nav, footer, sidebar, scripts and styles are kept exactly as Webflow made them, so a
  design change in the Webflow Designer shows up here at the next build.
- The content comes from this repo: the same field values that sync.py sends to the Webflow CMS (sync.build)
  fill the spots the template binds to CMS fields (title, summary, chips, body, page info, JSON-LD...).
- Icons that only exist in the Webflow CMS (section and page "Icon" fields) are read from clone_snapshot.json.
- Pictures are served with the pages (/docs/_repo/docs2/images/...), not from GitHub or Webflow.
- Webflow file addresses (cdn.prod.website-files.com) are changed to img.bforartists.co, like the bfa-edge Worker.

Writes <out>/docs/<slug>.html for every docs page, plus <out>/docs/_repo/docs2/images/.
"""
import copy
import datetime as dt
import html
import json
import os
import re
import shutil
import sys

import lxml.html as LH
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import html_build  # noqa: E402
import sync  # noqa: E402

SITE_PREFIXES = ("650c5901cff33429a5e537f5", "681d2459933b947ad169c45e")
FILES_HOST = "img.bforartists.co"
DOMAIN = "www.bforartists.co"
SITE_TZ = ZoneInfo("America/Bogota")   # the Webflow site's time zone: dates show in it
RAW = re.compile(r"https://raw\.githubusercontent\.com/Bforartists/Manual/[0-9A-Za-z._-]+/")
CDN = re.compile(r"(https?:)?//cdn\.prod\.website-files\.com/(" + "|".join(SITE_PREFIXES) + r")(?=/|%2[Ff])")
EMPTY = "w-dyn-bind-empty"
PANEL_ICON = '//*[@data-panel-id="doc-section"]//*[contains(@class,"ui-panel-head")]/img[contains(@class,"ui-icon")]'


def one(root, xp):
    found = root.xpath(xp)
    if not found:
        raise SystemExit(f"clone.py: the Webflow template no longer has {xp}. Update clone.py to the new design.")
    return found[0]


def cls(el, name, on):
    c = [x for x in (el.get("class") or "").split() if x != name]
    if on:
        c.append(name)
    el.set("class", " ".join(c))


def set_text(el, value):
    """A text element bound to a CMS field: Webflow marks empty ones with w-dyn-bind-empty."""
    for c in list(el):
        el.remove(c)
    el.text = value or ""
    cls(el, EMPTY, not value)


def set_icon(el, src, placeholder, alt=None):
    el.set("src", src or placeholder)
    cls(el, EMPTY, not src)
    if alt is not None:
        el.set("alt", alt)


def long_date(d):
    return d.strftime("%B ") + str(d.day) + d.strftime(", %Y")


def short_date(d):
    return d.strftime("%b %d, %Y")          # JSON-LD: Webflow writes "Nov 06, 2026"


def esc_json_html(s):
    """Webflow writes text into its JSON-LD HTML-escaped (Let&#39;s)."""
    return html.escape(s or "", quote=True).replace("&#x27;", "&#39;")


def body_fragment(body):
    """The rich text body as elements, pictures served with the pages."""
    body = RAW.sub("/docs/_repo/", body)
    return LH.fragments_fromstring(body) if body.strip() else []


def fill(shell, page, snap, shell_slug):
    root = copy.deepcopy(shell)
    f, slug = page["fields"], page["slug"]
    name, section = f["name"], ("" if page["section"] == "home" else f.get("section-title", ""))
    summary = f.get("summary") or html_build.first_paragraph(f["body"]) or ""
    edited = dt.datetime.fromisoformat(f["last-edited"]).astimezone(SITE_TZ) if f.get("last-edited") else None
    sec_icon = snap["section_icons"].get(section, {})
    ph = snap["placeholders"]

    root.set("data-wf-domain", DOMAIN)
    root.set("data-wf-item-slug", slug)

    # breadcrumb, version chip
    crumb_sec, crumb_page = root.xpath('//nav[contains(@class,"ui-doc-crumb")]/img')[:2]
    set_icon(crumb_sec, sec_icon.get("src"), ph["crumb"], alt=name)
    set_icon(crumb_page, snap["page_icons"].get(slug), ph["crumb"], alt=name)
    set_text(one(root, '//*[contains(@class,"ui-doc-crumb-section")]'), section)
    set_text(one(root, '//*[contains(@class,"ui-doc-crumb-here")]'), name)
    set_text(one(root, '//*[contains(@class,"ui-doc-bar")]//span[contains(@class,"ui-doc-chip")]/*[contains(@class,"ui-doc-inline")]'), f.get("version"))
    # sidebar panel head
    set_icon(one(root, PANEL_ICON), sec_icon.get("src"), ph["panel"], alt=sec_icon.get("panel_alt", ph.get("panel_alt", "")))
    set_text(one(root, '//*[contains(@class,"ui-doc-side-title")]'), section)
    # article head
    set_text(one(root, '//*[contains(@class,"ui-doc-eyebrow")]'), section)
    set_icon(one(root, '//img[contains(@class,"ui-doc-tile-icon")]'), snap["page_icons"].get(slug), ph["tile"], alt=name)
    set_text(one(root, '//h1[contains(@class,"ui-doc-title")]'), name)
    set_text(one(root, '//*[contains(@class,"ui-doc-summary")]'), summary)
    mins, ver, status = root.xpath('//*[contains(@class,"ui-doc-meta")]//*[contains(@class,"ui-doc-inline")]')[:3]
    set_text(mins, str(f.get("reading-minutes", "")))
    set_text(ver, f.get("version"))
    set_text(status, f.get("status"))
    # body
    rich = one(root, '//*[contains(@class,"ui-doc-body")]')
    for c in list(rich):
        rich.remove(c)
    rich.text = None
    parts = body_fragment(f["body"])
    if parts and isinstance(parts[0], str):
        rich.text, parts = parts[0], parts[1:]
    for p in parts:
        rich.append(p)
    cls(rich, EMPTY, not f["body"].strip())
    # page info
    set_text(one(root, '//*[contains(@class,"ui-doc-source") and not(@data-doc-edited)]'), f.get("source-path"))
    set_text(one(root, '//*[@data-doc-edited]'), long_date(edited) if edited else "")

    # the links to this page are "current" (Webflow adds aria-current and w--current, not inside rich text)
    for a in root.xpath('//a[contains(@class,"w--current") or @aria-current]'):
        cls(a, "w--current", False)
        a.attrib.pop("aria-current", None)
    for a in root.xpath(f'//a[@href="/docs/{slug}"][not(ancestor::*[contains(@class,"w-richtext")])]'):
        cls(a, "w--current", True)
        items = list(a.attrib.items())          # Webflow writes aria-current just before class
        a.attrib.clear()
        for k, v in items:
            if k == "class":
                a.set("aria-current", "page")
            a.set(k, v)

    # JSON-LD (search engines)
    for s in root.xpath('//script[@type="application/ld+json"]'):
        t = s.text or ""
        t = re.sub(r"/docs/" + re.escape(shell_slug) + r'(?=["#])', f"/docs/{slug}", t)
        t = re.sub(r'("headline":\s*")[^"]*(")', lambda m: m.group(1) + esc_json_html(name) + m.group(2), t)
        t = re.sub(r'("description":\s*")[^"]*(")', lambda m: m.group(1) + esc_json_html(summary) + m.group(2), t)
        t = re.sub(r'("articleSection":\s*")[^"]*(")', lambda m: m.group(1) + esc_json_html(f.get("section-title", "")) + m.group(2), t)
        t = re.sub(r'("dateModified":\s*")[^"]*(")', lambda m: m.group(1) + (short_date(edited) if edited else "") + m.group(2), t)
        t = re.sub(r'("item":\s*"[^"]*/docs/' + re.escape(slug) + r'",\s*"name":\s*")[^"]*(")',
                   lambda m: m.group(1) + esc_json_html(name) + m.group(2), t)
        s.text = t
    return root


def finish(root):
    out = LH.tostring(root, encoding="unicode", doctype="<!DOCTYPE html>")
    # file addresses → img.bforartists.co, except inside JSON-LD (left as Webflow wrote it, like bfa-edge does)
    parts = re.split(r'(<script type="application/ld\+json">.*?</script>)', out, flags=re.S)
    out = "".join(p if p.startswith('<script type="application/ld+json">') else
                  CDN.sub(lambda m: f"https://{FILES_HOST}/{m.group(2)}", p) for p in parts)
    # Webflow's integrity hashes don't match the rewritten CSS (bfa-edge removes them the same way)
    out = re.sub(r'(<(?:link|script)\b[^>]*?https://' + re.escape(FILES_HOST) + r'[^>]*?)\s+integrity="[^"]*"', r"\1", out)
    return out


def main(argv):
    opts = {"--shell": None, "--out": "_site", "--snapshot": os.path.join(HERE, "clone_snapshot.json")}
    only, args, it = set(), [], iter(argv)
    for a in it:
        if a in opts:
            opts[a] = next(it)
        elif a == "--only":
            only.add(next(it))
        else:
            args.append(a)
    repo = args[0] if args else "."
    if not opts["--shell"]:
        raise SystemExit("clone.py: --shell <a Webflow docs page .html> is required")
    cfg = json.load(open(os.path.join(HERE, "webflow.json"), encoding="utf-8"))
    plan = sync.build(repo, cfg)
    snap = json.load(open(opts["--snapshot"], encoding="utf-8"))
    shell = LH.parse(opts["--shell"]).getroot()
    shell_slug = shell.get("data-wf-item-slug")
    out_docs = os.path.join(opts["--out"], "docs")
    os.makedirs(out_docs, exist_ok=True)
    n = 0
    for page in plan["pages"]:
        if only and page["slug"] not in only:
            continue
        with open(os.path.join(out_docs, page["slug"] + ".html"), "w", encoding="utf-8") as fh:
            fh.write(finish(fill(shell, page, snap, shell_slug)))
        n += 1
    imgs = os.path.join(repo, "docs2", "images")
    dest = os.path.join(out_docs, "_repo", "docs2", "images")
    if os.path.isdir(imgs) and not only:
        shutil.copytree(imgs, dest, dirs_exist_ok=True)
    print(f"🧬 Docs copy: {n} page(s) from commit {plan['sha'][:7]}, frame from /docs/{shell_slug} → {out_docs}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
