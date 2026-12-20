# Claim: daily ended-events cleanup, Dec 20 2026 (scheduled task)

Scope: archive rows for cards that ended before Dec 20 on the 39 refreshed Christmas guides ("Done so far" in
docs/city-guide-refresh-playbook.md), then remove them from the stored posts and fix FAQ, summary, intro and
coordinates. Files: tools/archive/out/*-2026-1220.sql. 16 guides had ended cards; Kansas City through Detroit had none.
