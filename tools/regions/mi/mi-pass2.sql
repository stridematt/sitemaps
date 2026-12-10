-- Michigan pass 2 (state autopilot), Dec 10 2026: one file. The merge comes first (town pages become 'gone' before the state guide
-- row goes in), so the guide row is not skipped by pg_one_live_city. The guide key ('michigan') is not a town slug. No new event pages.
-- Then the pass 1 town pages that came back live, the event pages to repoint, the state guide's place, move rows and listings
-- (tools/regions/va/mk_region_sql.py), then the free flags from the host recheck. Nothing deleted.
-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from mi/p2/split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /michigan-events/grand-rapids/best-christmas-activities
UPDATE pages SET city_path='/michigan-events/grand-rapids/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/allendale-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/grand-rapids/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/allendale-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/allendale-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/grand-rapids/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/wyoming-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/grand-rapids/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/wyoming-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/wyoming-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/grand-rapids/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/holland-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/grand-rapids/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/holland-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/holland-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/grand-rapids/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/muskegon-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/grand-rapids/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/muskegon-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/muskegon-mi' AND status='live';
-- /michigan-events/best-christmas-activities
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ann-arbor-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ann-arbor-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ann-arbor-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ypsilanti-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ypsilanti-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ypsilanti-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/howell-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/howell-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/howell-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/brighton-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/brighton-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/brighton-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hartland-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hartland-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hartland-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/battle-creek-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/battle-creek-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/battle-creek-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/kalamazoo-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/kalamazoo-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/kalamazoo-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/portage-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/portage-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/portage-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/flint-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/flint-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/flint-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/fenton-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/fenton-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/fenton-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/corunna-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/corunna-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/corunna-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/midland-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/midland-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/midland-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/monroe-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/monroe-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/monroe-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/port-huron-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/port-huron-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/port-huron-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/clinton-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/clinton-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/clinton-mi' AND status='live';
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/byron-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/michigan-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/byron-mi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/byron-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/michigan' AND status='live';
-- Pass 1 (mi-pass1.sql) made these metro Detroit town pages 'gone'; on Dec 10 at 20:17 UTC they were live again (no events left on them).
-- Their redirects are already in guardMerge (pass 1 block), so they go back to 'gone'.
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/chesterfield-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/eastpointe-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/harrison-township-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/macomb-township-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/romulus-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/shelby-township-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/southfield-mi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/st-clair-shores-mi' AND status='live';
-- Christmas at Everett's Gardens is in Byron Center, a Grand Rapids suburb, though its page sat on the Byron (Shiawassee County) town page.
UPDATE pages SET city_path='/michigan-events/grand-rapids/best-christmas-activities' WHERE kind='event' AND slug='christmas-at-everetts-gardens-in-byron-center-mi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/grand-rapids/best-christmas-activities','christmas-at-everetts-gardens-in-byron-center-mi','2026-12-10','2026-12-10');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/grand-rapids/best-christmas-activities','letters-to-santa-mailbox-in-hackley-park-muskegon-mi','2026-12-10','2026-12-10');
-- Live event pages with no town (the Minnesota lesson): each points at the guide for its place.
UPDATE pages SET city_path='/michigan-events/best-christmas-activities' WHERE kind='event' AND slug='santa-express-at-the-southern-michigan-railroad-clinton-mi' AND city_path IS NULL;
UPDATE pages SET city_path='/michigan-events/lansing/best-christmas-activities' WHERE kind='event' AND slug='winter-wonder-llama-rama-lansing-mi' AND city_path IS NULL;
UPDATE pages SET city_path='/michigan-events/oakland-macomb/best-christmas-activities' WHERE kind='event' AND slug='wild-lights-royal-oak-mi' AND city_path IS NULL;
-- Michigan: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-MI/michigan','city','Michigan','US','US-MI','US-MI','michigan',42.75,-84.6);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('michigan-mi','city','en','Michigan','gone','move','US-MI/michigan','christmas-events','/christmas-events/michigan-mi','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('michigan-events/best-christmas-activities','city','en','Michigan','live','move','US-MI/michigan','michigan-events','/michigan-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','battle-creek-symphony-a-christmas-carol-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','battle-creek-symphony-a-christmas-carol-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','battle-creek-winter-wanderland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','battle-creek-winter-wanderland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','family-new-years-eve-party-at-gilmore-winter-wonderland-hickory-corners-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','family-new-years-eve-party-at-gilmore-winter-wonderland-hickory-corners-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','merry-mile-drive-through-lights-marshall-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','merry-mile-drive-through-lights-marshall-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','mommy-and-me-cookie-class-at-turkeyville-marshall-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','mommy-and-me-cookie-class-at-turkeyville-marshall-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','tinsel-toes-5k-family-fun-run-battle-creek-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','tinsel-toes-5k-family-fun-run-battle-creek-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','lifesize-gingerbread-decorating-at-brighton-district-library-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','lifesize-gingerbread-decorating-at-brighton-district-library-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','christmas-tree-painting-byron-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','christmas-tree-painting-byron-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','christmas-train-to-santa-at-spicer-orchards-fenton-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','christmas-train-to-santa-at-spicer-orchards-fenton-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','breakfast-with-santa-at-the-bavarian-inn-lodge-frankenmuth-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','breakfast-with-santa-at-the-bavarian-inn-lodge-frankenmuth-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','christmas-at-crossroads-holiday-magic-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','christmas-at-crossroads-holiday-magic-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','cosmic-christmas-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','cosmic-christmas-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','holiday-pops-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','holiday-pops-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','hot-cocoa-with-santa-at-lafontaine-lincoln-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','hot-cocoa-with-santa-at-lafontaine-lincoln-flint-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','an-old-fashioned-christmas-hartland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','an-old-fashioned-christmas-hartland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','gingerbread-person-contest-hartland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','gingerbread-person-contest-hartland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','childrens-christmas-concert-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','childrens-christmas-concert-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','family-christmas-crafts-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','family-christmas-crafts-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','family-puppet-show-the-christmas-goose-is-loose-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','family-puppet-show-the-christmas-goose-is-loose-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','santa-visits-at-legendary-acres-hobby-farm-and-animal-rescue-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','santa-visits-at-legendary-acres-hobby-farm-and-animal-rescue-howell-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','breakfast-with-santa-at-the-morning-dish-kalamazoo-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','breakfast-with-santa-at-the-morning-dish-kalamazoo-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','saturday-story-time-goodbye-autumn-hello-winter-kalamazoo-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','saturday-story-time-goodbye-autumn-hello-winter-kalamazoo-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','visit-santa-richland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','visit-santa-richland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','monroe-holiday-tree-walk-at-river-raisin-veterans-park-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','monroe-holiday-tree-walk-at-river-raisin-veterans-park-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','photos-with-santa-and-mrs-claus-portage-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','photos-with-santa-and-mrs-claus-portage-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','winter-wonderland-at-gilmore-car-museum-hickory-corners-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','winter-wonderland-at-gilmore-car-museum-hickory-corners-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','wonderland-of-lights-lansing-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','wonderland-of-lights-lansing-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','christmas-lite-show-drive-thru-comstock-park-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','christmas-lite-show-drive-thru-comstock-park-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','walk-through-the-lights-richland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','walk-through-the-lights-richland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','the-big-bright-light-show-rochester-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','the-big-bright-light-show-rochester-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','wild-lights-at-the-detroit-zoo-royal-oak-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','wild-lights-at-the-detroit-zoo-royal-oak-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','holiday-nights-in-greenfield-village-dearborn-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','holiday-nights-in-greenfield-village-dearborn-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/michigan-events/best-christmas-activities','wayne-county-lightfest-westland-mi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/michigan-mi','wayne-county-lightfest-westland-mi','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/michigan-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-MI/michigan') AS region_rows;
-- Michigan free flags brought to the Dec 10 host recheck (p2/recheck.json no_free): stored as free, but the hosts no longer say free.
-- NULL (unknown), never 0; editions and page_detail both (the Pennsylvania and Wisconsin lessons). Every other non-free card was compared
-- with editions.is_free and page_detail.is_free (the Michigan pass 1 lesson); none other was 1.
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='hot-cocoa-with-santa-at-lafontaine-lincoln-flint-mi');
UPDATE page_detail SET is_free=NULL WHERE slug='hot-cocoa-with-santa-at-lafontaine-lincoln-flint-mi';
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='christmas-tree-painting-byron-mi');
UPDATE page_detail SET is_free=NULL WHERE slug='christmas-tree-painting-byron-mi';
