-- Louisiana (state autopilot, one pass), Dec 10 2026: one file. The merge comes first (town pages become 'gone' before the
-- guide rows go in), so no guide row is skipped by pg_one_live_city. New Orleans and Shreveport (city guides) take their
-- closest suburbs; the Northshore and Acadiana get region guides; the rest go to the state guide. Region keys are not town
-- slugs. Two new event pages (RTT-0099200 Noel Acadien au Village, RTT-0099201 Holiday Light Safari at the Alexandria Zoo; a
-- high block so the states built in parallel today cannot collide). Then the guide rows and listings for the two regions and
-- the state guide, then the free flags and the moved Twinkle on the Tchefuncte date.

-- Town pages and their events move to their guides (Dec 9 2026, state autopilot). Written by tools/regions/mk_merge_sql.py from la/split.json.
-- Events: city_path points at the guide; listings are copied to the guide (the town rows stay); town rows become 'gone'.
-- /louisiana-events/new-orleans/best-christmas-activities
UPDATE pages SET city_path='/louisiana-events/new-orleans/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/metairie-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/new-orleans/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/metairie-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/metairie-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/new-orleans/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/kenner-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/new-orleans/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/kenner-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/kenner-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/new-orleans/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/gretna-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/new-orleans/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/gretna-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/gretna-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/new-orleans/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/chalmette-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/new-orleans/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/chalmette-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/chalmette-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/new-orleans/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/laplace-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/new-orleans/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/laplace-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/laplace-la' AND status='live';
-- /louisiana-events/shreveport/best-christmas-activities
UPDATE pages SET city_path='/louisiana-events/shreveport/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/bossier-city-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/shreveport/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/bossier-city-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/bossier-city-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/shreveport/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/haughton-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/shreveport/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/haughton-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/haughton-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/shreveport/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/minden-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/shreveport/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/minden-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/minden-la' AND status='live';
-- /louisiana-events/northshore/best-christmas-activities
UPDATE pages SET city_path='/louisiana-events/northshore/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/slidell-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/northshore/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/slidell-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/slidell-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/northshore/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/mandeville-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/northshore/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/mandeville-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/mandeville-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/northshore/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/covington-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/northshore/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/covington-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/covington-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/northshore/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/madisonville-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/northshore/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/madisonville-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/madisonville-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/northshore/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/hammond-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/northshore/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/hammond-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/hammond-la' AND status='live';
-- /louisiana-events/acadiana/best-christmas-activities
UPDATE pages SET city_path='/louisiana-events/acadiana/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/lafayette-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/acadiana/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/lafayette-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/lafayette-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/acadiana/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/new-iberia-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/acadiana/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/new-iberia-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/new-iberia-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/acadiana/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/morgan-city-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/acadiana/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/morgan-city-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/morgan-city-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/acadiana/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/houma-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/acadiana/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/houma-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/houma-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/acadiana/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/lake-charles-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/acadiana/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/lake-charles-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/lake-charles-la' AND status='live';
-- /louisiana-events/best-christmas-activities
UPDATE pages SET city_path='/louisiana-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/natchitoches-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/natchitoches-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/natchitoches-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/monroe-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/monroe-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/monroe-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/ruston-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/ruston-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/ruston-la' AND status='live';
UPDATE pages SET city_path='/louisiana-events/best-christmas-activities' WHERE kind='event' AND city_path='/christmas-events/alexandria-la';
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) SELECT '/louisiana-events/best-christmas-activities', event_slug, first_seen, seen_at FROM page_listings WHERE city_path='/christmas-events/alexandria-la';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/alexandria-la' AND status='live';
UPDATE pages SET status='gone', seen_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE kind='city' AND path='/christmas-events/louisiana' AND status='live';

-- Dec 10 2026 (Minnesota lesson): Kenner's Magical Christmas Village had no city_path, so the town-page merge above missed it;
-- it is a card on the New Orleans guide now.
UPDATE pages SET city_path='/louisiana-events/new-orleans/best-christmas-activities' WHERE kind='event' AND slug='kenners-magical-christmas-village-la' AND city_path IS NULL;
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/new-orleans/best-christmas-activities','kenners-magical-christmas-village-la',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));

