#!/usr/bin/env python3
"""Write every card on a city guide into guide_card_archive and guide_card_dates (rally-events D1), as one SQL file.

    python3 tools/archive/archive_guide.py PAGE.html --path /illinois-events/chicago/best-christmas-activities \
        --city Chicago --state IL --season 2026 --today 2026-12-18 \
        --status ev-chicago-some-card=cancelled:"Cancelled by the organizer" --out tools/archive/out/chicago-il-2026.sql

PAGE.html is the guide as Squarespace stores it (the admin origin, rally-takes-the-train-site.squarespace.com, serves it
without the Worker). Every card goes in: past ones with status past, the rest live; --status sets cancelled or removed
for cards taken off the page; --only writes just some cards; --append adds to a file without the table definitions.
Run the result with wrangler (tools/archive/README.md). Re-running updates the same rows and replaces their dates."""
import argparse, datetime, html as H, json, re, sys
from collections import Counter

ap = argparse.ArgumentParser()
ap.add_argument("page"); ap.add_argument("--path", required=True); ap.add_argument("--city", required=True)
ap.add_argument("--state", required=True); ap.add_argument("--country", default="US")
ap.add_argument("--season", type=int, required=True); ap.add_argument("--today", required=True)
ap.add_argument("--status", action="append", default=[]); ap.add_argument("--source", default="stored post")
ap.add_argument("--only", action="append", default=[], help="card ids to write (default: every card)")
ap.add_argument("--append", action="store_true", help="add rows to an existing file (no table definitions)")
ap.add_argument("--out", required=True)
a = ap.parse_args()

page = open(a.page, encoding="utf8").read()
over = {}
for s in a.status:
    cid, _, rest = s.partition("=")
    st, _, note = rest.partition(":")
    if st not in ("cancelled", "removed", "past", "live"): sys.exit("bad status " + s)
    over[cid] = (st, note.strip('"'))

def text(x):
    return re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", " ", x or ""))).strip() or None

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

first = lambda v: v[0] if isinstance(v, list) and v else v
num = lambda v: float(v) if isinstance(v, (int, float)) and not isinstance(v, bool) or (isinstance(v, str) and re.fullmatch(r"\d+(\.\d+)?", v)) else None
tail = lambda u: str(u).rsplit("/", 1)[-1] if u else None
WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
wd = lambda d: WD[datetime.date.fromisoformat(d).weekday()]
KINDS = {"santa": {"santa"}, "lights": {"lights", "fireworks"}, "trains": {"trains"}, "show": {"show", "movie", "concert"},
         "market": {"market", "festival"}, "parade": {"parade"}, "tree": {"tree"}, "crafts": {"crafts", "craft"},
         "food": {"food", "breakfast", "dinner"}, "story": {"story"}, "skating": {"skating", "skate"},
         "music": {"music", "concert"}, "outing": {"outing", "party", "toys"}}   # card types (data-xf-ty) behind each column

def ages(t):
    """age_min, age_max from the Ages line: 'Ages 3 to 13', 'Up to 8', 'Under 14 with a parent', '5 and up', 'All ages'."""
    if not t: return None, None
    s = str(t).lower()
    m = re.search(r"(\d+)\s*(?:to|-|through)\s*(\d+)", s)
    if m: return int(m.group(1)), int(m.group(2))
    m = re.search(r"(?:up to|under|younger than)\s*(\d+)", s)
    if m: return 0, int(m.group(1)) - (1 if ("under" in s or "younger" in s) else 0)
    m = re.search(r"(\d+)\s*(?:and up|\+|and older|or older)", s)
    if m: return int(m.group(1)), None
    if "all ages" in s or "families" in s: return 0, None
    return None, None

def q(v):
    if v is None: return "NULL"
    if isinstance(v, bool): return str(int(v))
    if isinstance(v, (int, float)): return repr(v)
    return "'" + str(v).replace("'", "''") + "'"

