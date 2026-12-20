#!/usr/bin/env python3
"""Audit a stored city guide for everything the Dec 2026 refreshes kept finding (docs/city-guide-refresh-playbook.md).

    curl -s -o page.html "https://rally-takes-the-train-site.squarespace.com/<guide path>?nc=$RANDOM"
    python3 tools/guides/audit_guide.py page.html --today 2026-12-19 [--gone gone.json] [--json]

Reads only the stored post (div.rtt-post), the way Squarespace serves it without the Worker. Prints, by section:
  cards       count, cards whose last date is before --today, cards whose "checked" date is old
  schema      blocks that do not parse, Event nodes that ended, cards with no Event node, Event nodes with no card,
              ItemList counts that do not match, TouristTrip / ItemList stops that point at a missing card
  faq         questions on the page but not in FAQPage and the other way round, answers that differ in wording
  stale       sentences outside the cards that name a date before --today, or (with --gone, a JSON list of names)
              an event that is no longer on the page
  trust       the email gate, the book promo, "min read", "designed by us", em and en dashes, exclamation marks
  voice       stock phrasing that reads machine-written ("nestled", "whether you're", "something for everyone", ...)
Nothing is changed. Exit code 0 always; read the report."""
import argparse, html as H, json, re, sys
from datetime import date

MONTHS = {m: i + 1 for i, m in enumerate("January February March April May June July August September October November December".split())}
AI = ["nestled", "whether you're", "whether you’re", "something for everyone", "a must-see", "a must-do", "must-visit", "delve", "tapestry",
      "vibrant", "bustling", "in the heart of", "look no further", "embark", "unforgettable", "a feast for the senses", "magical experience",
      "holiday magic", "festive cheer", "winter wonderland of", "boasts", "plethora", "myriad", "elevate", "seamless", "curated", "immerse yourself",
      "it's no secret", "it’s no secret", "when it comes to", "in conclusion", "whimsical", "enchanting", "breathtaking", "awe-inspiring",
      "creating memories", "lasting memories", "memories that will last", "fun for the whole family", "perfect for families of all ages"]

def text(x):
    return re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", " ", x or ""))).strip()

