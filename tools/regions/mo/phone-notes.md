# Missouri phone check

Dec 10 2026, live pages at 390x844 (the built-in browser's phone emulation), two fresh loads each, scrolled to the end.
CLS 0 to 0.005 and nothing wider than the screen on all four pages.

Text under 12px:
- `span.rtb-n` (11px) on every page: the unread count on the site-wide notification bell (`worker/src/bell/bell-assets.js`),
  not part of the guides.
- `span.rtt-wkx__k` (11px) on the state guide only: the label of a "this weekend" box that linked the Kansas City suburbs
  weekend page. Both Missouri wk-cities files named the state guide as their `state`, so `wkCallout` put the suburbs' box on
  it. The follow-up PR sets `state` to `/christmas-events/missouri` (as Virginia and Alabama), which removes the box and the
  label once it deploys. The Massachusetts files have the same setting (open after Massachusetts: the 11px `rtt-wkx__k` on
  its state guide).

The gate's phone line fails only on these two elements.
