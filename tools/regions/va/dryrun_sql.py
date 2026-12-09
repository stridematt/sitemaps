"""Dry-run a region's SQL files on an in-memory copy of the D1 schema before handing them to Matt (Dec 9 2026).
Usage: python3 dryrun_sql.py ev_<key> <file1.sql> [<file2.sql> ...]
It seeds one stored event row set (page, event, 2026 edition, page_detail) for every stored card in ev_<key>.E
(new=False), runs the files in order and prints row counts. Any SQL error stops it with the statement's message.
The schema below is the live one (sqlite_master on rally-events, Dec 9 2026), with the checks that matter."""
import sqlite3, sys, importlib

SCHEMA = '''CREATE TABLE places(place_id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN ('country','subdivision','city','district')), name TEXT NOT NULL, name_local TEXT, country_iso2 TEXT NOT NULL, subdivision_iso TEXT, parent_id TEXT, slug TEXT, lat REAL, lng REAL, population INTEGER, aliases TEXT);
CREATE TABLE venues(venue_id TEXT PRIMARY KEY, name TEXT NOT NULL, norm_name TEXT, street TEXT, postal TEXT, place_id TEXT, lat REAL, lng REAL, url TEXT, UNIQUE(norm_name, place_id));
CREATE TABLE events_v3(event_id TEXT PRIMARY KEY CHECK(event_id GLOB 'RTT-[0-9]*'), canonical_name TEXT, kind TEXT CHECK(kind IS NULL OR kind IN ('santa','nicholas','market','show','lights','parade','nativity','rink','train','workshop','fireworks','other')), place_id TEXT, venue_id TEXT, organizer_id TEXT, recurring INTEGER, first_seen TEXT, status TEXT NOT NULL DEFAULT 'active', merged_into TEXT);
CREATE TABLE editions(edition_id TEXT PRIMARY KEY, event_id TEXT NOT NULL, season INTEGER NOT NULL, start_date TEXT, end_date TEXT, is_free INTEGER CHECK(is_free IS NULL OR is_free IN (0,1)), price_text TEXT, source_url TEXT, status TEXT NOT NULL DEFAULT 'announced' CHECK(status IN ('announced','confirmed','cancelled','past')), UNIQUE(event_id, season));
CREATE TABLE occurrences(edition_id TEXT NOT NULL, date TEXT NOT NULL, start_time TEXT, end_time TEXT, note TEXT, UNIQUE(edition_id, date, start_time));
CREATE TABLE pages(slug TEXT PRIMARY KEY, event_id TEXT, kind TEXT NOT NULL DEFAULT 'event' CHECK(kind IN ('event','city','region','hub')), lang TEXT, title TEXT, status TEXT NOT NULL CHECK(status IN ('pending','local','live','gone')), origin TEXT, added_at TEXT, seen_at TEXT, detail_at TEXT, place_id TEXT, folder TEXT, path TEXT, city_path TEXT, ended_at TEXT, counted INTEGER, role TEXT);
CREATE TABLE page_detail(slug TEXT PRIMARY KEY, cc TEXT, city TEXT, city_slug TEXT, name_toks TEXT, first_date TEXT, url TEXT, url_norm TEXT, real_name TEXT, end_date TEXT, venue TEXT, street TEXT, locality TEXT, region TEXT, postal TEXT, country TEXT, organizer TEXT, organizer_url TEXT, offer_url TEXT, is_free INTEGER, detail_err TEXT);
CREATE TABLE page_listings(city_path TEXT NOT NULL, event_slug TEXT NOT NULL, first_seen TEXT, seen_at TEXT, PRIMARY KEY(city_path, event_slug));
CREATE UNIQUE INDEX pg_path ON pages(path);
CREATE UNIQUE INDEX pg_one_live_city ON pages(place_id, lang) WHERE kind='city' AND status='live' AND role='main' AND place_id IS NOT NULL;'''

def main():
    ev = importlib.import_module(sys.argv[1]); files = sys.argv[2:]
    db = sqlite3.connect(':memory:'); db.executescript(SCHEMA)
    db.execute("INSERT INTO places VALUES('US-VA','subdivision','Virginia',NULL,'US',NULL,NULL,NULL,NULL,NULL,NULL,NULL)")
    for i, e in enumerate(ev.E):
        if e.get('new'): continue
        eid = f'RTT-{9000000 + i}'
        db.execute("INSERT OR IGNORE INTO pages(slug,event_id,status,path) VALUES(?,?,'live',?)", (e['slug'], eid, '/christmas-events/' + e['slug']))
        db.execute("INSERT OR IGNORE INTO events_v3(event_id) VALUES(?)", (eid,))
        db.execute("INSERT OR IGNORE INTO editions(edition_id,event_id,season,start_date) VALUES(?,?,2026,'2026-11-20')", (eid + ':2026', eid))
        db.execute("INSERT OR IGNORE INTO page_detail(slug) VALUES(?)", (e['slug'],))
    for f in files:
        db.executescript(open(f).read()); print(f, 'ok')
    q = lambda s: db.execute(s).fetchone()[0]
    print('listings', q('select count(*) from page_listings'), '| new events', q("select count(*) from events_v3 where event_id not like 'RTT-9%'"),
          '| occurrences', q('select count(*) from occurrences'), '| city rows', q("select count(*) from pages where kind='city'"))

if __name__ == '__main__':
    main()
