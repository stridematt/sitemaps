#!/usr/bin/env python3
"""Audit one upgraded museum guide as it is served (docs/museum-guide-playbook.md, section 8).

Usage: python3 tools/museum/audit_page.py <slug>            (fetches www.rallytakesthetrain.com/museums/<slug>)
       python3 tools/museum/audit_page.py <slug> page.html  (a saved copy)

Prints what a finished page must have and anything that breaks the house rules. Exit code 1 if a check fails.
"""
import html as H, json, re, subprocess, sys

slug = sys.argv[1]
if len(sys.argv) > 2:
    h = open(sys.argv[2], encoding="utf-8").read()
else:
    h = subprocess.run(["curl", "-s", "-A", "Mozilla/5.0 Chrome/131", f"https://www.rallytakesthetrain.com/museums/{slug}?audit=1"],
                       capture_output=True, text=True).stdout
fail = []
def check(ok, label, detail=""):
    print(("ok   " if ok else "FAIL ") + label + (f"  {detail}" if detail else ""))
    if not ok: fail.append(label)

check("amx-page" in h, "upgraded design (amx-page)")
t = (re.search(r"<title>(.*?)</title>", h) or [None, ""])[1]
d = (re.search(r'<meta name="description" content="([^"]*)"', h) or [None, ""])[1]
check(0 < len(H.unescape(t)) <= 60, "title 60 characters or fewer", f"{len(H.unescape(t))}: {H.unescape(t)}")
check(0 < len(H.unescape(d)) <= 158, "description 158 characters or fewer", f"{len(H.unescape(d))}")
check(not re.search(r"\$\d", t + d), "no prices in the title or description")
check(len(re.findall(r"<h1\b", h)) == 1, "one H1")

ld_bad, geo = 0, None
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h):
    try: json.loads(b)
    except Exception: ld_bad += 1
    m = re.search(r'"latitude"\s*:\s*"?(-?[\d.]+)"?\s*,\s*"longitude"\s*:\s*"?(-?[\d.]+)', b)
    if m and not geo: geo = (float(m[1]), float(m[2]))
check(ld_bad == 0, "structured data parses")
check(not re.search(r"amazon\.", " ".join(re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h)), re.I), "no Amazon in structured data")
check(bool(geo), "coordinates in structured data", str(geo or ""))

for need, label in [('class="rtt-qn"', "quick nav"), ('data-qn="hotels"', "quick nav: Book a hotel nearby"), ('id="hotels"', "hotels section (Stay22)"),
                    ('class="rtt-nx2', "Next stops"), ('class="rtt-xl', "More family train guides"), ("data-rtt-lean", "lean step ran (museumLean)"),
                    ('class="rtt-mp2"', "glance and contact panel"), ("data-teaser=", "section teasers")]:
    check(need in h, label)
# the kids version (Rally's Train Explorer) is built for Museum Verified museums only (Oct 26 2026)
verified = bool(re.search(r"Museum Verified|Reviewed and approved by", h))
if verified:
    check('id="rtt-kids"' in h, "kids section (Museum Verified)")
else:
    print("info kids section: not needed (not Museum Verified)")
# Dec 9 2026: the house rules the model page set
body = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", "", h)
check("See dates and book" not in body, "ticket buttons say See live pricing")
check("projected price" in body, "trip cards give a projected price")
check(not re.search(r">\s*Our full guide to this train\s*<", body), "ride page links name the train")
check('class="rtt-mx__now"' in h, "history hook opener (MUSEUM_XMAS hook)")
print("info Viator widget:", "yes" if "data-vi-partner-id" in h else "no (no Viator city within 160 km)")
check("youtube-nocookie.com/embed/" not in re.sub(r"<script[\s\S]*?</script>", "", h) or 'class="rtt-yt"' in h, "no YouTube iframe at load (poster link)")

fa = re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', h)
bad = [a for a in fa if not all(x in a for x in ("asn=fhdn", "ref=rallytakesthetrain-usd", "_blank", "sponsored"))]
check(not bad, f"FareHarbor links carry the commission tags ({len(fa)})", bad[0][:160] if bad else "")
check("rtt-house-ad" not in re.sub(r"<(script|style)[\s\S]*?</\1>", "", h) or "rtt-mu-nohouse" in h, "no house ad")
check(not re.search(r"Signed Copy|Look inside|flip book", re.sub(r"<!--[\s\S]*?-->|<(script|style)[\s\S]*?</\1>", "", h)), "no Rally book promos")

post = h[h.find('class="rtt-post'):h.find("<footer")]
# the kids section keeps its own voice, exclamation marks included (Matt, Dec 8): leave it out of the voice checks
def cut_kids(x):
    m = re.search(r'<(section|div)\b[^>]*\bid="rtt-kids"', x)
    if not m: return x
    tag, depth = m.group(1), 0
    for t in re.finditer(rf"<(/?){tag}\b[^>]*>", x[m.start():]):
        depth += -1 if t.group(1) else 1
        if depth == 0: return x[:m.start()] + x[m.start() + t.end():]
    return x
post = cut_kids(post)
txt = re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)[\s\S]*?</\1>", "", post))))
for pat, name in [("—", "em dash"), ("–", "en dash"), (r"\s-\s", "spaced hyphen"), ("!", "exclamation mark"), (r"\bmagical\b", "the word magical")]:
    hits = [txt[max(0, m.start() - 50):m.end() + 30] for m in re.finditer(pat, txt, re.I)]
    check(not hits, f"voice: no {name}", f"{len(hits)}, e.g. {hits[0]!r}" if hits else "")
imgs = re.findall(r"<img\b[^>]*>", post)
check(all(" alt=" in i for i in imgs), f"images have alt ({len(imgs)})")
ids = set(re.findall(r'\bid="([^"]+)"', h))
broken = sorted(a for a in set(re.findall(r'href="#([A-Za-z][\w-]*)"', post)) if a not in ids)
check(not broken, "in-page links land", ", ".join(broken))
print(f"\n{len(fail)} failed" if fail else "\nall checks passed")
sys.exit(1 if fail else 0)
