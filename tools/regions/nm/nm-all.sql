-- New Mexico (state autopilot, one pass), Dec 10 2026: one file (docs/new-mexico-regions.md). The merge comes first (pg_one_live_city allows one live city page per place):
-- six suburb town pages go to the Albuquerque city guide, six towns to the state guide. Then the state guide's rows and listings, the two Christmas on the Pecos event
-- pages made live again, and the free flags from the host recheck. No new event pages. Nothing deleted.
-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from nm/split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /new-mexico-events/albuquerque/best-christmas-activities
UPDATE pages SET city_path='/new-mexico-events/albuquerque/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/belen-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/albuquerque/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/belen-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/belen-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/albuquerque/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/bernalillo-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/albuquerque/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/bernalillo-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/bernalillo-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/albuquerque/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/corrales-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/albuquerque/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/corrales-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/corrales-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/albuquerque/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/rio-rancho-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/albuquerque/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/rio-rancho-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/rio-rancho-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/albuquerque/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/los-lunas-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/albuquerque/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/los-lunas-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/los-lunas-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/albuquerque/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/edgewood-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/albuquerque/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/edgewood-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/edgewood-nm' AND status='live';
-- /new-mexico-events/best-christmas-activities
UPDATE pages SET city_path='/new-mexico-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/santa-fe-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/santa-fe-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/santa-fe-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/las-cruces-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/las-cruces-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/las-cruces-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/los-alamos-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/los-alamos-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/los-alamos-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/carlsbad-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/carlsbad-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/carlsbad-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/farmington-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/farmington-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/farmington-nm' AND status='live';
UPDATE pages SET city_path='/new-mexico-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/roswell-nm';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-mexico-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/roswell-nm';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/roswell-nm' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/new-mexico' AND status='live';
-- New Mexico: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-NM/new-mexico','city','New Mexico','US','US-NM','US-NM','new-mexico',34.5,-106.0);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('new-mexico-nm','city','en','New Mexico','gone','move','US-NM/new-mexico','christmas-events','/christmas-events/new-mexico-nm','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('new-mexico-events/best-christmas-activities','city','en','New Mexico','live','move','US-NM/new-mexico','new-mexico-events','/new-mexico-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','christmas-carols-and-luminarias-on-the-plaza-in-old-mesilla-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','christmas-carols-and-luminarias-on-the-plaza-in-old-mesilla-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','fort-selden-noches-de-las-luminarias-radium-springs-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','fort-selden-noches-de-las-luminarias-radium-springs-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','skate-dona-ana-las-cruces-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','skate-dona-ana-las-cruces-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','home-alone-and-hot-chocolate-at-peec-nature-center-los-alamos-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','home-alone-and-hot-chocolate-at-peec-nature-center-los-alamos-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','luminaria-walk-at-north-mesa-stables-los-alamos-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','luminaria-walk-at-north-mesa-stables-los-alamos-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','skate-with-santa-at-los-alamos-county-ice-rink-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','skate-with-santa-at-los-alamos-county-ice-rink-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','kids-make-a-gingerbread-house-santa-fe-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','kids-make-a-gingerbread-house-santa-fe-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','santa-fe-desert-chorales-pop-up-carols-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','santa-fe-desert-chorales-pop-up-carols-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','santa-fe-symphony-string-quartet-holiday-storytime-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','santa-fe-symphony-string-quartet-holiday-storytime-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','christmas-on-the-pecos-boat-tours-carlsbad-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','christmas-on-the-pecos-boat-tours-carlsbad-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','pecos-express-holiday-train-carlsbad-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','pecos-express-holiday-train-carlsbad-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','river-of-lights-albuquerque-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','river-of-lights-albuquerque-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','50th-annual-las-posadas-on-the-santa-fe-plaza-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','50th-annual-las-posadas-on-the-santa-fe-plaza-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','la-luz-de-las-noches-santa-fe-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','la-luz-de-las-noches-santa-fe-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-mexico-events/best-christmas-activities','pablos-holiday-express-at-sky-railway-lamy-nm','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-mexico-nm','pablos-holiday-express-at-sky-railway-lamy-nm','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/new-mexico-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-NM/new-mexico') AS region_rows;
-- New Mexico, Dec 10 2026: the two Christmas on the Pecos event pages (Carlsbad) answer 200 on Squarespace and their hosts list every night to December 31,
-- but D1 marked them gone on Nov 28 with the town page's other rows; they are live again so the state guide's cards point at live pages.
UPDATE pages SET status='live', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='event' AND slug='christmas-on-the-pecos-boat-tours-carlsbad-nm' AND status='gone';
UPDATE pages SET status='live', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='event' AND slug='pecos-express-holiday-train-carlsbad-nm' AND status='gone';
-- New Mexico, Dec 10 2026: free flags brought to the Dec 10 host recheck (tools/regions/nm/recheck.json, ev_nm_all.FREE_NULL and FREE_ONE). Four event pages stored
-- as free whose hosts do not say free become NULL (unknown, never 0, or the Worker puts the Free tag back); Old Mesilla's carols, which the host lists as free, become 1.
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0029875:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='50th-annual-las-posadas-on-the-santa-fe-plaza-nm' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0029884:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0029899:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='ornament-decorating-at-edgewood-community-library-nm' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0017296:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='santa-paws-and-mrs-claws-holiday-pet-event-rio-rancho-nm' AND is_free=1;
UPDATE editions SET is_free=1 WHERE edition_id='RTT-0017336:2026' AND is_free IS NULL;
UPDATE page_detail SET is_free=1 WHERE slug='christmas-carols-and-luminarias-on-the-plaza-in-old-mesilla-nm' AND is_free IS NULL;