-- Slidell, Mandeville and the Northshore: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-LA/northshore','city','Slidell, Mandeville and the Northshore','US','US-LA','US-LA','northshore',30.4,-89.95);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('northshore-la','city','en','Slidell, Mandeville and the Northshore','gone','move','US-LA/northshore','christmas-events','/christmas-events/northshore-la','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('louisiana-events/northshore/best-christmas-activities','city','en','Slidell, Mandeville and the Northshore','live','move','US-LA/northshore','louisiana-events','/louisiana-events/northshore/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','christmas-at-terrabella-tree-lighting-and-holiday-marketplace-covington-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','christmas-at-terrabella-tree-lighting-and-holiday-marketplace-covington-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','christmas-in-covington-and-tree-lighting-at-covington-trailhead-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','christmas-in-covington-and-tree-lighting-at-covington-trailhead-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','covington-by-candlelight-at-covington-trailhead-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','covington-by-candlelight-at-covington-trailhead-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','nutcracker-twist-by-nola-contemporary-ballet-covington-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','nutcracker-twist-by-nola-contemporary-ballet-covington-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','a-very-merry-grinch-spectacular-at-30-by-ninety-theatre-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','a-very-merry-grinch-spectacular-at-30-by-ninety-theatre-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','christmas-past-festival-on-girod-street-in-old-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','christmas-past-festival-on-girod-street-in-old-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','holiday-of-lights-at-the-tammany-trace-in-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','holiday-of-lights-at-the-tammany-trace-in-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','santa-photos-with-abbyphoto-at-pontchartrain-yacht-club-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','santa-photos-with-abbyphoto-at-pontchartrain-yacht-club-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','a-christmas-story-the-musical-at-slidell-little-theatre-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','a-christmas-story-the-musical-at-slidell-little-theatre-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','bogalusa-annual-lighted-christmas-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','bogalusa-annual-lighted-christmas-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','christmas-spectacular-with-vince-vance-and-the-valiants-at-slidell-municipal-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','christmas-spectacular-with-vince-vance-and-the-valiants-at-slidell-municipal-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','christmas-under-the-stars-slidell-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','christmas-under-the-stars-slidell-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','jingle-and-paint-kids-christmas-paint-party-at-kj-slumbers-slidell-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','jingle-and-paint-kids-christmas-paint-party-at-kj-slumbers-slidell-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','krewe-of-kringle-golf-cart-parade-slidell-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','krewe-of-kringle-golf-cart-parade-slidell-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/northshore/best-christmas-activities','the-nutcracker-by-southern-youth-ballet-slidell-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/northshore-la','the-nutcracker-by-southern-youth-ballet-slidell-la','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/louisiana-events/northshore/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-LA/northshore') AS region_rows;

