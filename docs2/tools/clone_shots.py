#!/usr/bin/env python3
"""Screenshots of Webflow's docs pages next to the Cloudflare copy, and how many pixels differ.

    python3 docs2/tools/clone_shots.py <webflow base url> <copy base url> <out folder> <slug> [slug ...]

For each page and each size (desktop 1440 px, phone 390 px) it saves webflow.png, copy.png and diff.png
(the differing pixels in red) and writes report.md with the share of differing pixels.
"""
import os
import sys

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

SIZES = {"desktop": dict(viewport={"width": 1440, "height": 900}),
         "phone": dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)}
MAX_H = 6000   # px from the top of each page, enough to see the frame and the start of the content
CALM = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}"


def shot(page, url, path):
    page.goto(url, wait_until="networkidle", timeout=90000)
    page.add_style_tag(content=CALM)
    page.wait_for_timeout(2500)
    h = min(page.evaluate("document.documentElement.scrollHeight"), MAX_H)
    page.screenshot(path=path, full_page=True, clip={"x": 0, "y": 0, "width": page.viewport_size["width"], "height": h})


def compare(a, b, out):
    A, B = Image.open(a).convert("RGB"), Image.open(b).convert("RGB")
    w, h = max(A.width, B.width), max(A.height, B.height)
    pa, pb = Image.new("RGB", (w, h), "black"), Image.new("RGB", (w, h), "black")
    pa.paste(A), pb.paste(B)
    d = ImageChops.difference(pa, pb).convert("L").point(lambda v: 255 if v > 24 else 0)
    n = sum(1 for v in d.getdata() if v)
    red = Image.new("RGB", (w, h), (255, 0, 0))
    Image.composite(red, pa.point(lambda v: v // 3), d).save(out)
    return n / (w * h) * 100, (A.size, B.size)


def main(wf, copy, out, slugs):
    os.makedirs(out, exist_ok=True)
    lines = ["| Page | Size | Differing pixels | Webflow size | Copy size |", "|---|---|---|---|---|"]
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, opts in SIZES.items():
            ctx = browser.new_context(**opts)
            page = ctx.new_page()
            for s in slugs:
                d = os.path.join(out, name, s)
                os.makedirs(d, exist_ok=True)
                try:
                    shot(page, f"{wf}/docs/{s}", f"{d}/webflow.png")
                    shot(page, f"{copy}/docs/{s}", f"{d}/copy.png")
                    pct, sizes = compare(f"{d}/webflow.png", f"{d}/copy.png", f"{d}/diff.png")
                    lines.append(f"| {s} | {name} | {pct:.3f} % | {sizes[0][0]}×{sizes[0][1]} | {sizes[1][0]}×{sizes[1][1]} |")
                except Exception as e:  # keep going, report it
                    lines.append(f"| {s} | {name} | ⚠️ {str(e)[:80]} | | |")
            ctx.close()
        browser.close()
    open(os.path.join(out, "report.md"), "w").write("\n".join(lines) + "\n")
    print("\n".join(lines))


if __name__ == "__main__":
    main(sys.argv[1].rstrip("/"), sys.argv[2].rstrip("/"), sys.argv[3], sys.argv[4:])
