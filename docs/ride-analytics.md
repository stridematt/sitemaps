# Ride page analytics (Dec 13 2026)

Matt: "enhance the google analytics dimensions so we can see everything happening on these pages so that we can
optimise". Every Christmas train ride page (`trRideAnalytics` in `worker/src/trains.js`) sends GA4 events to
`G-XZGK9M350Q` (property 557888753), and every event carries the same page context.

## Context on every event

| Parameter | Values | GA4 custom definition |
|---|---|---|
| `ride` | ride id, e.g. `ga-blueridge` | existing dimension "Outbound ride" |
| `ride_state` | two letter state | dimension "Ride state" |
| `railroad` | railroad name | dimension "Railroad" |
| `partner` | FareHarbor company shortname | existing "Booking partner" |
| `commission` | `yes` when the ride books through Rally's referral link | dimension "Earns commission" |
| `seat_status` | `open`, `few`, `sold`, `ended` from the ride data | dimension "Seat status" |
| `traffic_type` | `paid` (gclid, gbraid, wbraid or paid utm_medium; held for the session), `organic`, `referral`, `internal`, `direct` (first page of the session) | dimension "Traffic type" |
| `ad_campaign` | utm_campaign, held for the session | dimension "Ad campaign (utm)" |
| `device` | `phone` (760px or narrower) or `desktop` | not registered (GA4 has Device category) |
| `page_type` | `train_ride` | existing "page_type" |
| `popup_seen` | `yes` once the checking popup has shown | dimension "Popup seen" |
| `days_open` | days with seats through the referral link (-1 when not a referral ride) | metric "Days open" |
| `days_to_christmas` | whole days | metric "Days to Christmas" |
| `seconds_on_page` | since load | metric "Seconds on page" |
| `scroll_pct` | deepest scroll so far | metric "Scroll percent" |

## Events

| Event | When | Extra parameters |
|---|---|---|
| `ride_page_context` | page load | |
| `ride_scroll` | 25, 50, 75, 100 percent | `depth_pct` (metric "Scroll depth mark") |
| `ride_section_view` | a section is a third on screen, once each | `section`: tickets, date_picker, seats, dates, prices, what_to_expect, photos, facts, nearby_trains, live_globe, faq (dimension "Ride section") |
| `ride_time` | 15, 30, 60, 120, 300 seconds with the tab visible | `seconds_visible` (metric "Seconds visible") |
| `ride_leave` | page hide | `seconds_visible`, `outcome` clicked_through or no_click (existing dimension "Popup outcome") |
| `check_pop_view` | the checking popup opens | `popup_variant` limited_spots or seats_open (dimension "Popup variant"), `phase` checking (existing dimension "Popup exit phase"), `seconds_open` |
| `check_pop_result` | the result shows | same, stage result |
| `check_pop_click` | "See current price and availability" | same |
| `check_pop_close` | closed without clicking | same plus `method` close_button, outside, escape (existing dimension "Popup close method") |
| `fareharbor_paid_click` | any FareHarbor referral click | its own `ride`, `from` (existing dimension "Live click source"), `partner`, `item_name`, `day`, `time`, plus all context above |

## Useful reports (Explore > Free form)

- Popup funnel: events `check_pop_view`, `check_pop_result`, `check_pop_click`, `check_pop_close`, broken down by `ride` and `popup_variant`.
- Which ride pages convert: `fareharbor_paid_click` count by `ride`, against `ride_page_context` count by `ride`, filtered to `traffic_type` = paid.
- Where people stop reading: `ride_section_view` by `section`, and `ride_leave` with `booked_click` = no.
- Popup or button: `fareharbor_paid_click` by `from` (check_pop, hero, tix_box, picker, sticky_bar, seat_card).

Check in the browser console: `dataLayer.filter(x => x[0] === "event").map(x => x[1])`.

## Registered Dec 13 2026 (GA4 Admin > Custom definitions)

The property allows 50 event-scoped dimensions and had 40, so parameters reuse existing dimensions where one fits
(`ride`, `from`, `partner`, `item_name`, `page_type`, `method`, `phase`, `outcome`). New dimensions: Ride state
(`ride_state`), Railroad (`railroad`), Earns commission (`commission`), Seat status (`seat_status`), Traffic type
(`traffic_type`), Ad campaign utm (`ad_campaign`), Popup variant (`popup_variant`), Popup seen (`popup_seen`), Ride
section (`section`). That leaves 1 free. New metrics: Days open, Days to Christmas, Seconds on page, Scroll percent,
Scroll depth mark (`depth_pct`), Seconds visible.
