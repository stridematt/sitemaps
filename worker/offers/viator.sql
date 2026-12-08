-- Dec 7 2026: Viator as a second seller (src/viator.js). Run once:
--   cd ~/sitemaps && npx wrangler d1 execute rally-offers --remote --file worker/offers/viator.sql
ALTER TABLE offers ADD COLUMN url TEXT;
INSERT OR IGNORE INTO providers (id, name, aff_id) VALUES ('viator', 'Viator', 'P00336553');