def section_at(h, i):
    rx = re.compile(r"<section\b|</section>"); d = 0
    for m in rx.finditer(h, i):
        d += 1 if m.group()[1] == "s" else -1
        if d == 0: return m.end()
    return len(h)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("page"); ap.add_argument("--today", required=True)
    ap.add_argument("--gone", help="JSON file: names of events taken off this guide"); ap.add_argument("--json", action="store_true")
    ap.add_argument("--stale-days", type=int, default=21, help="flag cards checked more than this many days ago")
    a = ap.parse_args(); today = date.fromisoformat(a.today)
    page = open(a.page, encoding="utf8").read()
    i = page.find('<div class="rtt-post"'); post = page[i:] if i >= 0 else page
    end = post.find('<footer'); post = post[:end] if end > 0 else post
    R = {}

    # cards
    cards, spans = [], []
    for m in re.finditer(r'<section class="rtt-pe-ride\b[^"]*" id="(ev-[^"]+)"', post):
        e = section_at(post, m.start()); c = post[m.start():e]; spans.append((m.start(), e))
        name = text((re.search(r"<h3\b[^>]*>(.*?)</h3>", c, re.S) or [None, ""])[1])
        cal = re.search(r'data-cal="([^"]*)"', c); last = None
        if cal:
            try:
                d = json.loads(H.unescape(cal.group(1))).get("d") or []
                ds = [x[3] or x[0] for x in d if x and (x[3] or x[0])]
                last = max(ds) if ds else None
            except Exception: pass
        chk = re.search(r'checked <time datetime="(\d{4}-\d\d-\d\d)"', c)
        cal_d = {}
        if cal:
            try: cal_d = json.loads(H.unescape(cal.group(1)))
            except Exception: pass
        cards.append({"id": m.group(1), "name": name, "last": last, "checked": chk.group(1) if chk else None, "html": c,
                      "dup": ("-".join((lambda n: n[:1] + n[-1:])(re.findall(r"\b\d+\b", cal_d.get("l") or "")))
                              + "|" + json.dumps([x[0::3] for x in (cal_d.get("d") or []) if x]))})
    # Two cards for one event: same street number and the same dates (Seattle had "Winterfest" and "Seattle Center Winterfest").
    seen = {}
    for c in cards:
        if c["dup"].split("|")[0]: seen.setdefault(c["dup"], []).append(c["name"])
    R["cards"] = {"count": len(cards),
                  "duplicates": [" + ".join(v) for v in seen.values() if len(v) > 1],
                  "ended": [c["name"] for c in cards if c["last"] and c["last"] < a.today],
                  "old_check": [f'{c["name"]} ({c["checked"]})' for c in cards if not c["checked"] or (today - date.fromisoformat(c["checked"])).days > a.stale_days]}

    # prose = post minus cards, scripts and styles
    prose, p = "", 0
    for s, e in spans: prose += post[p:s]; p = e
    prose += post[p:]
    prose_noscript = re.sub(r"<(script|style)\b[^>]*>.*?</\1>", " ", prose, flags=re.S)

    # schema
    blocks = re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', post, re.S)
    bad, events, lists, refs, faq_ld = 0, {}, [], [], []
    nogeo, pagegeo = set(), []  # Matt, Dec 19 2026: every event and the page itself carry coordinates
    def walk(o):
        if isinstance(o, list): [walk(x) for x in o]; return
        if not isinstance(o, dict): return
        t = o.get("@type")
        if t == "Event" and "#event-" in str(o.get("@id", "")):
            k = re.sub(r"-\d{8,12}$", "", o["@id"].split("#event-")[1]); events.setdefault(k, []).append(str(o.get("endDate") or o.get("startDate") or ""))
            locs = [l for l in (o.get("location") if isinstance(o.get("location"), list) else [o.get("location")]) if isinstance(l, dict) and l.get("@type") != "VirtualLocation"]
            if not any(isinstance(l.get("geo"), dict) and l["geo"].get("latitude") is not None for l in locs): nogeo.add(k)
        if t in ("Article", "BlogPosting", "WebPage", "CollectionPage"):
            cl = o.get("contentLocation")
            pagegeo.append(f'{t}:{"geo" if isinstance(cl, dict) and isinstance(cl.get("geo"), dict) else "none"}')
        if t == "ItemList" and isinstance(o.get("itemListElement"), list):
            lists.append((o.get("name") or "", o.get("numberOfItems"), len(o["itemListElement"])))
            for li in o["itemListElement"]:
                it = li.get("item") if isinstance(li, dict) else None
                if isinstance(it, dict) and "#event-" in str(it.get("@id", "")): refs.append((o.get("name") or "", re.sub(r"-\d{8,12}$", "", it["@id"].split("#event-")[1])))
        if t == "FAQPage": faq_ld.extend((text(q.get("name")), text((q.get("acceptedAnswer") or {}).get("text"))) for q in o.get("mainEntity") or [])
        for v in o.values(): walk(v)
    for b in blocks:
        try: walk(json.loads(b))
        except Exception: bad += 1
    ids = {c["id"][3:] for c in cards}
    R["schema"] = {"blocks": len(blocks), "bad": bad, "event_nodes": sum(len(v) for v in events.values()),
                   "ended_nodes": sorted({k for k, v in events.items() if v and max(x[:10] for x in v) < a.today}),
                   "cards_without_event": sorted(ids - set(events)), "events_without_card": sorted(set(events) - ids),
                   "list_count_mismatch": [l for l in lists if l[1] is not None and l[1] != l[2]],
                   "stops_missing_card": sorted({f"{n}: {k}" for n, k in refs if k not in ids}),
                   "events_without_coordinates": sorted(nogeo), "page_location": pagegeo}

    # FAQ: visible <details> whose summary is a question, against FAQPage
    vis = []
    for m in re.finditer(r"<details\b[^>]*>\s*<summary\b[^>]*>(.*?)</summary>(.*?)</details>", prose, re.S):
        q = text(m.group(1))
        if q.endswith("?"): vis.append((q, text(m.group(2))))
    norm = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("’", "'"))
    vq, lq = {norm(q): (q, ans) for q, ans in vis}, {norm(q): (q, ans) for q, ans in faq_ld}
    R["faq"] = {"visible": len(vis), "schema": len(faq_ld), "visible_only": [vq[k][0] for k in vq if k not in lq],
                "schema_only": [lq[k][0] for k in lq if k not in vq],
                "answers_differ": [vq[k][0] for k in vq if k in lq and norm(vq[k][1])[:200] != norm(lq[k][1])[:200]]}

    # stale sentences outside the cards
    plain = text(prose_noscript)
    sents = re.split(r"(?<=[.?!])\s+", plain)
    stale = []
    for s in sents:
        ds = []
        past = re.search(r"\b(was|were|ran|opened|began|started|lit|dedicated|staged|held|wrapped|ended|last year)\b", s, re.I)
        for mo, dy, yr in re.findall(r"\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2})\b(?:,? ((?:19|20)\d\d))?", s):
            y = today.year if MONTHS[mo] >= 10 or today.month < 10 else today.year + 1
            if MONTHS[mo] <= 2 and today.month >= 10: y = today.year + 1
            if yr:  # an explicit year: history (an earlier year) is fine, this season's past dates still count (San Jose, Dec 19)
                if int(yr) < today.year - (1 if today.month < 6 else 0): continue
                y = int(yr)
            try:
                ds.append(date(y, MONTHS[mo], int(dy)))
            except ValueError: pass
        # flag a sentence whose dates are all past (a run that ends later is fine) unless it is written in the past tense
        if ds and max(ds) < today and not past and not re.search(r"\b(Updated|updated)\b", s):
            stale.append(s[:240])
    gone = json.load(open(a.gone)) if a.gone else []
    named = [s[:240] for s in sents if any(g and g.lower() in s.lower() for g in gone)]
    # inside the cards too (Dec 19 2026, San Francisco): a card's own paragraphs can still point at a date that passed
    # ("pair it with the tree lighting on November 30", "enter the lottery before November 23"). The When line and the
    # fact list are skipped: a run's start date there is fine.
    card_stale = []
    for m in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="(ev-[^"]+)"', post):
        end = post.find('class="rtt-pe-ride__book"', m.start()); c = post[m.start():end if end > 0 else m.start() + 20000]
        c = re.sub(r"<dl\b.*?</dl>|<script\b.*?</script>", " ", c, flags=re.S)
        for para in re.findall(r"<p\b[^>]*>(.*?)</p>", c, re.S):
            for s in re.split(r"(?<=[.!?])\s+", text(para)):
                ds = []
                for mo, dy in re.findall(r"\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2})\b", s):
                    y = today.year if MONTHS[mo] >= 9 else today.year + 1
                    if today.month < 9: y = today.year
                    try: ds.append(date(y, MONTHS[mo], int(dy)))
                    except ValueError: pass
                if ds and max(ds) < today and not re.search(r"\b(was|were|ran|opened|began|started|held|lit|ended|closed|since|in (19|20)\d\d)\b", s):
                    card_stale.append(m.group(1)[3:40] + " :: " + s[:200])
    R["stale"] = {"past_dates": stale, "names_removed_events": named, "inside_cards": card_stale}

    R["trust"] = {"gate": len(re.findall(r'<section class="rtt-ul\b', prose)), "book_promo": plain.count("Look inside the book"),
                  "min_read": len(re.findall(r"\bmin read\b", post)), "designed_by_us": plain.lower().count("designed by us"),
                  "dashes": len(re.findall(r"[—–]", text(post))), "exclamations": [s[:160] for s in re.split(r"(?<=[.?!])\s+", text(re.sub(r"<(script|style)\b[^>]*>.*?</\1>", " ", post, flags=re.S))) if s.endswith("!")][:20]}
    low = text(re.sub(r"<(script|style)\b[^>]*>.*?</\1>", " ", post, flags=re.S)).lower()
    R["voice"] = {p: low.count(p) for p in AI if low.count(p)}

    if a.json: print(json.dumps(R, indent=1)); return
    for k, v in R.items():
        print(f"== {k}")
        for kk, vv in v.items():
            if isinstance(vv, list):
                print(f"  {kk}: {len(vv)}"); [print("    -", x) for x in vv[:40]]
            else: print(f"  {kk}: {vv}")

main()
