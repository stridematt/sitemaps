# Claim: daily ended-events cleanup, Dec 24 2026 (scheduled task)

Scope: archive rows for cards whose last date is before Dec 24 on the 39 refreshed Christmas guides ("Done so far" in
docs/city-guide-refresh-playbook.md), then remove them from the stored posts and fix FAQ, summary, intro and
coordinates. No cleanup ran on Dec 22 or 23, so this covers cards that ended Dec 21 to 23 as well.
Files: tools/archive/out/*-2026-1224.sql (34 guides; San Jose, Boston, Milwaukee, Albuquerque and Waukegan had none).
