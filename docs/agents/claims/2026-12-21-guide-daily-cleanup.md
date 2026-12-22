# Claim: daily ended-events cleanup, Dec 21 2026 (scheduled task)

Scope: archive rows for cards whose last date is before Dec 22 (the run started late on Dec 21 Pacific, after the
UTC rollover, so cards ending Dec 21 come off too) on the 39 refreshed Christmas guides ("Done so far" in
docs/city-guide-refresh-playbook.md), then remove them from the stored posts and fix FAQ, summary, intro and
coordinates. Files: tools/archive/out/*-2026-1221.sql. Every guide had ended cards.
