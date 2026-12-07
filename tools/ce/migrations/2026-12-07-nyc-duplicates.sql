-- Run once on the live D1 (rally-events), AFTER loading tools/ce/out/new-york-ny.sql. Safe to re-run.
-- 1. An older Plymouth Church row (id plymouth-church-new-york-ny, no page) still carried verified copies of Plymouth's times.
--    The church is plymouth-church-brooklyn-ny. The old row is hidden and its times unverified.
UPDATE ce_churches SET status = 'hidden' WHERE church_id = 'plymouth-church-new-york-ny';
UPDATE ce_services SET verified = 0 WHERE church_id = 'plymouth-church-new-york-ny';
-- 2. One Brooklyn parish had two rows and two pages. The long id is hidden (its page 301-redirects to the short one).
UPDATE ce_churches SET status = 'hidden' WHERE church_id = 'saint-augustine-saint-francis-xavier-roman-catholic-church-brooklyn-ny';
-- 3. The parish now has verified 2026 times: its page moves to the database-built design like the other NYC churches.
UPDATE ce_churches SET design = 'edge1' WHERE church_id = 'saint-augustine-saint-francis-xavier-brooklyn-ny';