-- Lafayette and Acadiana: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-LA/acadiana','city','Lafayette and Acadiana','US','US-LA','US-LA','acadiana',30.05,-91.6);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('acadiana-la','city','en','Lafayette and Acadiana','gone','move','US-LA/acadiana','christmas-events','/christmas-events/acadiana-la','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('louisiana-events/acadiana/best-christmas-activities','city','en','Lafayette and Acadiana','live','move','US-LA/acadiana','louisiana-events','/louisiana-events/acadiana/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','christmas-with-coco-at-bayou-country-childrens-museum-thibodaux-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','christmas-with-coco-at-bayou-country-childrens-museum-thibodaux-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','golden-meadow-christmas-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','golden-meadow-christmas-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','cookie-decorating-south-regional-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','cookie-decorating-south-regional-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','cookies-and-cocoa-with-santa-at-rocknbowl-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','cookies-and-cocoa-with-santa-at-rocknbowl-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','decorate-our-tree-west-regional-library-scott-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','decorate-our-tree-west-regional-library-scott-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','do-you-want-to-build-a-snowman-east-regional-library-youngsville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','do-you-want-to-build-a-snowman-east-regional-library-youngsville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','faux-stained-glass-ornaments-west-regional-library-scott-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','faux-stained-glass-ornaments-west-regional-library-scott-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','gingerbread-house-workshop-main-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','gingerbread-house-workshop-main-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','holiday-bop-main-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','holiday-bop-main-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','merry-grinchmas-main-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','merry-grinchmas-main-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','ornament-extravaganza-west-regional-library-scott-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','ornament-extravaganza-west-regional-library-scott-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','santa-claus-is-coming-to-town-east-regional-library-youngsville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','santa-claus-is-coming-to-town-east-regional-library-youngsville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','storytime-at-milton-branch-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','storytime-at-milton-branch-library-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','santa-photos-at-prien-lake-mall-lake-charles-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','santa-photos-at-prien-lake-mall-lake-charles-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','pancakes-and-pjs-with-the-north-pole-crew-morgan-city-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','pancakes-and-pjs-with-the-north-pole-crew-morgan-city-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','patterson-christmas-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','patterson-christmas-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','very-berry-christmas-quest-new-iberia-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','very-berry-christmas-quest-new-iberia-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','rudolph-the-red-nosed-reindeer-at-berwick-civic-center-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','rudolph-the-red-nosed-reindeer-at-berwick-civic-center-la','2026-12-09','2026-12-09');
-- Noel Acadien au Village
INSERT OR IGNORE INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-la-larc-s-acadian-village-lafayette','LARC’s Acadian Village','larc s acadian village','200 Greenleaf Dr','70506',COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/lafayette'),'US-LA/acadiana'),30.17776,-92.09361);
UPDATE venues SET lat=30.17776,lng=-92.09361 WHERE norm_name='larc s acadian village' AND place_id=COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/lafayette'),'US-LA/acadiana') AND lat IS NULL;
INSERT OR IGNORE INTO events_v3(event_id,canonical_name,place_id,venue_id,status,first_seen) VALUES('RTT-0099200','Noel Acadien au Village',COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/lafayette'),'US-LA/acadiana'),(SELECT venue_id FROM venues WHERE norm_name='larc s acadian village' AND place_id=COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/lafayette'),'US-LA/acadiana')),'active','2026-12-09');
INSERT OR IGNORE INTO editions(edition_id,event_id,season,start_date,end_date,is_free,price_text,source_url,status) VALUES('RTT-0099200:2026','RTT-0099200',2026,'2026-12-11','2026-12-23',0,'$12 at the gate, $11 online, $10 in advance at area Shoprite stores','https://acadianvillage.org/','confirmed');
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-11','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-12','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-13','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-14','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-15','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-16','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-17','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-18','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-19','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-20','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-21','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-22','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099200:2026','2026-12-23','17:30','21:00',NULL);
INSERT OR IGNORE INTO pages(slug,event_id,kind,lang,title,status,origin,place_id,folder,path,city_path,added_at,seen_at,counted) VALUES('noel-acadien-au-village-lafayette-la','RTT-0099200','event','en-US','Noel Acadien au Village','live','local:us',COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/lafayette'),'US-LA/acadiana'),'christmas-events','/christmas-events/noel-acadien-au-village-lafayette-la','/louisiana-events/acadiana/best-christmas-activities',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'),1);
INSERT OR REPLACE INTO page_detail(slug,cc,city,city_slug,first_date,url,real_name,end_date,venue,street,locality,region,postal,country,organizer,organizer_url,offer_url,is_free) VALUES('noel-acadien-au-village-lafayette-la','US','Lafayette','lafayette-la','2026-12-11','https://acadianvillage.org/','Noel Acadien au Village','2026-12-23','LARC’s Acadian Village','200 Greenleaf Dr','Lafayette','LA','70506','US','LARC’s Acadian Village','https://acadianvillage.org/','https://acadianvillage.org/',0);
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/acadiana/best-christmas-activities','noel-acadien-au-village-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/acadiana-la','noel-acadien-au-village-lafayette-la','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/louisiana-events/acadiana/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-LA/acadiana') AS region_rows;

