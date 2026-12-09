"""Northern Virginia, Hampton Roads and statewide-town corrections for D1 (Dec 8 2026).

Reads nova-ledger.json, hr-ledger.json and state-ledger.json (what each host's own page says), pd.txt (each kept
listing's venue and street, checked against the host) and geo3.txt (coordinates: US Census geocoder, or the maps
lookup where Census had no match). Writes regions-fixes.sql, then joins it with blue-ridge-fixes.sql into
va-fixes.sql, the one file Matt runs. Corrections only: nothing is deleted, past events stay (Matt, Dec 8)."""
import json, os, re

H = os.path.dirname(os.path.abspath(__file__))


def q(s):
    return "NULL" if s is None else "'" + str(s).replace("'", "''") + "'"


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def vid(name, locality):
    return "VEN-va-" + re.sub(r"[^a-z0-9]+", "-", (name + " " + locality).lower()).strip("-")[:60]


PD = {}
for line in open(os.path.join(H, "pd.txt")):
    s, n, a, l, p = line.rstrip("\n").split("|")
    PD[s] = (n, a, l, p)
GEO = {}
for line in open(os.path.join(H, "geo3.txt")):
    f = line.rstrip("\n").split("|")
    GEO[f[0]] = (float(f[1]), float(f[2]))

rows = []
for f in ("nova-ledger.json", "hr-ledger.json", "state-ledger.json"):
    rows += json.load(open(os.path.join(H, f)))["stored"]

out = ["-- Dec 8 2026: Northern Virginia, Hampton Roads and statewide-town corrections (tools/regions/va/mk_va.py).",
       "-- Corrections only; nothing deleted. Each line's source is the host's own page, named in the ledger.", ""]
venues, kept, skipped = {}, 0, []
for r in rows:
    s = r["slug"]
    if r["status"] == "omit":
        continue
    if s not in PD or s not in GEO:
        skipped.append(s)
        continue
    n, a, l, p = PD[s]
    v = vid(n, l)
    if v not in venues:
        la, ln = GEO[s]
        venues[v] = (n, a, l, p, la, ln)
    kept += 1
    sel = f"(SELECT event_id FROM pages WHERE slug={q(s)})"
    out.append(f"-- {s}: {r['status']}" + (f" ({r['fix']})" if r.get("fix") else ""))
    out.append(f"UPDATE events_v3 SET venue_id={q(v)} WHERE event_id={sel};")
    out.append(f"UPDATE page_detail SET venue={q(n)}, street={q(a)}, locality={q(l)}, postal={q(p)} WHERE slug={q(s)};")
    if r.get("src"):
        out.append(f"UPDATE editions SET source_url={q(r['src'])} WHERE event_id={sel} AND season=2026;")
    if "dates" in r and ".." in r["dates"]:
        d0, d1 = r["dates"].split("..")
        out.append(f"UPDATE editions SET start_date={q(d0)}, end_date={q(d1)} WHERE event_id={sel} AND season=2026;")
        out.append(f"UPDATE page_detail SET first_date={q(d0)}, end_date={q(d1)} WHERE slug={q(s)};")
    times = r.get("sessions") or ([r["start"]] if r.get("start") else [])
    if r.get("sessions"):
        d0, d1 = min(times)[:10], max(times)[:10]
        out.append(f"UPDATE editions SET start_date={q(d0)}, end_date={q(d1)} WHERE event_id={sel} AND season=2026;")
        out.append(f"UPDATE page_detail SET first_date={q(d0)}, end_date={q(d1)} WHERE slug={q(s)};")
    elif r.get("start"):
        d = r["start"][:10]
        out.append(f"UPDATE editions SET start_date={q(d)}, end_date={q(d)} WHERE event_id={sel} AND season=2026;")
        out.append(f"UPDATE page_detail SET first_date={q(d)}, end_date={q(d)} WHERE slug={q(s)};")
    for t in times:
        st = t[11:16] or None
        en = r.get("end") if len(times) == 1 else None
        out.append(f"INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,{q(t[:10])},{q(st)},{q(en)} "
                   f"FROM editions WHERE event_id={sel} AND season=2026;")
    price = (r.get("price") or "").lower()
    if price.startswith("free") and "$" not in price:
        out.append(f"UPDATE editions SET is_free=1 WHERE event_id={sel} AND season=2026;")
    elif "$" in price:
        out.append(f"UPDATE editions SET is_free=0, price_text={q(r['price'])} WHERE event_id={sel} AND season=2026;")
    out.append("")

head = ["-- Venues with checked addresses and coordinates"]
for v, (n, a, l, p, la, ln) in sorted(venues.items()):
    head.append(f"INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES({q(v)},{q(n)},{q(norm(n))},{q(a)},{q(p)},NULL,{la},{ln}) "
                f"ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;")
sql = "\n".join(out[:3] + head + [""] + out[3:]) + "\n"
open(os.path.join(H, "regions-fixes.sql"), "w").write(sql)
br = open(os.path.join(H, "blue-ridge-fixes.sql")).read()
allsql = ("-- Dec 8 2026: every Virginia region correction in one run (Blue Ridge, Northern Virginia, Hampton Roads, statewide towns).\n"
          "-- Run once: npx wrangler d1 execute rally-events --remote --file tools/regions/va/va-fixes.sql\n\n" + br + "\n" + sql +
          "SELECT COUNT(*) AS va_venues FROM venues WHERE venue_id LIKE 'VEN-va-%';\n")
open(os.path.join(H, "va-fixes.sql"), "w").write(allsql)
print(kept, "listings,", len(venues), "venues; skipped (no venue row):", skipped)
