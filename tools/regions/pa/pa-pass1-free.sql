-- Pennsylvania pass 1, Dec 9 2026: free flags brought to the Dec 9 host recheck (tools/regions/pa/recheck.json, no_free).
-- These eight event pages were stored as free, but their hosts' pages no longer say free and list no price, so the flag becomes
-- NULL (unknown), never 0. The Worker reads editions.is_free and was adding a Free tag to their guide cards. Nothing deleted.
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0029338:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='caroling-in-downtown-west-chester-pa' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0013109:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='elf-on-shelf-and-winter-paintings-art-with-crafts-paoli-pa' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0013104:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='holiday-storytime-with-local-author-lydia-cohen-kennett-square-pa' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0012988:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='jim-thorpes-olde-time-christmas-pa' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0013121:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='lolly-hopwood-kids-winter-concert-southampton-pa' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0012984:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='mr-bens-holiday-sing-along-jamboree-bethlehem-pa' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0012981:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='reindeer-ornament-craft-bethlehem-pa' AND is_free=1;
UPDATE editions SET is_free=NULL WHERE edition_id='RTT-0013044:2026' AND is_free=1;
UPDATE page_detail SET is_free=NULL WHERE slug='santa-house-at-railroad-plaza-lansdale-pa' AND is_free=1;
