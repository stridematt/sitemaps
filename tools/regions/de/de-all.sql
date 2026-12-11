-- Delaware (state autopilot, one pass), Dec 10 2026: one file. The merge comes first (town pages become 'gone' before the
-- state guide row goes in), so no guide row is skipped by pg_one_live_city. No new event pages, and no free flag changes
-- (the one card stored as free, Storybook Time at Historic Odessa, is free on its host's page).
-- German event pages also end in "-de"; every statement below names exact Delaware town paths, so none of them is touched.
-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from de/split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /delaware-events/best-christmas-activities
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/dover-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/dover-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/dover-de' AND status='live';
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/frankford-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/frankford-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/frankford-de' AND status='live';
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/greenwood-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/greenwood-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/greenwood-de' AND status='live';
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/harrington-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/harrington-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/harrington-de' AND status='live';
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/middletown-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/middletown-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/middletown-de' AND status='live';
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/newark-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/newark-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/newark-de' AND status='live';
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/seaford-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/seaford-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/seaford-de' AND status='live';
UPDATE pages SET city_path='/delaware-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/wilmington-de';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/delaware-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/wilmington-de';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/wilmington-de' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/delaware' AND status='live';
-- Delaware: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-DE/delaware','city','Delaware','US','US-DE','US-DE','delaware',39.15,-75.5);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('delaware-de','city','en','Delaware','gone','move','US-DE/delaware','christmas-events','/christmas-events/delaware-de','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('delaware-events/best-christmas-activities','city','en','Delaware','live','move','US-DE/delaware','delaware-events','/delaware-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','dashing-through-downtown-dover-parade-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','dashing-through-downtown-dover-parade-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','delaware-ballet-presents-the-nutcracker-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','delaware-ballet-presents-the-nutcracker-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','donuts-with-santa-camden-wyoming-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','donuts-with-santa-camden-wyoming-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','gift-of-lights-at-dover-motor-speedway-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','gift-of-lights-at-dover-motor-speedway-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','holiday-classics-series-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','holiday-classics-series-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','kent-county-holiday-party-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','kent-county-holiday-party-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','preschool-story-time-holiday-decorating-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','preschool-story-time-holiday-decorating-dover-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','town-of-felton-5th-annual-christmas-parade-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','town-of-felton-5th-annual-christmas-parade-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','art-factory-christmas-through-the-window-greenwood-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','art-factory-christmas-through-the-window-greenwood-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','engineer-early-pop-up-stem-harrington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','engineer-early-pop-up-stem-harrington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','merry-makers-harrington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','merry-makers-harrington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','an-american-colonial-revival-christmas-exhibit-odessa-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','an-american-colonial-revival-christmas-exhibit-odessa-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','storybook-time-at-historic-odessa-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','storybook-time-at-historic-odessa-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','zoo-lights-and-christmas-nights-townsend-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','zoo-lights-and-christmas-nights-townsend-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','winterfest-and-holiday-artisan-market-at-old-paper-mill-road-park-newark-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','winterfest-and-holiday-artisan-market-at-old-paper-mill-road-park-newark-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','a-day-in-old-new-castle-at-historic-new-castle-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','a-day-in-old-new-castle-at-historic-new-castle-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','holiday-lights-express-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','holiday-lights-express-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','holiday-magic-at-riverbright-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','holiday-magic-at-riverbright-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','holiday-magic-brunch-with-santa-at-chase-center-on-the-riverfront-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','holiday-magic-brunch-with-santa-at-chase-center-on-the-riverfront-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','holiday-nights-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','holiday-nights-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','holidays-at-hagley-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','holidays-at-hagley-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','noel-at-nemours-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','noel-at-nemours-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','pajama-storytime-the-night-before-christmas-delaware-city-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','pajama-storytime-the-night-before-christmas-delaware-city-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','the-nutcracker-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','the-nutcracker-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','yuletide-at-winterthur-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','yuletide-at-winterthur-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/delaware-events/best-christmas-activities','santa-claus-express-wilmington-de','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/delaware-de','santa-claus-express-wilmington-de','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/delaware-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-DE/delaware') AS region_rows;
