-- Wisconsin pass 1 follow-up (Dec 10 2026). The Dec 9 recheck found four hosts that no longer say free (recheck.json no_free).
-- wi-pass1.sql set their editions.is_free to NULL, but the Worker's card check reads the events view, whose is_free comes
-- from page_detail.is_free, so the live guides still showed a Free tag on these cards (Madison 7 free instead of 5, Green Bay
-- 7 instead of 6). This sets page_detail.is_free to NULL (unknown), never 0. Nothing deleted.
UPDATE page_detail SET is_free=NULL WHERE slug='neenah-menasha-fire-rescue-santa-neighborhood-routes-in-neenah-and-menasha-wi' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='pop-up-pajama-puppet-theater-performance-madison-wi' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='santa-at-fire-station-1-fitchburg-wi' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='santa-storytime-at-the-delafield-common-council-chambers-wi' AND is_free=1;
