-- Iowa (state autopilot, one pass), Dec 10 2026: one file. The merge comes first (town pages become 'gone' before the
-- region guide rows go in), so no guide row is skipped by pg_one_live_city. Region keys are not town slugs. No new event pages.
-- Then the guide rows and listings for the two region guides and the state guide, then one live event page that had no town
-- page (city_path NULL) joins the Des Moines guide that carries its card, then the free flags.
-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /iowa-events/des-moines/best-christmas-activities
UPDATE pages SET city_path='/iowa-events/des-moines/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ankeny-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/des-moines/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ankeny-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ankeny-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/des-moines/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/altoona-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/des-moines/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/altoona-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/altoona-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/des-moines/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/johnston-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/des-moines/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/johnston-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/johnston-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/des-moines/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/waukee-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/des-moines/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/waukee-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/waukee-ia' AND status='live';
-- /iowa-events/quad-cities/best-christmas-activities
UPDATE pages SET city_path='/iowa-events/quad-cities/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/davenport-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/quad-cities/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/davenport-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/davenport-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/quad-cities/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/bettendorf-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/quad-cities/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/bettendorf-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/bettendorf-ia' AND status='live';
-- /iowa-events/cedar-rapids-iowa-city/best-christmas-activities
UPDATE pages SET city_path='/iowa-events/cedar-rapids-iowa-city/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/cedar-rapids-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/cedar-rapids-iowa-city/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/cedar-rapids-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/cedar-rapids-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/cedar-rapids-iowa-city/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/iowa-city-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/cedar-rapids-iowa-city/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/iowa-city-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/iowa-city-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/cedar-rapids-iowa-city/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/amana-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/cedar-rapids-iowa-city/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/amana-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/amana-ia' AND status='live';
-- /iowa-events/best-christmas-activities
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/dubuque-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/dubuque-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/dubuque-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ames-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ames-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ames-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/cedar-falls-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/cedar-falls-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/cedar-falls-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/waterloo-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/waterloo-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/waterloo-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/council-bluffs-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/council-bluffs-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/council-bluffs-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/sioux-city-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/sioux-city-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/sioux-city-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/newton-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/newton-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/newton-ia' AND status='live';
UPDATE pages SET city_path='/iowa-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ottumwa-ia';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/iowa-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ottumwa-ia';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ottumwa-ia' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/iowa' AND status='live';
-- Davenport and the Quad Cities: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-IA/quad-cities','city','Davenport and the Quad Cities','US','US-IA','US-IA','quad-cities',41.54,-90.53);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('quad-cities-ia','city','en','Davenport and the Quad Cities','gone','move','US-IA/quad-cities','christmas-events','/christmas-events/quad-cities-ia','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('iowa-events/quad-cities/best-christmas-activities','city','en','Davenport and the Quad Cities','live','move','US-IA/quad-cities','iowa-events','/iowa-events/quad-cities/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','breakfast-with-santa-at-the-landing-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','breakfast-with-santa-at-the-landing-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','holiday-jammie-jam-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','holiday-jammie-jam-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','nostalgic-holiday-displays-and-train-mountain-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','nostalgic-holiday-displays-and-train-mountain-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','christmas-at-the-movies-rock-island-il','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','christmas-at-the-movies-rock-island-il','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','christmas-crafts-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','christmas-crafts-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','fejervary-holiday-lights-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','fejervary-holiday-lights-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','new-years-eve-eve-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','new-years-eve-eve-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','noon-years-eve-glow-skate-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','noon-years-eve-glow-skate-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','skate-with-santa-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','skate-with-santa-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','teen-movie-and-craft-home-alone-and-gingerbread-houses-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','teen-movie-and-craft-home-alone-and-gingerbread-houses-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','the-polar-express-pajama-party-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','the-polar-express-pajama-party-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/quad-cities/best-christmas-activities','letters-to-the-north-pole-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/quad-cities-ia','letters-to-the-north-pole-davenport-ia','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/iowa-events/quad-cities/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-IA/quad-cities') AS region_rows;
-- Cedar Rapids and Iowa City: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-IA/cedar-rapids-iowa-city','city','Cedar Rapids and Iowa City','US','US-IA','US-IA','cedar-rapids-iowa-city',41.83,-91.62);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('cedar-rapids-iowa-city-ia','city','en','Cedar Rapids and Iowa City','gone','move','US-IA/cedar-rapids-iowa-city','christmas-events','/christmas-events/cedar-rapids-iowa-city-ia','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('iowa-events/cedar-rapids-iowa-city/best-christmas-activities','city','en','Cedar Rapids and Iowa City','live','move','US-IA/cedar-rapids-iowa-city','iowa-events','/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','25th-annual-cedar-rapids-area-merry-tubachristmas-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','25th-annual-cedar-rapids-area-merry-tubachristmas-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','a-christmas-carol-at-theatre-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','a-christmas-carol-at-theatre-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','francis-marion-intermediate-school-carolers-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','francis-marion-intermediate-school-carolers-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','holiday-nights-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','holiday-nights-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','new-years-family-story-time-and-craft-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','new-years-family-story-time-and-craft-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','santas-holiday-photo-experience-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','santas-holiday-photo-experience-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','skate-with-santa-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','skate-with-santa-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','breakfast-with-santa-at-hyatt-regency-coralville-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','breakfast-with-santa-at-hyatt-regency-coralville-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','jingle-all-the-way-iowa-city-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','jingle-all-the-way-iowa-city-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','rex-a-dinosaurs-story-iowa-city-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','rex-a-dinosaurs-story-iowa-city-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','the-muppet-christmas-carol-iowa-city-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','the-muppet-christmas-carol-iowa-city-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/cedar-rapids-iowa-city/best-christmas-activities','christmas-in-his-light-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/cedar-rapids-iowa-city-ia','christmas-in-his-light-cedar-rapids-ia','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/iowa-events/cedar-rapids-iowa-city/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-IA/cedar-rapids-iowa-city') AS region_rows;
-- Iowa: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-IA/iowa','city','Iowa','US','US-IA','US-IA','iowa',42.0,-93.5);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('iowa-ia','city','en','Iowa','gone','move','US-IA/iowa','christmas-events','/christmas-events/iowa-ia','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('iowa-events/best-christmas-activities','city','en','Iowa','live','move','US-IA/iowa','iowa-events','/iowa-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','baby-its-cold-outside-cedar-falls-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','baby-its-cold-outside-cedar-falls-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','reindeer-games-cedar-falls-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','reindeer-games-cedar-falls-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','a-nutcracker-storytime-at-firefly-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','a-nutcracker-storytime-at-firefly-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','free-community-christmas-party-at-js-coffee-and-donuts-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','free-community-christmas-party-at-js-coffee-and-donuts-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','pace-childrens-choir-winter-concert-at-the-hoff-center-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','pace-childrens-choir-winter-concert-at-the-hoff-center-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','santa-and-mrs-claus-jump-event-at-the-hub-trampoline-park-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','santa-and-mrs-claus-jump-event-at-the-hub-trampoline-park-council-bluffs-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','syrup-with-santa-at-crescent-hill-at-hitchcock-honey-creek-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','syrup-with-santa-at-crescent-hill-at-hitchcock-honey-creek-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','a-christmas-carol-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','a-christmas-carol-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','candy-houses-holy-cross-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','candy-houses-holy-cross-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','dcld-kids-ornament-extravaganza-asbury-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','dcld-kids-ornament-extravaganza-asbury-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','dcld-kids-ornament-extravaganza-peosta-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','dcld-kids-ornament-extravaganza-peosta-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','december-holiday-scavenger-hunt-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','december-holiday-scavenger-hunt-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','santa-photos-at-kennedy-mall-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','santa-photos-at-kennedy-mall-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','the-nutcracker-symphony-of-lights-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','the-nutcracker-symphony-of-lights-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','the-polar-express-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','the-polar-express-dubuque-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','nostalgic-holiday-displays-and-train-mountain-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','nostalgic-holiday-displays-and-train-mountain-bettendorf-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','fejervary-holiday-lights-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','fejervary-holiday-lights-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','the-polar-express-pajama-party-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','the-polar-express-pajama-party-davenport-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','holiday-nights-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','holiday-nights-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','christmas-in-his-light-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','christmas-in-his-light-cedar-rapids-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/best-christmas-activities','breakfast-with-santa-at-hyatt-regency-coralville-ia','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/iowa-ia','breakfast-with-santa-at-hyatt-regency-coralville-ia','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/iowa-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-IA/iowa') AS region_rows;
-- Iowa, Dec 10 2026: a live event page with no town page (city_path NULL) joins the guide that carries its card.
UPDATE pages SET city_path='/iowa-events/des-moines/best-christmas-activities' WHERE kind='event' AND slug='noon-years-eve-party-west-des-moines-ia' AND city_path IS NULL;
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/iowa-events/des-moines/best-christmas-activities','noon-years-eve-party-west-des-moines-ia','2026-12-10','2026-12-10');
-- Iowa, Dec 10 2026: free flags brought to the cards (tools/regions/ia/recheck.json and the hosts' pages). The Worker reads
-- page_detail.is_free (Wisconsin lesson) and the editions row feeds the counts, so both change. A card that lists no price but was
-- stored as free becomes NULL (unknown), never 0: Coffee with a Cop and Santa (the City of Johnston's page names no price) and the
-- Carnegie-Stout December Holiday Scavenger Hunt (the library's page names no price).
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='coffee-with-a-cop-and-santa-johnston-ia') AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='coffee-with-a-cop-and-santa-johnston-ia' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='december-holiday-scavenger-hunt-dubuque-ia') AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='december-holiday-scavenger-hunt-dubuque-ia' AND is_free=1;
