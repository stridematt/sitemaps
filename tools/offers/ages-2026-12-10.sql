-- Dec 10 2026 (Matt: "is there anything in our picks that isn't kid friendly?"). Ages read from each listing's own
-- FareHarbor page today; the hub keeps teens-and-up listings out of its picks and out of the Little kids and Families filters.
-- Apply: npx wrangler d1 execute rally-offers --remote --file tools/offers/ages-2026-12-10.sql --yes   (repo root)
-- https://fareharbor.com/embeds/book/brooklynunpluggedtours/items/128260/  (overview: 13+, adult tickets only)
UPDATE offers SET ages = 'Ages 13 and up', updated_at = datetime('now') WHERE id = 'fareharbor:brooklynunpluggedtours:128260';
-- https://fareharbor.com/embeds/book/atlantafoodwalks/items/698033/  ("ages 6 and up with a guardian")
UPDATE offers SET ages = 'Ages 6 and up with a guardian', updated_at = datetime('now') WHERE id = 'fareharbor:atlantafoodwalks:698033';
