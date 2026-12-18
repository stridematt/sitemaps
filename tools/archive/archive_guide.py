#!/usr/bin/env python3
"""Write every card on a city guide into guide_card_archive (rally-events D1), as one SQL file.

    python3 tools/archive/archive_guide.py PAGE.html --path /illinois-events/chicago/best-christmas-activities \
        --city Chicago --state IL --season 2026 --today 2026-12-18 \
        --status ev-chicago-some-card=cancelled:"Cancelled by the organizer" --out tools/archive/out/chicago-2026.sql

PAGE.html is the guide as Squarespace stores it (the admin origin, rally-takes-the-train-site.squarespace.com, serves it
without the Worker). Every card goes in: past ones with status past, the rest live, and --status sets cancelled or
removed for cards taken off the page. Run the result with wrangler (see tools/archive/README.md). Re-running updates
the same rows (key: guide, card, season)."""
import argparse, datetime, html as H, json, re, sys

ap = argparse.ArgumentParser()
ap.add_argument("page"); ap.add_argument("--path", required=True); ap.add_argument("--city", required=True)
ap.add_argument("--state", required=True); ap.add_argument("--season", type=int, required=True)
ap.add_argument("--today", required=True); ap.add_argument("--status", action="append", default=[])
ap.add_argument("--source", default="stored post"); ap.add_argument("--out", required=True)
ap.add_argument("--only", action="append", default=[], help="card ids to write (default: every card)")
ap.add_argument("--append", action="store_true", help="add rows to an existing file (no table definition)")
a = ap.parse_args()

page = open(a.page, encoding="utf8").read()
over = {}
for s in a.status:
    cid, _, rest = s.partition("=")
    st, _, note = rest.partition(":")
    if st not in ("cancelled", "removed", "past", "live"): sys.exit("bad status " + s)
    over[cid] = (st, note.strip('"'))

def text(x):
    return re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", " ", x or ""))).strip()

def cards(h):
    for m in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"', h):
        s, d = m.start(), 0
        for x in re.finditer(r"<section\b|</section>", h[s:]):
            d += 1 if x.group(0)[1] == "s" else -1
            if d == 0:
                yield m.group(1), h[s:s + x.end()]; break

# structured data: every Event node, by the card id in its @id (#event-<card id without ev->), per-date copies included
nodes = {}
def walk(o):
    if isinstance(o, list):
        for x in o: walk(x)
    elif isinstance(o, dict):
        t = o.get("@type"); t = t if isinstance(t, list) else [t]
        if any(isinstance(x, str) and "Event" in x for x in t):
            m = re.search(r"#event-(.+?)(?:-\d{8,12})?$", str(o.get("@id", "")))
            if m: nodes.setdefault("ev-" + m.group(1), []).append(o)
        for v in o.values(): walk(v)
for s in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', page):
    try: walk(json.loads(s))
    except Exception: pass

def field(c, label):
    m = re.search(r'<span class="rtt-xc__sr">' + label + r': </span><span class="rtt-xc__v">([\s\S]*?)</span></li>', c)
    return text(re.sub(r'<span class="rtt-map__sr">[^<]*</span>', "", m.group(1))) if m else None

def dd(c, label):
    m = re.search(r"<dt>" + label + r"</dt><dd>([\s\S]*?)</dd>", c)
    return m.group(1) if m else None

q = lambda v: "NULL" if v is None else str(int(v)) if isinstance(v, bool) else "'" + str(v).replace("'", "''") + "'"
cols = ["guide_path", "card_id", "season", "city", "state", "town", "event_slug", "name", "status", "status_note",
        "first_date", "last_date", "dates_json", "is_free", "types", "flags", "tag", "when_text", "where_text", "cost_text",
        "ages_text", "signup_text", "host_name", "host_url", "address", "map_url", "description", "parent_tip",
        "checked_on", "schema_json", "card_html", "captured_at", "source"]
now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
rows, seen = [], set()
for cid, c in cards(page):
    if cid in seen or (a.only and cid not in a.only): continue
    seen.add(cid)
    attr = lambda k: (re.search(k + r'="([^"]*)"', c) or [None, None])[1]
    calraw = attr("data-cal")
    cal = json.loads(H.unescape(calraw)) if calraw else {}
    ds = [r for r in cal.get("d", []) if r and re.match(r"\d{4}-\d\d-\d\d", r[0] or "")]
    first = min((r[0] for r in ds), default=None)
    last = max(((r[3] if len(r) > 3 and r[3] else r[0]) for r in ds), default=None)
    status, note = over.get(cid, ("past" if last and last < a.today else "live", None))
    body = re.search(r'<div class="rtt-xd__b">([\s\S]*?)<dl>', c)
    paras = [text(p) for p in re.findall(r"<p(?: class=\"(?!rtt-ev__tip)[^\"]*\")?>([\s\S]*?)</p>", body.group(1))] if body else []
    tip = re.search(r'<p class="rtt-ev__tip"><b>Parent tip:</b>([\s\S]*?)</p>', c)
    host = dd(c, "Host"); hu = re.search(r'href="([^"]+)"', host or "")
    chk = re.search(r'checked <time datetime="(\d{4}-\d\d-\d\d)"', c)
    h3 = re.search(r"<h3[^>]*>([\s\S]*?)</h3>", c)
    flags = attr("data-xf-fl") or ""
    rows.append({
        "guide_path": a.path, "card_id": cid, "season": a.season, "city": a.city, "state": a.state,
        "town": attr("data-xf-town"), "event_slug": attr("data-rtt-evp"), "name": text(h3.group(1)) if h3 else cid,
        "status": status, "status_note": note or None, "first_date": first, "last_date": last,
        "dates_json": json.dumps(cal, ensure_ascii=False) if cal else None,
        "is_free": "free" in flags.split(), "types": attr("data-xf-ty"), "flags": flags,
        "tag": text((re.search(r'rtt-pe-tag--lic">([^<]*)<', c) or [None, ""])[1]) or None,
        "when_text": field(c, "When"), "where_text": field(c, "Where"), "cost_text": field(c, "Cost"),
        "ages_text": field(c, "Ages"), "signup_text": text(dd(c, "Sign-up")) or None,
        "host_name": text(re.sub(r'<span class="rtt-sr">[^<]*</span>', "", host or "")) or None,
        "host_url": hu.group(1) if hu else cal.get("u") or None, "address": cal.get("l"), "map_url": cal.get("m"),
        "description": "\n\n".join(p for p in paras if p) or None, "parent_tip": text(tip.group(1)) if tip else None,
        "checked_on": chk.group(1) if chk else None,
        "schema_json": json.dumps(nodes[cid], ensure_ascii=False) if cid in nodes else None,
        "card_html": c, "captured_at": now, "source": a.source,
    })

upd = ", ".join(f"{k}=excluded.{k}" for k in cols if k not in ("guide_path", "card_id", "season"))
with open(a.out, "a" if a.append else "w", encoding="utf8") as f:
    if not a.append: f.write(open(__file__.rsplit("/", 1)[0] + "/schema.sql", encoding="utf8").read() + "\n")
    for r in rows:
        f.write(f"INSERT INTO guide_card_archive ({', '.join(cols)}) VALUES ({', '.join(q(r[k]) for k in cols)})\n"
                f"  ON CONFLICT(guide_path, card_id, season) DO UPDATE SET {upd};\n")
from collections import Counter
print(len(rows), "cards", dict(Counter(r["status"] for r in rows)), "with schema", sum(1 for r in rows if r["schema_json"]),
      "longest statement", max(len(r["card_html"]) + len(r["schema_json"] or "") + len(r["description"] or "") for r in rows))
