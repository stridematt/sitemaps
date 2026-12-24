# Claim: daily ended-events cleanup, Dec 21 2026 (scheduled task)

Scope: archive rows for cards whose last date is before Dec 22 (the run started late on Dec 21 Pacific, after the
UTC rollover, so cards ending Dec 21 come off too) on the 39 refreshed Christmas guides ("Done so far" in
docs/city-guide-refresh-playbook.md), then remove them from the stored posts and fix FAQ, summary, intro and
coordinates. Files: tools/archive/out/*-2026-1221.sql. Every guide had ended cards.

## Status when Chrome disconnected (Dec 22, about 08:45 UTC)

- Cards removed and saved on all 39 stored posts (176 cards; counts and free counts lowered; FAQ questions naming
  ended events dropped from the visible FAQ and FAQPage together). Every post's JSON-LD parsed and the stored audit
  showed no ended Event nodes, no ItemList stops missing a card and 0 events without coordinates.
- FAQ answers, summary box, intro and stale sentences rewritten on Chicago, Los Angeles and New York City only.
- Still to do on the other 36 guides: the faqRewrite answers (counts like "4 of the 25" and named ended events),
  summary boxes, stale sentences and card tips from audit_guide.py. Also restore from the pre-removal copy: the San
  Diego "Under an hour" train group (minus North Pole Limited), the Baltimore "In the city" train group (minus Santa's
  Streetcar), and history questions the remover dropped (San Francisco Dickens Fair start, New Orleans caroling start
  and organizer, Portland Christmas Ships start).
