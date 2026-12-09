"""Blue Ridge corrections for D1 (Dec 8 2026). Reads blue-ridge-ledger.json, writes blue-ridge-fixes.sql.
Every address below was checked on the host's own page; coordinates from the US Census geocoder, or the maps lookup
where the Census one had no match or the wrong street (Historic Smithfield, Moneta, Eagle Rock, Land of Lights).
Corrections only: nothing is deleted, past events stay (Matt, Dec 8)."""
import json, re, os
H = os.path.dirname(os.path.abspath(__file__))
V = {  # key: (name, street, locality, postal, place_id, lat, lng)
 "valley-view-mall": ("Valley View Mall", "4802 Valley View Blvd NW", "Roanoke", "24012", "US-VA/roanoke", 37.30412, -79.95954),
 "melrose": ("Melrose Library", "2607 Salem Tpke NW", "Roanoke", "24017", "US-VA/roanoke", 37.28494, -79.98061),
 "gainsboro": ("Gainsboro Library", "15 Patton Ave NW", "Roanoke", "24016", "US-VA/roanoke", 37.27708, -79.94057),
 "raleigh-court": ("Raleigh Court Library", "2112 Grandin Rd SW", "Roanoke", "24015", "US-VA/roanoke", 37.25656, -79.98480),
 "main-library": ("Main Library", "706 S Jefferson St", "Roanoke", "24016", "US-VA/roanoke", 37.26831, -79.94060),
 "williamson-road": ("Williamson Road Library", "3837 Williamson Rd NW", "Roanoke", "24012", "US-VA/roanoke", 37.30778, -79.94778),
 "vinton-library": ("Vinton Library", "300 S Pollard St", "Vinton", "24179", "US-VA/vinton", 37.27899, -79.89793),
 "hollins-express": ("Hollins Express Library at Green Ridge Recreation Center", "7415 Wood Haven Rd", "Roanoke", "24019", "US-VA/roanoke", 37.33653, -79.99441),
 "south-county": ("South County Library", "6303 Merriman Rd", "Roanoke", "24018", "US-VA/roanoke", 37.20390, -80.00360),
 "glenvar": ("Glenvar Library", "3917 Daugherty Rd", "Salem", "24153", "US-VA/salem", 37.27896, -80.13140),
 "mt-pleasant": ("Mt. Pleasant Library", "2918 Jae Valley Rd", "Roanoke", "24014", "US-VA/roanoke", 37.23826, -79.91011),
 "blue-ridge-library": ("Blue Ridge Library", "28 Avery Row", "Roanoke", "24012", "US-VA/roanoke", 37.32975, -79.86559),
 "meadowbrook": ("Meadowbrook Public Library", "267 Alleghany Spring Rd", "Shawsville", "24162", "US-VA/shawsville", 37.16857, -80.25584),
 "cburg-main-st": ("Downtown Christiansburg, Main St from Pepper St to Phlegar St", "Main St at Pepper St", "Christiansburg", "24073", "US-VA/christiansburg", 37.12946, -80.40908),
 "moss-arts": ("Center for the Arts at Virginia Tech (Moss Arts Center)", "190 Alumni Mall", "Blacksburg", "24061", "US-VA/blacksburg", 37.23054, -80.41796),
 "smithfield": ("Historic Smithfield", "1000 Merry Oak Way", "Blacksburg", "24060", "US-VA/blacksburg", 37.21796, -80.43207),
 "scrappy-elephant": ("The Scrappy Elephant", "400 12th St", "Lynchburg", "24504", "US-VA/lynchburg", 37.41129, -79.14196),
 "bedford-central": ("Bedford Central Library", "321 N Bridge St", "Bedford", "24523", "US-VA/bedford", 37.33656, -79.52274),
 "forest-library": ("Forest Library", "15583 Forest Rd", "Forest", "24551", "US-VA/forest", 37.36551, -79.28485),
 "stewartsville": ("Stewartsville Library", "45 Cascade Dr", "Vinton", "24179", "US-VA/vinton", 37.27231, -79.80893),
 "miller-center": ("Miller Center Library Hub", "301 Grove St", "Lynchburg", "24501", "US-VA/lynchburg", 37.40287, -79.16455),
 "liberty-baptist-appomattox": ("Liberty Baptist Church", "1709 Church St", "Appomattox", "24522", "US-VA/appomattox", 37.35355, -78.82716),
}
SLUG_V = {
 "photos-with-santa-at-valley-view-mall-roanoke-va": "valley-view-mall", "dinner-with-santa-roanoke-va": "melrose",
 "gainsboro-community-tree-lighting-roanoke-va": "gainsboro", "gingerbread-houses-roanoke-va": "raleigh-court",
 "christmas-stocking-craft-roanoke-va": "melrose", "hot-coco-roanoke-va": "main-library", "the-grinch-at-main-roanoke-va": "main-library",
 "storytime-with-santa-roanoke-va": "raleigh-court", "meet-santa-at-main-roanoke-va": "main-library",
 "family-movie-night-the-polar-express-roanoke-va": "williamson-road", "christmas-cookie-decorating-roanoke-va": "melrose",
 "santa-at-the-library-at-vinton-library-va": "vinton-library", "holiday-party-with-santa-roanoke-va": "hollins-express",
 "holiday-puppet-show-roanoke-va": "south-county", "santa-at-the-library-at-glenvar-library-salem-va": "glenvar",
 "gingerbread-houses-at-south-county-library-roanoke-va": "south-county", "lego-challenge-holiday-edition-vinton-va": "vinton-library",
 "gingerbread-house-engineering-roanoke-va": "mt-pleasant", "gingerbread-houses-at-glenvar-library-salem-va": "glenvar",
 "lego-challenge-holiday-edition-roanoke-va": "south-county", "nutcracker-tea-party-roanoke-va": "blue-ridge-library",
 "painting-in-pjs-roanoke-va": "blue-ridge-library", "gingerbread-adventure-shawsville-va": "meadowbrook",
 "gingerbread-houses-shawsville-va": "meadowbrook", "christiansburg-christmas-parade-va": "cburg-main-st",
 "blacksburg-ballets-the-nutcracker-va": "moss-arts", "yuletide-at-historic-smithfield-blacksburg-va": "smithfield",
 "christmas-angel-palette-painting-lynchburg-va": "scrappy-elephant", "beads-and-baubles-diy-christmas-ornaments-bedford-va": "bedford-central",
 "christmas-concert-with-riddle-on-the-harp-forest-va": "forest-library", "breakfast-with-santa-bedford-va": "bedford-central",
 "grinch-costume-contest-bedford-va": "bedford-central", "whos-ready-for-reptiles-a-christmas-petting-zoo-bedford-va": "bedford-central",
 "family-movie-the-nightmare-before-christmas-vinton-va": "stewartsville", "saturday-with-santa-forest-va": "forest-library",
 "gingerbread-storytime-and-craft-lynchburg-va": "miller-center", "celebracion-de-navidad-appomattox-va": "liberty-baptist-appomattox",
 "churchwide-christmas-caroling-appomattox-va": "liberty-baptist-appomattox",
}
def q(s): return "NULL" if s is None else "'" + str(s).replace("'", "''") + "'"
L = json.load(open(os.path.join(H, "blue-ridge-ledger.json")))
out = ["-- Dec 8 2026: Roanoke and the Blue Ridge corrections (tools/regions/va/mk_fixes.py). Corrections only; nothing deleted.",
       "-- Run once: npx wrangler d1 execute rally-events --remote --file tools/regions/va/blue-ridge-fixes.sql", ""]