now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
rows, dates, seen = [], [], set()
for cid, c in cards(page):
    if cid in seen or (a.only and cid not in a.only): continue
    seen.add(cid)
    attr = lambda k: (re.search(k + r'="([^"]*)"', c) or [None, None])[1]
    calraw = attr("data-cal")
    cal = json.loads(H.unescape(calraw)) if calraw else {}
    ds = [list(r) + [""] * (4 - len(r)) for r in cal.get("d", []) if r and re.match(r"\d{4}-\d\d-\d\d", r[0] or "")]
    ds.sort(key=lambda r: (r[0], r[1] or ""))
    firstd = ds[0][0] if ds else None
    lastd = max(((r[3] or r[0]) for r in ds), default=None)
    status, note = over.get(cid, ("past" if lastd and lastd < a.today else "live", None))
    ns = nodes.get(cid, [])
    n = next((x for x in ns if not re.search(r"-\d{8,12}$", str(x.get("@id", "")))), ns[0] if ns else {})
    loc = first(n.get("location")) or {}
    adr = loc.get("address") if isinstance(loc.get("address"), dict) else {}
    geo = loc.get("geo") or {}; off = first(n.get("offers")) or {}; org = first(n.get("organizer")) or {}
    perf = first(n.get("performer")) or {}; aud = n.get("audience") or {}
    body = re.search(r'<div class="rtt-xd__b">([\s\S]*?)<dl>', c)
    paras = [text(p) for p in re.findall(r'<p(?: class="(?!rtt-ev__tip)[^"]*")?>([\s\S]*?)</p>', body.group(1))] if body else []
    tip = re.search(r'<p class="rtt-ev__tip"><b>Parent tip:</b>([\s\S]*?)</p>', c)
    host = dd(c, "Host"); hu = re.search(r'href="([^"]+)"', host or "")
    chk = re.search(r'checked <time datetime="(\d{4}-\d\d-\d\d)"', c)
    h3 = re.search(r"<h3[^>]*>([\s\S]*?)</h3>", c)
    flags = (attr("data-xf-fl") or "").split(); types = (attr("data-xf-ty") or "").split()
    signup = text(dd(c, "Sign-up")); ages_text = field(c, "Ages")
    amin, amax = ages(ages_text or n.get("typicalAgeRange"))
    wds = {wd(r[0]) for r in ds if not r[3]}
    if any(r[3] for r in ds): wds |= set(WD)   # a run is open every day of its span
    wds = sorted(wds, key=WD.index)
    img = first(n.get("image")); img = img.get("url") if isinstance(img, dict) else img
    es = tail(n.get("eventStatus"))
    slug = attr("data-rtt-evp")
    rows.append({
        "guide_path": a.path, "card_id": cid, "season": a.season, "country": a.country, "state": a.state, "city": a.city,
        "town": attr("data-xf-town"), "event_slug": slug,
        "event_page_url": n.get("url") or (f"https://www.rallytakesthetrain.com/christmas-events/{slug}" if slug else None),
        "name": text(h3.group(1)) if h3 else cid, "short_name": n.get("alternateName"),
        "status": status, "status_note": note or None, "event_status": es.replace("Event", "") if es else None,
        "first_date": firstd, "last_date": lastd, "date_count": len(ds), "is_run": any(r[3] for r in ds),
        "start_time": (ds[0][1] or None) if ds else None, "end_time": (ds[0][2] or None) if ds else None,
        "weekdays": " ".join(wds) or None, "when_text": field(c, "When"),
        "tag": text((re.search(r'rtt-pe-tag--lic">([^<]*)<', c) or [None, ""])[1]), "types": " ".join(types) or None,
        **{f"is_{k}": bool(v & set(types)) for k, v in KINDS.items()},
        "is_free": "free" in flags, "is_indoor": "indoor" in flags,
        "is_weekend": "weekend" in flags or bool({"Sat", "Sun"} & set(wds)),
        "is_little_ones": bool({"little", "toddler", "little-ones"} & set(flags)),
        "venue_name": loc.get("name"), "street": adr.get("streetAddress"), "locality": adr.get("addressLocality"),
        "region": adr.get("addressRegion"), "postal_code": adr.get("postalCode"), "country_code": adr.get("addressCountry"),
        "latitude": num(geo.get("latitude")), "longitude": num(geo.get("longitude")),
        "address": cal.get("l") or field(c, "Where"), "map_url": cal.get("m") or loc.get("hasMap"),
        "cost_text": field(c, "Cost"), "price": num(off.get("price")), "price_low": num(off.get("lowPrice")),
        "price_high": num(off.get("highPrice")), "currency": off.get("priceCurrency"), "ticket_url": off.get("url"),
        "availability": tail(off.get("availability")),
        "ages_text": ages_text, "age_min": amin, "age_max": amax,
        "audience": aud.get("audienceType") if isinstance(aud, dict) else None,
        "signup_text": signup,
        "needs_signup": bool(re.search(r"(?i)required|reserv|register|ticket", signup)) if signup else None,
        "host_name": text(re.sub(r'<span class="rtt-sr">[^<]*</span>', "", host or "")),
        "host_url": hu.group(1) if hu else cal.get("u") or None,
        "organizer_name": org.get("name"), "organizer_url": org.get("url"), "performer_name": perf.get("name"),
        "other_url": first(n.get("sameAs")),
        "description": "\n\n".join(p for p in paras if p) or None, "summary": n.get("description"),
        "parent_tip": text(tip.group(1)) if tip else None, "checked_on": chk.group(1) if chk else None, "image_url": img,
        "dates_json": json.dumps(cal, ensure_ascii=False) if cal else None,
        "schema_json": json.dumps(ns, ensure_ascii=False) if ns else None,
        "card_html": c, "captured_at": now, "source": a.source,
    })
    for r in ds:
        dates.append({"guide_path": a.path, "card_id": cid, "season": a.season, "date": r[0], "start_time": r[1] or "",
                      "end_time": r[2] or None, "run_end_date": r[3] or None, "weekday": wd(r[0])})

def upsert(table, rec, key):
    cols = list(rec)
    upd = ", ".join(f"{k}=excluded.{k}" for k in cols if k not in key)
    return (f"INSERT INTO {table} ({', '.join(cols)}) VALUES ({', '.join(q(rec[k]) for k in cols)})"
            f" ON CONFLICT({', '.join(key)}) DO " + (f"UPDATE SET {upd};" if upd else "NOTHING;"))

with open(a.out, "a" if a.append else "w", encoding="utf8") as f:
    if not a.append: f.write(open(__file__.rsplit("/", 1)[0] + "/schema.sql", encoding="utf8").read() + "\n")
    for r in rows:
        f.write(upsert("guide_card_archive", r, ["guide_path", "card_id", "season"]) + "\n")
        f.write(f"DELETE FROM guide_card_dates WHERE guide_path={q(a.path)} AND card_id={q(r['card_id'])} AND season={a.season};\n")
    for d in dates:
        f.write(upsert("guide_card_dates", d, ["guide_path", "card_id", "season", "date", "start_time"]) + "\n")
print(len(rows), "cards", dict(Counter(r["status"] for r in rows)), len(dates), "dates")