-- Louisiana: region guide rows, new events and listings (2026-12-10). Generated by tools/regions/va/mk_region_sql.py; nothing deleted.
INSERT OR IGNORE INTO places(place_id,kind,name,country_iso2,subdivision_iso,parent_id,slug,lat,lng) VALUES('US-LA/louisiana','city','Louisiana','US','US-LA','US-LA','louisiana',31.0,-92.0);
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('louisiana-la','city','en','Louisiana','gone','move','US-LA/louisiana','christmas-events','/christmas-events/louisiana-la','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO pages(slug,kind,lang,title,status,origin,place_id,folder,path,role,added_at,seen_at) VALUES('louisiana-events/best-christmas-activities','city','en','Louisiana','live','move','US-LA/louisiana','louisiana-events','/louisiana-events/best-christmas-activities','main',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','coca-cola-christmas-truck-night-monroe-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','coca-cola-christmas-truck-night-monroe-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','tinsel-tea-at-the-hotel-monroe-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','tinsel-tea-at-the-hotel-monroe-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','cane-river-kids-christmas-village-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','cane-river-kids-christmas-village-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','christmas-season-fireworks-over-cane-river-lake-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','christmas-season-fireworks-over-cane-river-lake-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','cookies-with-santa-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','cookies-with-santa-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','holiday-kids-fest-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','holiday-kids-fest-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','lighted-boat-parade-on-cane-river-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','lighted-boat-parade-on-cane-river-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','many-christmas-parade-and-festival-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','many-christmas-parade-and-festival-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','natchitoches-christmas-festival-of-lights-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','natchitoches-christmas-festival-of-lights-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','santa-claus-house-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','santa-claus-house-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','artificial-ice-skating-at-ruston-sports-complex-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','artificial-ice-skating-at-ruston-sports-complex-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','christmas-cookie-crawl-in-downtown-ruston-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','christmas-cookie-crawl-in-downtown-ruston-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','lincoln-lights-up-the-pines-at-lincoln-parish-park-ruston-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','timber-ridge-old-fashioned-christmas-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','timber-ridge-old-fashioned-christmas-natchitoches-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','louisiana-lights-baton-rouge-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','louisiana-lights-baton-rouge-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','skating-on-the-river-baton-rouge-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','skating-on-the-river-baton-rouge-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','zoo-lights-baton-rouge-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','zoo-lights-baton-rouge-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','celebration-in-the-oaks-new-orleans-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','celebration-in-the-oaks-new-orleans-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','holidays-at-audubon-zoo-papa-noel-new-orleans-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','holidays-at-audubon-zoo-papa-noel-new-orleans-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','nola-christmasfest-new-orleans-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','nola-christmasfest-new-orleans-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','believe-lights-the-night-at-shreveport-aquarium-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','believe-lights-the-night-at-shreveport-aquarium-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','christmas-in-roseland-at-the-american-rose-center-shreveport-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','christmas-in-roseland-at-the-american-rose-center-shreveport-la','2026-12-09','2026-12-09');
-- Holiday Light Safari at the Alexandria Zoo
INSERT OR IGNORE INTO venues(venue_id,name,norm_name,street,postal,place_id,lat,lng) VALUES('VEN-la-alexandria-zoological-park-alexandria','Alexandria Zoological Park','alexandria zoological park','3016 Masonic Dr','71301',COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/alexandria'),'US-LA/louisiana'),31.28802,-92.45884);
UPDATE venues SET lat=31.28802,lng=-92.45884 WHERE norm_name='alexandria zoological park' AND place_id=COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/alexandria'),'US-LA/louisiana') AND lat IS NULL;
INSERT OR IGNORE INTO events_v3(event_id,canonical_name,place_id,venue_id,status,first_seen) VALUES('RTT-0099201','Holiday Light Safari at the Alexandria Zoo',COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/alexandria'),'US-LA/louisiana'),(SELECT venue_id FROM venues WHERE norm_name='alexandria zoological park' AND place_id=COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/alexandria'),'US-LA/louisiana')),'active','2026-12-09');
INSERT OR IGNORE INTO editions(edition_id,event_id,season,start_date,end_date,is_free,price_text,source_url,status) VALUES('RTT-0099201:2026','RTT-0099201',2026,'2026-12-11','2026-12-26',0,'$10 a person, ages 2 and up','https://www.thealexandriazoo.com/holidaylightsafari.html','confirmed');
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-11','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-12','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-18','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-19','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-21','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-22','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-23','17:30','21:00',NULL);
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0099201:2026','2026-12-26','17:30','21:00',NULL);
INSERT OR IGNORE INTO pages(slug,event_id,kind,lang,title,status,origin,place_id,folder,path,city_path,added_at,seen_at,counted) VALUES('holiday-light-safari-at-the-alexandria-zoo-la','RTT-0099201','event','en-US','Holiday Light Safari at the Alexandria Zoo','live','local:us',COALESCE((SELECT place_id FROM places WHERE place_id='US-LA/alexandria'),'US-LA/louisiana'),'christmas-events','/christmas-events/holiday-light-safari-at-the-alexandria-zoo-la','/louisiana-events/best-christmas-activities',strftime('%Y-%m-%dT%H:%M:%fZ','now'),strftime('%Y-%m-%dT%H:%M:%fZ','now'),1);
INSERT OR REPLACE INTO page_detail(slug,cc,city,city_slug,first_date,url,real_name,end_date,venue,street,locality,region,postal,country,organizer,organizer_url,offer_url,is_free) VALUES('holiday-light-safari-at-the-alexandria-zoo-la','US','Alexandria','alexandria-la','2026-12-11','https://www.thealexandriazoo.com/holidaylightsafari.html','Holiday Light Safari at the Alexandria Zoo','2026-12-26','Alexandria Zoological Park','3016 Masonic Dr','Alexandria','LA','71301','US','Alexandria Zoo','https://www.thealexandriazoo.com/holidaylightsafari.html','https://www.thealexandriazoo.com/holidaylightsafari.html',0);
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','holiday-light-safari-at-the-alexandria-zoo-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','holiday-light-safari-at-the-alexandria-zoo-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','noel-acadien-au-village-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','noel-acadien-au-village-lafayette-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','golden-meadow-christmas-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','golden-meadow-christmas-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','christmas-past-festival-on-girod-street-in-old-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','christmas-past-festival-on-girod-street-in-old-mandeville-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','kenners-magical-christmas-village-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','kenners-magical-christmas-village-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/louisiana-events/best-christmas-activities','reindeer-trails-christmas-light-park-in-greenwood-la','2026-12-09','2026-12-09');
INSERT OR IGNORE INTO page_listings(city_path,event_slug,first_seen,seen_at) VALUES('/christmas-events/louisiana-la','reindeer-trails-christmas-light-park-in-greenwood-la','2026-12-09','2026-12-09');
SELECT (SELECT COUNT(*) FROM page_listings WHERE city_path='/louisiana-events/best-christmas-activities') AS listed, (SELECT COUNT(*) FROM pages WHERE place_id='US-LA/louisiana') AS region_rows;

