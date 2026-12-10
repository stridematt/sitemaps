-- Kentucky (state autopilot, one pass), Dec 10 2026: one file. The merge comes first (town pages become 'gone' before the
-- guide rows go in), so no guide row is skipped by pg_one_live_city. The region key is not a town slug (lexington-area, not
-- lexington). No new event pages. Then the guide rows and listings for Lexington and the Bluegrass and the state guide, then
-- the free flags from the host recheck. The Louisville city guide takes its suburbs' events through the merge (city_path and
-- listings) and its saved post block; Hebron and Union (no live events) go to the Cincinnati city guide.

-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /kentucky-events/louisville/best-christmas-activities
UPDATE pages SET city_path='/kentucky-events/louisville/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/jeffersontown-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/louisville/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/jeffersontown-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/jeffersontown-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/louisville/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/saint-matthews-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/louisville/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/saint-matthews-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/saint-matthews-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/louisville/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/crestwood-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/louisville/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/crestwood-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/crestwood-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/louisville/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/la-grange-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/louisville/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/la-grange-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/la-grange-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/louisville/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/simpsonville-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/louisville/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/simpsonville-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/simpsonville-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/louisville/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/shepherdsville-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/louisville/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/shepherdsville-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/shepherdsville-ky' AND status='live';
-- /kentucky-events/lexington/best-christmas-activities
UPDATE pages SET city_path='/kentucky-events/lexington/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/lexington-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/lexington/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/lexington-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/lexington-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/lexington/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/frankfort-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/lexington/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/frankfort-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/frankfort-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/lexington/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/danville-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/lexington/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/danville-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/danville-ky' AND status='live';
-- /kentucky-events/best-christmas-activities
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/bowling-green-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/bowling-green-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/bowling-green-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/owensboro-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/owensboro-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/owensboro-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/elizabethtown-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/elizabethtown-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/elizabethtown-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/radcliff-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/radcliff-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/radcliff-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/bardstown-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/bardstown-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/bardstown-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hopkinsville-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hopkinsville-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hopkinsville-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/henderson-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/henderson-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/henderson-ky' AND status='live';
UPDATE pages SET city_path='/kentucky-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/paducah-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/kentucky-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/paducah-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/paducah-ky' AND status='live';
-- /ohio-events/cincinnati/best-christmas-activities
UPDATE pages SET city_path='/ohio-events/cincinnati/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hebron-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/ohio-events/cincinnati/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hebron-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hebron-ky' AND status='live';
UPDATE pages SET city_path='/ohio-events/cincinnati/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/union-ky';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/ohio-events/cincinnati/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/union-ky';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/union-ky' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/kentucky' AND status='live';

-- Lexington and the Bluegrass: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-KY/lexington-area','city','Lexington and the Bluegrass','US','US-KY','US-KY','lexington-area',38.1,-84.6);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('lexington-area-ky','city','en','Lexington and the Bluegrass','gone','move','US-KY/lexington-area','christmas-events','/christmas-events/lexington-area-ky','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('kentucky-events/lexington/best-christmas-activities','city','en','Lexington and the Bluegrass','live','move','US-KY/lexington-area','kentucky-events','/kentucky-events/lexington/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','i-want-a-hippopotamus-for-christmas-danville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','i-want-a-hippopotamus-for-christmas-danville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','christmas-bird-count-and-craft-frankfort-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','christmas-bird-count-and-craft-frankfort-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','flannel-and-frost-georgetown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','flannel-and-frost-georgetown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','holiday-tea-at-liberty-hall-frankfort-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','holiday-tea-at-liberty-hall-frankfort-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','lawrenceburg-christmas-market-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','lawrenceburg-christmas-market-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','early-readers-book-club-henry-and-mudge-and-the-snowman-plan-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','early-readers-book-club-henry-and-mudge-and-the-snowman-plan-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','holiday-hootenanny-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','holiday-hootenanny-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','natl-ugly-christmas-sweater-day-ugly-sweater-crafts-families-georgetown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','natl-ugly-christmas-sweater-day-ugly-sweater-crafts-families-georgetown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','santas-workshop-at-fayette-mall-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','santas-workshop-at-fayette-mall-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','storytime-with-santa-at-fireside-reads-bookshop-nicholasville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','storytime-with-santa-at-fireside-reads-bookshop-nicholasville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','the-nutcracker-by-lexington-ballet-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','the-nutcracker-by-lexington-ballet-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','winter-wonderland-dance-party-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','winter-wonderland-dance-party-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/lexington/best-christmas-activities','southern-lights-holiday-festival-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/lexington-area-ky','southern-lights-holiday-festival-lexington-ky','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/kentucky-events/lexington/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-KY/lexington-area') AS region_rows;

