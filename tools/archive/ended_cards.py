#!/usr/bin/env python3
"""List the cards on a stored city guide whose last date is before --today, as JSON, for the daily ended-events cleanup.

    python3 tools/archive/ended_cards.py PAGE.html --path /illinois-events/chicago/best-christmas-activities \
        --city Chicago --state IL --season 2026 --today 2026-12-19

Prints {"ids": [...], "free": N, "names": [...]}: the card ids to archive and take off, how many of them were free
(for the page's free-events count), and their names for the report. Uses archive_guide.py's own reading of the page,
so "ended" means exactly what the archive calls past. Writes nothing."""
import argparse, json, os, sqlite3, subprocess, sys, tempfile

ap = argparse.ArgumentParser()
ap.add_argument("page"); ap.add_argument("--path", required=True); ap.add_argument("--city", required=True)
ap.add_argument("--state", required=True); ap.add_argument("--season", type=int, required=True); ap.add_argument("--today", required=True)
a = ap.parse_args()
here = os.path.dirname(os.path.abspath(__file__))
with tempfile.TemporaryDirectory() as t:
    out = os.path.join(t, "all.sql")
    r = subprocess.run([sys.executable, os.path.join(here, "archive_guide.py"), a.page, "--path", a.path, "--city", a.city,
                        "--state", a.state, "--season", str(a.season), "--today", a.today, "--out", out], capture_output=True, text=True)
    if r.returncode: sys.exit(r.stderr or r.stdout)
    db = sqlite3.connect(":memory:"); db.executescript(open(out, encoding="utf8").read())
    rows = db.execute("select card_id, name, is_free from guide_card_archive where status = 'past' order by last_date, card_id").fetchall()
print(json.dumps({"ids": [x[0] for x in rows], "free": sum(1 for x in rows if x[2]), "names": [x[1] for x in rows]}))
