# Claim: flagship guide memory and speed (Los Angeles first)
- Agent/session: perf agent working beside the event pages and Worker-wide memory agent
- Branch: perf/flagship-guide-memory
- Started: 2026-12-13 11:30 PM Pacific
- Scope: the flagship city and state guides and their this-weekend pages (heal, pool counts, link rewrites, warm cron)
- Files I will change: worker/src/index.js (runHealer0, addMultiDates, data refresh signatures, warmWeekend, flagship hooks), worker/src/trains.js (trRefresh), worker/src/heroperf.js (new), worker/test/flagshipmem.test.mjs (new), .github/workflows/worker.yml (test list)
- Files I will regenerate: none
- Status: done (this PR)
