# Gift widget tests

The widget (`gifts/public/inject.js`) has no build step and no package of its own. These tests borrow jsdom from
`worker/node_modules`.

```
cd worker && npm ci && cd ..
node gifts/test/widget-list.test.js     # the list, bought ticks, share step, plan row, tracking
node gifts/test/widget-hub.test.js      # the hub finder and its extras
python3 -I gifts/test/visual/hub_flow.py       # Playwright screenshots at 390 and 1280px
python3 -I gifts/test/visual/share_by_name.py
python3 -I gifts/test/visual/plan_row.py
```

Both jsdom files print `ALL PASS`. They are not in CI yet: run them before every widget PR. The visual scripts use a
stand-in page with the gift API stubbed, so they never reach the live site and no search is logged. See
[docs/agents/gifts-handoff.md](../../docs/agents/gifts-handoff.md) section 5 for testing against a saved copy of a
real age page.
