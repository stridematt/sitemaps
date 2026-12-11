-- New Hampshire (state autopilot, one pass), Dec 10 2026: one file. The merge comes first (town pages become 'gone' before the
-- state guide row goes in), so no guide row is skipped by pg_one_live_city. No new event pages.
-- Then the state guide rows and listings, then the free flags from the host recheck.
-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from nh/split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /new-hampshire-events/best-christmas-activities
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/bedford-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/bedford-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/bedford-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/concord-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/concord-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/concord-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/conway-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/conway-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/conway-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hooksett-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hooksett-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hooksett-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hudson-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hudson-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hudson-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/jackson-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/jackson-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/jackson-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/lee-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/lee-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/lee-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/manchester-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/manchester-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/manchester-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/nashua-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/nashua-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/nashua-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/portsmouth-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/portsmouth-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/portsmouth-nh' AND status='live';
UPDATE pages SET city_path='/new-hampshire-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/rochester-nh';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/new-hampshire-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/rochester-nh';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/rochester-nh' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/new-hampshire' AND status='live';
-- New Hampshire: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-NH/new-hampshire','city','New Hampshire','US','US-NH','US-NH','new-hampshire',43.2,-71.5);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('new-hampshire-nh','city','en','New Hampshire','gone','move','US-NH/new-hampshire','christmas-events','/christmas-events/new-hampshire-nh','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('new-hampshire-events/best-christmas-activities','city','en','New Hampshire','live','move','US-NH/new-hampshire','new-hampshire-events','/new-hampshire-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','drop-in-christmas-crafts-hooksett-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','drop-in-christmas-crafts-hooksett-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','gingerbread-house-decorating-hooksett-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','gingerbread-house-decorating-hooksett-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','polar-express-pajama-storytime-hooksett-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','polar-express-pajama-storytime-hooksett-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','cocoa-and-cookies-with-santa-north-conway-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','cocoa-and-cookies-with-santa-north-conway-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','inn-to-inn-cookie-tour-jackson-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','inn-to-inn-cookie-tour-jackson-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','jingle-bell-chocolate-tour-jackson-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','jingle-bell-chocolate-tour-jackson-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','a-christmas-caper-a-tale-of-mystery-friendship-and-a-christmas-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','a-christmas-caper-a-tale-of-mystery-friendship-and-a-christmas-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','breakfast-with-santa-at-dave-and-busters-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','breakfast-with-santa-at-dave-and-busters-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','family-polar-express-party-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','family-polar-express-party-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','gift-of-lights-loudon-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','gift-of-lights-loudon-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','kids-holiday-tea-party-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','kids-holiday-tea-party-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','slime-club-grinch-slime-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','slime-club-grinch-slime-manchester-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','labelle-lights-walk-through-light-show-derry-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','labelle-lights-walk-through-light-show-derry-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','noon-years-eve-party-at-nashua-public-library-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','noon-years-eve-party-at-nashua-public-library-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','winterfest-at-labelle-lights-derry-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','winterfest-at-labelle-lights-derry-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','36th-annual-gingerbread-house-contest-portsmouth-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','36th-annual-gingerbread-house-contest-portsmouth-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','meet-the-author-illustrator-matt-tavares-portsmouth-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','meet-the-author-illustrator-matt-tavares-portsmouth-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/new-hampshire-events/best-christmas-activities','astronaut-santa-day-concord-nh','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/new-hampshire-nh','astronaut-santa-day-concord-nh','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/new-hampshire-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-NH/new-hampshire') AS region_rows;
-- Dec 10 2026: the Manchester City Library's Polar Express party and Kids Holiday Tea Party were stored as free; the library's
-- pages say registration is required and list no price, so the flag becomes NULL (unknown), never 0, in editions and
-- page_detail, or the Worker puts the Free tag back (Pennsylvania and Wisconsin lessons).
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='family-polar-express-party-manchester-nh');
UPDATE page_detail SET is_free=NULL WHERE slug='family-polar-express-party-manchester-nh';
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='kids-holiday-tea-party-manchester-nh');
UPDATE page_detail SET is_free=NULL WHERE slug='kids-holiday-tea-party-manchester-nh';
