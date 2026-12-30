"""Search titles: what the browser tab, Google and link previews show for a manual page.

The title on the page stays short ("Header"), because the breadcrumb says where it is. Outside the
page there is no breadcrumb, so the search title adds it:

    Header        ->  Header · Mesh Edit Mode · 3D Viewport · Bforartists Manual
    Color         ->  Color · Add Menu · Shader Editor · Bforartists Manual
    Installation  ->  Installation · Getting Started · Bforartists Manual

It is built from the page's parents in the sidebar. To write one by hand, add `seo_title:` to the front matter
(without the "Bforartists Manual" ending).
"""
import re

SITE = "Bforartists Manual"
MODES = {"Edit Mode", "Sculpt Mode", "Pose Mode", "Draw Mode", "Vertex Paint", "Weight Paint", "Texture Paint"}
QUIET = {"Header", "Editors"}        # say nothing useful as a parent ("Add Menu · Header")


def same(a, b):
    return re.sub(r"\W+", "", a).lower() == re.sub(r"\W+", "", b).lower()


def label(name, path=()):
    """A Properties tab is called "Output" on the site; on its own that needs its full name."""
    last = str(path[-1]) if path else ""
    return last[:-len(" Tab")] if last.endswith(" Properties Tab") else str(name).strip()


def seo_title(name, parents=(), override=None):
    """name and parents (outermost first, section included) as label() gives them."""
    if override:
        return f"{str(override).strip()} · {SITE}"
    up, parts = list(parents), []
    # an object type and its mode read as one: Mesh > Edit Mode = Mesh Edit Mode
    if name in MODES and len(up) > 2:
        name = f"{up.pop()} {name}"
    for p in up:
        if p in MODES and len(parts) > 1:
            parts[-1] = f"{parts[-1]} {p}"
        elif p not in QUIET:
            parts.append(p)
    out = [name]
    for p in reversed(parts):
        if p == "Properties Editor" and len(out) > 1 and out[-1].endswith(" Properties"):
            continue                                        # "Mesh Object · Object Data Properties" is clear
        if not any(same(p, o) for o in out):
            out.append(p)
    return " · ".join(out + [SITE])


def add_titles(docs):
    """Fill `seo-title` for every page of the sync plan. Returns the titles used twice."""
    by = {d["key"]: d for d in docs}
    names = {k: label(d["fields"]["name"], d.get("path") or ()) for k, d in by.items()}
    used = {}
    for d in docs:
        f, chain, pid = d["fields"], [], d["fields"].get("parent-page-id")
        while pid and pid in by and len(chain) < 8:
            chain.insert(0, names[pid])
            pid = by[pid]["fields"].get("parent-page-id")
        if f["level"] or chain or d.get("in_section"):
            chain.insert(0, f["section-title"])
        d["seo"] = seo_title(names[d["key"]], chain, d.get("seo_override"))
        used.setdefault(d["seo"], []).append(d["key"])
    return {t: k for t, k in used.items() if len(k) > 1}
