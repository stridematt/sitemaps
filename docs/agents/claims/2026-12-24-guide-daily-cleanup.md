# Claim: daily ended-events cleanup, Dec 24 2026 (scheduled task)

Scope: archive rows for cards whose last date is before Dec 24 on the 39 refreshed Christmas guides ("Done so far" in
docs/city-guide-refresh-playbook.md), then remove them from the stored posts and fix FAQ, summary, intro and
coordinates. No cleanup ran on Dec 22 or 23, so this covered cards that ended Dec 21 to 23 too.

## Status (Dec 24, about 20:15 UTC, when Chrome disconnected)

- Archive: PR #1556 (112 cards on 34 guides), merged and loaded by Matt.
- Cards removed and saved on all 34 stored posts with the remover (counts and free counts lowered, FAQ questions
  naming ended events dropped from the visible FAQ and FAQPage together; kept on purpose: Seattle "When did the
  Seattle Christmas Ship Festival start?" and Akron's "Under an hour" train group). Stored audit after removal: 0
  ended Event nodes, 0 stops missing a card, 0 events without coordinates, page location geo on all 39 guides.
- NOT YET APPLIED: the prose fixes (FAQ answers, summary boxes, intros, day plans, card text, plus the Dec 21
  backlog) for all 39 guides, as edit ops in `tools/guides/ops-2026-1224/<slug>.json`. Each was simulated with
  `python3 tools/guides/apply_ops.py PAGE.html OPS.json OUT.html` against the stored page fetched at 19:50 UTC:
  0 errors, then `audit_guide.py --today 2026-12-24` clean apart from true past tense history and the
  "We rechecked" line. To apply: port of apply_ops.py in the admin tab (`window.__applyOps`), load the post, apply,
  check cards unchanged and JSON-LD parses, back up to IndexedDB, PUT. Re-simulate first if a post changed since.