used = sorted(set(SLUG_V.values()))
out.append("-- Venues with checked addresses and coordinates")
for k in used:
    n, st, loc, pc, pid, la, ln = V[k]
    out.append(f"INSERT INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES({q('VEN-va-'+k)},{q(n)},{q(re.sub(r'[^a-z0-9]+',' ',n.lower()).strip())},{q(st)},{q(pc)},{q(pid)},{la},{ln}) "
               f"ON CONFLICT(venue_id) DO UPDATE SET name=excluded.name,street=excluded.street,postal=excluded.postal,lat=excluded.lat,lng=excluded.lng;")
out.append("")
rows = {r["slug"]: r for r in L["stored"]}
for slug, k in SLUG_V.items():
    r = rows[slug]; n, st, loc, pc, pid, la, ln = V[k]
    out.append(f"-- {slug}: {r['status']}" + (f" ({r['fix']})" if r.get("fix") else ""))
    out.append(f"UPDATE events_v3 SET venue_id={q('VEN-va-'+k)} WHERE event_id=(SELECT event_id FROM pages WHERE slug={q(slug)});")
    out.append(f"UPDATE page_detail SET venue={q(n)}, street={q(st)}, locality={q(loc)}, postal={q(pc)} WHERE slug={q(slug)};")
    if r.get("name"): out.append(f"UPDATE page_detail SET real_name={q(r['name'])} WHERE slug={q(slug)};")
    if r.get("src"): out.append(f"UPDATE editions SET source_url={q(r['src'])} WHERE event_id=(SELECT event_id FROM pages WHERE slug={q(slug)}) AND season=2026;")
    if "dates" in r and ".." in r["dates"]:
        a, b = r["dates"].split("..")
        out.append(f"UPDATE editions SET start_date={q(a)}, end_date={q(b)} WHERE event_id=(SELECT event_id FROM pages WHERE slug={q(slug)}) AND season=2026;")
        out.append(f"UPDATE page_detail SET first_date={q(a)}, end_date={q(b)} WHERE slug={q(slug)};")
    if "sessions" in r:
        a, b = min(r["sessions"])[:10], max(r["sessions"])[:10]
        out.append(f"UPDATE editions SET start_date={q(a)}, end_date={q(b)} WHERE event_id=(SELECT event_id FROM pages WHERE slug={q(slug)}) AND season=2026;")
        for s in r["sessions"]:
            out.append(f"INSERT OR IGNORE INTO occurrences(edition_id,date,start_time) SELECT edition_id,{q(s[:10])},{q(s[11:16])} FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug={q(slug)}) AND season=2026;")
    elif r.get("start"):
        out.append(f"INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time) SELECT edition_id,{q(r['start'][:10])},{q(r['start'][11:16])},{q(r.get('end'))} FROM editions WHERE event_id=(SELECT event_id FROM pages WHERE slug={q(slug)}) AND season=2026;")
    if r.get("price") and "free" in r["price"].lower() and "$" not in r["price"]:
        out.append(f"UPDATE editions SET is_free=1 WHERE event_id=(SELECT event_id FROM pages WHERE slug={q(slug)}) AND season=2026;")
    out.append("")
out.append("SELECT COUNT(*) AS venues_va FROM venues WHERE venue_id LIKE 'VEN-va-%';")
open(os.path.join(H, "blue-ridge-fixes.sql"), "w").write("\n".join(out) + "\n")
print(len(SLUG_V), "events,", len(used), "venues")
