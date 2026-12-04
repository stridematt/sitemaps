-- Aligns the database with the hub page's category headers (Dec 4 2026).
-- Each product listed under a header on /best-christmas-gifts-for-kids gets that header's search tag,
-- so searching the header's topic finds the same products the page shows. Safe to re-run.

-- Train gifts
INSERT OR IGNORE INTO gift_tags(asin,tag,weight) SELECT asin,'trains',4 FROM gift_items WHERE asin IN ('B00RMLUWGW','B09C13LBKC','B0CS7GDF28','B0G2T3FBK7','B0CS7B16WH');
-- Books
INSERT OR IGNORE INTO gift_tags(asin,tag,weight) SELECT asin,'books',4 FROM gift_items WHERE asin IN ('B0BLJG8VKL','0399240462','0062051857','0689810040','0545581605');
-- STEM and learning
INSERT OR IGNORE INTO gift_tags(asin,tag,weight) SELECT asin,'science',4 FROM gift_items WHERE asin IN ('B072QH418H','B0DXC4KFL7','B0DM9YCV8T','B00IUAAK2A','B0DSCJ9XB6');
-- Arts and crafts
INSERT OR IGNORE INTO gift_tags(asin,tag,weight) SELECT asin,'art',4 FROM gift_items WHERE asin IN ('B0F6T51TZR','B002JCS5JA','B07BF2XW1H','B086JQQHPK','B0DV5S19GQ');
-- Outdoor and active
INSERT OR IGNORE INTO gift_tags(asin,tag,weight) SELECT asin,'outdoor',4 FROM gift_items WHERE asin IN ('B0G22LGSQG','B00BPKPCGG','B00G466HBU','B099P1QTG2','B0DS6NCTJK');
-- Family games
INSERT OR IGNORE INTO gift_tags(asin,tag,weight) SELECT asin,'games',4 FROM gift_items WHERE asin IN ('B07211JJHV','B091DSN2XG','B01DY818JG','B004TAAGFQ','B07TS96J7Q');
-- Stocking stuffers
INSERT OR IGNORE INTO gift_tags(asin,tag,weight) SELECT asin,'stocking',4 FROM gift_items WHERE asin IN ('B0C352K4NJ','B0GHBKG64Q','B0G497FGT6','B0BRYH5FJ8','B0160JB7IS');