-- Louisiana, Dec 10 2026: free flags brought to the Dec 10 host recheck (recheck.json no_free) and to the cards. These event
-- pages were stored as free, but their hosts' pages no longer say free, so the flag becomes NULL (unknown), never 0, in both
-- editions and page_detail, or the Worker puts the Free tag back (Pennsylvania and Wisconsin lessons).
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='harahan-crafts-for-kids-holiday-beading-ornaments-activity-la');
UPDATE page_detail SET is_free=NULL WHERE slug='harahan-crafts-for-kids-holiday-beading-ornaments-activity-la';
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='kitchen-kids-christmas-gumbo-cookie-party-terrytown-la');
UPDATE page_detail SET is_free=NULL WHERE slug='kitchen-kids-christmas-gumbo-cookie-party-terrytown-la';
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='christmas-past-festival-on-girod-street-in-old-mandeville-la');
UPDATE page_detail SET is_free=NULL WHERE slug='christmas-past-festival-on-girod-street-in-old-mandeville-la';
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='bogalusa-annual-lighted-christmas-parade-la');
UPDATE page_detail SET is_free=NULL WHERE slug='bogalusa-annual-lighted-christmas-parade-la';
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='golden-meadow-christmas-boat-parade-la');
UPDATE page_detail SET is_free=NULL WHERE slug='golden-meadow-christmas-boat-parade-la';
UPDATE editions SET is_free=NULL WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='patterson-christmas-parade-la');
UPDATE page_detail SET is_free=NULL WHERE slug='patterson-christmas-parade-la';
-- Dec 10 2026 (hosts' own pages): the Holiday of Lights (St. Tammany Parish: "the annual free event") and Twinkle on the
-- Tchefuncte (Visit The Northshore: "Price: Free") are free, and so is the Berwick Rudolph evening (Cajun Coast calendar: "Free to attend").
UPDATE editions SET is_free=1 WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='holiday-of-lights-at-the-tammany-trace-in-mandeville-la');
UPDATE page_detail SET is_free=1 WHERE slug='holiday-of-lights-at-the-tammany-trace-in-mandeville-la';
UPDATE editions SET is_free=1 WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la');
UPDATE page_detail SET is_free=1 WHERE slug='merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la';
UPDATE editions SET is_free=1 WHERE season=2026 AND event_id=(SELECT event_id FROM pages WHERE slug='rudolph-the-red-nosed-reindeer-at-berwick-civic-center-la');
UPDATE page_detail SET is_free=1 WHERE slug='rudolph-the-red-nosed-reindeer-at-berwick-civic-center-la';
-- Dec 10 2026: Twinkle on the Tchefuncte moved from December 12 to Saturday, December 19, 2026, 5 to 8 pm (Visit The Northshore).
UPDATE editions SET start_date='2026-12-19', end_date='2026-12-19' WHERE edition_id='RTT-0028871:2026';
UPDATE page_detail SET first_date='2026-12-19', end_date='2026-12-19' WHERE slug='merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la';
INSERT OR IGNORE INTO occurrences(edition_id,date,start_time,end_time,note) VALUES('RTT-0028871:2026','2026-12-19','17:00','20:00','');
