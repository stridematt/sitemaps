-- Hawaii (state autopilot, one pass), Dec 10 2026: one file. The merge comes first (town pages become 'gone' before the
-- guide rows go in), so no guide row is skipped by pg_one_live_city. Hawaii has one guide, the state guide, which takes all
-- 15 town pages and /christmas-events/hawaii. No new event pages. Then the guide rows and listings, then the free flags.

-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from hi/split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /hawaii-events/best-christmas-activities
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/aiea-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/aiea-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/aiea-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ewa-beach-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ewa-beach-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ewa-beach-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/haleiwa-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/haleiwa-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/haleiwa-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hawaii-kai-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hawaii-kai-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hawaii-kai-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hilo-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hilo-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hilo-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/honolulu-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/honolulu-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/honolulu-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/kailua-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/kailua-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/kailua-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/kaneohe-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/kaneohe-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/kaneohe-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/kapolei-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/kapolei-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/kapolei-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/kauai-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/kauai-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/kauai-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/mililani-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/mililani-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/mililani-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ocean-view-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ocean-view-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ocean-view-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/pearl-city-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/pearl-city-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/pearl-city-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/waianae-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/waianae-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/waianae-hi' AND status='live';
UPDATE pages SET city_path='/hawaii-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/waipahu-hi';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/hawaii-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/waipahu-hi';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/waipahu-hi' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hawaii' AND status='live';

-- Hawaii: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-HI/hawaii','city','Hawaii','US','US-HI','US-HI','hawaii',21.4,-157.95);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('hawaii-hi','city','en','Hawaii','gone','move','US-HI/hawaii','christmas-events','/christmas-events/hawaii-hi','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('hawaii-events/best-christmas-activities','city','en','Hawaii','live','move','US-HI/hawaii','hawaii-events','/hawaii-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','aiea-christmas-parade-and-family-fun-fair-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','aiea-christmas-parade-and-family-fun-fair-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','pearlridge-express-holiday-train-rides-at-pearlridge-center-aiea-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','pearlridge-express-holiday-train-rides-at-pearlridge-center-aiea-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','photos-with-santa-at-santas-holiday-workshop-pearlridge-center-aiea-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','photos-with-santa-at-santas-holiday-workshop-pearlridge-center-aiea-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santa-claus-story-time-at-aiea-public-library-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santa-claus-story-time-at-aiea-public-library-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','ewa-beach-lions-club-christmas-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','ewa-beach-lions-club-christmas-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','thursday-night-market-christmas-edition-at-wai-kai-ewa-beach-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','thursday-night-market-christmas-edition-at-wai-kai-ewa-beach-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','haleiwa-christmas-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','haleiwa-christmas-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santa-claus-story-time-at-kahuku-and-waialua-public-libraries-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santa-claus-story-time-at-kahuku-and-waialua-public-libraries-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','surf-santa-at-haleiwa-store-lots-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','surf-santa-at-haleiwa-store-lots-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','festival-of-lights-christmas-boat-parade-at-hawaii-kai-marina-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','festival-of-lights-christmas-boat-parade-at-hawaii-kai-marina-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','kailua-village-christmas-parade-kailua-kona-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','kailua-village-christmas-parade-kailua-kona-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','elf-in-concert-with-the-hawaii-symphony-orchestra-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','elf-in-concert-with-the-hawaii-symphony-orchestra-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','holiday-happenings-at-ward-village-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','holiday-happenings-at-ward-village-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','holly-jolly-waikiki-trolley-from-prince-waikiki-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','holly-jolly-waikiki-trolley-from-prince-waikiki-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','honolulu-city-lights-city-department-tree-exhibit-and-outdoor-displays-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','honolulu-city-lights-city-department-tree-exhibit-and-outdoor-displays-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','honolulu-city-lights-opening-night-and-public-workers-electric-light-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','honolulu-city-lights-opening-night-and-public-workers-electric-light-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','moolelo-christmas-spectacular-at-sacred-hearts-academy-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','moolelo-christmas-spectacular-at-sacred-hearts-academy-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','photos-with-santa-and-holiday-hula-shows-at-ala-moana-center-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','photos-with-santa-and-holiday-hula-shows-at-ala-moana-center-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','photos-with-santa-at-battleship-missouri-memorial-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','photos-with-santa-at-battleship-missouri-memorial-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','photos-with-santa-claus-at-kahala-mall-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','photos-with-santa-claus-at-kahala-mall-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santa-claus-story-time-at-honolulu-public-libraries-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santa-claus-story-time-at-honolulu-public-libraries-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santas-secret-workshop-at-hawaii-childrens-discovery-center-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santas-secret-workshop-at-hawaii-childrens-discovery-center-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','the-nutcracker-by-sacred-hearts-academy-at-hawaii-theatre-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','the-nutcracker-by-sacred-hearts-academy-at-hawaii-theatre-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','the-nutcracker-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','the-nutcracker-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','twas-the-light-before-christmas-on-ice-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','twas-the-light-before-christmas-on-ice-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','waikiki-trolley-holiday-lights-tour-to-honolulu-city-lights-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','waikiki-trolley-holiday-lights-tour-to-honolulu-city-lights-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','weekly-holiday-performance-and-complimentary-photos-with-santa-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','weekly-holiday-performance-and-complimentary-photos-with-santa-honolulu-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santa-claus-story-time-at-waimanalo-public-library-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santa-claus-story-time-at-waimanalo-public-library-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','photos-with-santa-at-windward-mall-kaneohe-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','photos-with-santa-at-windward-mall-kaneohe-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santa-and-friends-hawaiian-wonderland-at-wetnwild-hawaii-kapolei-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santa-and-friends-hawaiian-wonderland-at-wetnwild-hawaii-kapolei-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santas-house-at-kukui-grove-lihue-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santas-house-at-kukui-grove-lihue-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','waimea-light-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','waimea-light-parade-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','christmas-on-the-avenue-in-nanakuli-waianae-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','christmas-on-the-avenue-in-nanakuli-waianae-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','kids-movie-matinee-dr-seuss-the-grinch-at-waianae-public-library-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','kids-movie-matinee-dr-seuss-the-grinch-at-waianae-public-library-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/hawaii-events/best-christmas-activities','santa-claus-story-time-at-waipahu-public-library-hi','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/hawaii-hi','santa-claus-story-time-at-waipahu-public-library-hi','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/hawaii-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-HI/hawaii') AS region_rows;

-- Hawaii, Dec 10 2026: free flags brought to the Dec 10 host recheck (recheck.json no_free). These event pages were stored as
-- free, but their hosts' pages do not say the parade is free, so the flag becomes NULL (unknown), never 0, in both editions
-- and page_detail, or the Worker puts the Free tag back (Pennsylvania and Wisconsin lessons).
UPDATE editions SET is_free=NULL WHERE season=2026 AND is_free=1 AND event_id IN (SELECT event_id FROM pages WHERE kind='event' AND slug IN ('festival-of-lights-christmas-boat-parade-at-hawaii-kai-marina-hi','haleiwa-christmas-parade-hi','waimea-light-parade-hi'));
UPDATE page_detail SET is_free=NULL WHERE is_free=1 AND slug IN ('festival-of-lights-christmas-boat-parade-at-hawaii-kai-marina-hi','haleiwa-christmas-parade-hi','waimea-light-parade-hi');
