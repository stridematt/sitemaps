# Claim: flagship guide memory and speed (Los Angeles first)
- Agent/session: perf agent working beside the event pages and Worker-wide memory agent
- Branch: perf/flagship-guide-memory
- Started: 2026-12-13 11:30 PM Pacific
- Scope: the flagship city and state guides and their this-weekend pages (heal, pool counts, link rewrites, warm cron)
- Files I will change: worker/src/index.js (movePast, runHealer0, guardedLinks, redirectLinks, wkPoolCountsLoad, warmWeekend, guideLive, data refresh), worker/src/trains.js (trRefresh), new tests in worker/test/
- Files I will regenerate: none
- Status: working
