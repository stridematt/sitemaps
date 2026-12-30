#!/usr/bin/env python3
"""Builds train-gifts.sql from cats.psv and catalog.psv. Run from anywhere: python3 gifts/trains/build_sql.py [--check]

Safe to load again and again: it updates every gift in the catalog, switches off gifts taken out of it, and keeps the
hourly Amazon refresh list (gift_watch, source 'train') in step. It never touches the Christmas gift tables."""
import pathlib, re, sys
H = pathlib.Path(__file__).parent
# Kelsey's own notes, already approved for the Christmas guides, copied only where they do not mention the season.
KELSEY = ["B0DVZMKD3X", "B08YP9JRHP", "B00RMLUWGW", "B0878YT5SV", "B0DXNFN46C", "B0F8PKN4B7", "B0G2T3YJ43", "B0G2T3FBK7", "B0CV2BX49N"]

def rows(name, n):
    out = []
    for i, line in enumerate((H / name).read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip() or line.startswith("#"): continue
        r = [x.strip() for x in line.split("|")]
        assert len(r) == n, f"{name}:{i} has {len(r)} fields, not {n}"
        out.append(r)
    return out

def build():
    cats, gifts = rows("cats.psv", 4), rows("catalog.psv", 11)
    keys, seen, ages = {c[0] for c in cats}, set(), set()
    for cat, asin, name, brand, a0, a1, top, blurb, who, why, catch in gifts:
        assert cat in keys, f"{asin}: no category {cat}"
        assert re.fullmatch(r"[A-Z0-9]{10}", asin), f"bad ASIN {asin}"
        assert asin not in seen, f"{asin} is listed twice"
        seen.add(asin)
        assert 1 <= int(a0) <= int(a1) <= 99, f"{asin}: ages"
        if top:
            assert top not in ages and int(a0) <= int(top) <= int(a1), f"{asin}: top_age {top}"
            ages.add(top)
        text = f"{name} {blurb} {who} {why} {catch}"
        assert who and why and catch, f"{asin}: say who it is for, why this one and the catch, or leave it out"
        assert blurb and not re.search(r"[–—!$]| - |magical", text), f"{asin}: house voice (no dashes, exclamation marks, typed prices)"
    for c in cats: assert not re.search(r"[–—!]| - |magical", " ".join(c[1:])), c[0]
    q = lambda s: "'" + s.replace("'", "''") + "'" if s != "" else "NULL"
    L = ["-- Built by gifts/trains/build_sql.py from cats.psv and catalog.psv. Do not edit by hand.",
         "CREATE TABLE IF NOT EXISTS train_gift_cats (key TEXT PRIMARY KEY, name TEXT NOT NULL, h2 TEXT NOT NULL, intro TEXT NOT NULL, sort INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1);",
         "CREATE TABLE IF NOT EXISTS train_gifts (asin TEXT PRIMARY KEY, cat TEXT NOT NULL, name TEXT NOT NULL, brand TEXT, age_min INTEGER NOT NULL, age_max INTEGER NOT NULL, top_age INTEGER, blurb TEXT NOT NULL, note TEXT, kelsey_note TEXT, sort INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')));",
         "CREATE INDEX IF NOT EXISTS train_gifts_cat ON train_gifts(cat, active, sort);"]
    L.append("UPDATE train_gift_cats SET active = 0;")
    for i, c in enumerate(cats, 1):
        L.append(f"INSERT INTO train_gift_cats(key,name,h2,intro,sort,active) VALUES({','.join(q(x) for x in c)},{i},1) ON CONFLICT(key) DO UPDATE SET name=excluded.name,h2=excluded.h2,intro=excluded.intro,sort=excluded.sort,active=1;")
    for i in range(0, len(gifts), 20):
        vals = [f"({q(a)},{q(c)},{q(n)},{q(b)},{a0},{a1},{t or 'NULL'},{q(bl)},NULL,{i + j + 1},1)" for j, (c, a, n, b, a0, a1, t, bl, *_) in enumerate(gifts[i:i + 20])]
        L.append("INSERT INTO train_gifts(asin,cat,name,brand,age_min,age_max,top_age,blurb,note,sort,active) VALUES\n" + ",\n".join(vals) +
                 "\nON CONFLICT(asin) DO UPDATE SET cat=excluded.cat,name=excluded.name,brand=excluded.brand,age_min=excluded.age_min,age_max=excluded.age_max,top_age=excluded.top_age,blurb=excluded.blurb,note=excluded.note,sort=excluded.sort,active=1,updated_at=datetime('now');")
    # Who it is for, why this one, the catch. Their own table, so loading this file twice is still safe.
    L.append("CREATE TABLE IF NOT EXISTS train_gift_picks (asin TEXT PRIMARY KEY, who TEXT NOT NULL, why TEXT NOT NULL, catch TEXT NOT NULL);")
    for i in range(0, len(gifts), 20):
        L.append("INSERT INTO train_gift_picks(asin,who,why,catch) VALUES\n" + ",\n".join(f"({q(g[1])},{q(g[8])},{q(g[9])},{q(g[10])})" for g in gifts[i:i + 20]) +
                 "\nON CONFLICT(asin) DO UPDATE SET who=excluded.who,why=excluded.why,catch=excluded.catch;")
    allq = ",".join(q(g[1]) for g in gifts)
    L += [f"UPDATE train_gifts SET active = 0 WHERE asin NOT IN ({allq});",
          "UPDATE train_gifts SET kelsey_note = (SELECT i.kelsey_take FROM gift_items i WHERE i.asin = train_gifts.asin AND i.curated = 1) WHERE asin IN (" + ",".join(q(a) for a in KELSEY) + ");",
          "-- the hourly Creators API refresh (rally-gift-hub, refreshAll) reads this list",
          "DELETE FROM gift_watch WHERE source = 'train' AND asin NOT IN (SELECT asin FROM train_gifts WHERE active = 1);",
          "INSERT OR IGNORE INTO gift_watch(asin, source) SELECT asin, 'train' FROM train_gifts WHERE active = 1;"]
    return "\n".join(L) + "\n", len(gifts), len(cats)

if __name__ == "__main__":
    sql, n, c = build()
    f = H / "train-gifts.sql"
    if "--check" in sys.argv:
        assert f.read_text(encoding="utf-8") == sql, "train-gifts.sql is stale: run python3 gifts/trains/build_sql.py"
    else: f.write_text(sql, encoding="utf-8")
    print(f"{n} gifts in {c} categories")
