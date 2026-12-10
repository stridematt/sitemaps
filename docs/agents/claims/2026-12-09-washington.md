# Claim: Washington state guides (state autopilot)
- Agent/session: https://claude.ai/code/session_01Y5NcmNn3tuF9ieGKXty1bL
- Branch: wa/pass1-state (worktree /home/claude/sitemaps-wa)
- Started: 2026-12-09, Pacific
- Scope: Washington State (not Washington DC). Region guides, existing WA city flagships' new cards, the state guide
  /washington-events/best-christmas-activities with its pool weekend page, and the /christmas-events/washington merge.
  Vancouver WA is coordinated by name only with the Oregon agent's split.
- Files I will change: tools/regions/wa/*, docs/washington-regions.md, docs/weekend-cities/*-wa.md,
  worker/src/wk-cities/*-wa.js, worker/test/wk-city-*-wa.test.mjs, worker/test/waredirects.test.mjs, one line each in
  worker/src/wk-cities/index.js and worker/src/flagship-pages.js, WA entries in worker/src/index.js
  (RTT_NOINDEX, guardMerge, GUIDE_STATE_RE, VA_GUIDE_NAMES), .github/workflows/worker.yml (test lines)
- Files I will regenerate: tools/regions/wa/wa-all.sql
- Status: done Dec 9 (#974 merged, SQL run, guides published, Seattle and Tacoma saved, live and phone checks in docs/washington-regions.md). Open: site-wide guide CLS, 2.2 MB state weekend page.