-- Kentucky: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-KY/kentucky','city','Kentucky','US','US-KY','US-KY','kentucky',37.8,-85.7);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('kentucky-ky','city','en','Kentucky','gone','move','US-KY/kentucky','christmas-events','/christmas-events/kentucky-ky','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('kentucky-events/best-christmas-activities','city','en','Kentucky','live','move','US-KY/kentucky','kentucky-events','/kentucky-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','an-old-kentucky-christmas-carol-bardstown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','an-old-kentucky-christmas-carol-bardstown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','meet-and-greet-with-the-grinch-at-flea-land-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','meet-and-greet-with-the-grinch-at-flea-land-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','nutcracker-magical-christmas-ballet-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','nutcracker-magical-christmas-ballet-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','santa-sundays-at-flea-land-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','santa-sundays-at-flea-land-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','soky-ice-rink-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','soky-ice-rink-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','sunday-storytime-with-the-grinch-soky-ice-rink-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','sunday-storytime-with-the-grinch-soky-ice-rink-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','trees-of-christmas-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','trees-of-christmas-bowling-green-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','christmas-in-the-park-elizabethtown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','christmas-in-the-park-elizabethtown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','christmas-on-main-at-the-brown-pusey-house-elizabethtown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','christmas-on-main-at-the-brown-pusey-house-elizabethtown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','holly-jolly-christmas-experience-elizabethtown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','holly-jolly-christmas-experience-elizabethtown-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','hes-nighttime-christmas-parade-and-tree-lighting-hopkinsville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','hes-nighttime-christmas-parade-and-tree-lighting-hopkinsville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','holiday-movie-day-at-the-alhambra-theatre-hopkinsville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','holiday-movie-day-at-the-alhambra-theatre-hopkinsville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','mrs-claus-storytime-owensboro-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','mrs-claus-storytime-owensboro-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','santas-magical-meet-and-greet-owensboro-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','santas-magical-meet-and-greet-owensboro-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','community-christmas-at-bobs-drive-in-in-paducah-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','community-christmas-at-bobs-drive-in-in-paducah-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','brunch-with-santa-at-saber-and-quill-fort-knox-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','brunch-with-santa-at-saber-and-quill-fort-knox-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','christmas-at-kentucky-kingdom-louisville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','christmas-at-kentucky-kingdom-louisville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','lights-under-louisville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','lights-under-louisville-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','southern-lights-holiday-festival-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','southern-lights-holiday-festival-lexington-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/kentucky-events/best-christmas-activities','the-nutcracker-by-lexington-ballet-ky','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/kentucky-ky','the-nutcracker-by-lexington-ballet-ky','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/kentucky-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-KY/kentucky') AS region_rows;

-- Kentucky, Dec 10 2026: free flags brought to the Dec 10 host recheck (tools/regions/ky/recheck.json). These three event pages
-- were stored as free, but their hosts' pages do not say free (Santa Shop on the Square, the HES parade) or list a price
-- ($0 to $12.51, Pioneer Christmas), so the flag becomes NULL (unknown), never 0, or the Worker puts the Free tag back.
-- Every other non-free card was compared with editions.is_free and page_detail.is_free in D1 on Dec 10: none stored as free.
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0017129:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='santa-shop-on-the-square-jeffersontown-ky' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0017132:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='hes-nighttime-christmas-parade-and-tree-lighting-hopkinsville-ky' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0024914:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='pioneer-christmas-at-white-oak-point-goshen-ky' AND is_free=1;
