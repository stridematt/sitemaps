# Browser notifications (Christmas Live)

Status on Dec 4 2026. Visitors can turn on browser notifications for **Christmas Live around the world**
(`/christmas-live-around-the-world`). Once a day, December 1 to 25, they get "Christmas Live: new videos today" with
the cities that have new videos.

## Where the code lives

None of this runs from this repo's Worker. It is in two Cloudflare Workers edited in the dashboard (no git connection).
The deployed `rally-push` source is copied in [dashboard-workers/rally-push/](../dashboard-workers/rally-push/).

| Piece | Where | What it does |
|---|---|---|
| Opt-in prompt and buttons | `rally-social` Worker, `https://rally-social.billowing-wave-c5de.workers.dev/embed.js`, loaded by the "RTT Christmas Live loader" block in the Squarespace **footer** code injection | Asks for permission, registers the service worker, subscribes, sends the subscription to `rally-push`. Also the "Remind me every day" / "Notifications are off" toggle and the iPhone "add to Home Screen first" hint. |
| Service worker | `rally-push`, served at `https://www.rallytakesthetrain.com/rtl-sw.js` (Workers route) | Shows the notification, handles taps and the two buttons, re-subscribes when the browser rotates a subscription. It is the `SW` string in `rally-push`. |
| Home-screen app manifest | `rally-push`, served at `https://www.rallytakesthetrain.com/rtl-manifest.webmanifest` (Workers route) | Lets "Add to Home Screen" open Christmas Live as an app. iPhones only allow web push for home-screen apps. |
| Manifest link | Squarespace footer code injection, block "RTT Christmas Live home-screen app", just above the Christmas Live loader | On `/christmas-live-around-the-world` only: adds the manifest link and the `apple-mobile-web-app-*` tags. Because a manifest link now exists, `embed.js` no longer adds its own `blob:` manifest (which iOS ignores). Delete the block to undo. |
| Push sender | `rally-push`, `https://rally-push.billowing-wave-c5de.workers.dev` | `GET /key`, `POST /sub` (accepts `old` to replace a rotated endpoint), `POST /unsub`, `POST /test`, `GET /stats`, `GET /rtl-badge.png`. Cron `*/5 * * * *` sends one push per subscriber at 6 pm in their own time zone, Dec 1 to 25. |
| Storage | D1 `rally-events`, bound as `DB` in `rally-push` | `push_subs` (endpoint, tzo, lang, created, last_day, sent, fails), `push_meta` (VAPID key pair, made on first use). |

`GET /stats` returns `subscribers`, `sent`, `failing` (5+ failed sends, skipped) and `last_day` (latest day anyone was sent).

## What a notification looks like (v2, Dec 4 2026)

Pushes carry no payload. On arrival the service worker fetches `rally-social` `/api/globe`, takes cities with videos in
the last 24 hours (with a hub page), leads with ones it did not name the day before (cache `rtl-notify`, key `/rtl-last`).

- **Title:** "New Christmas videos from Tokyo, Oslo and Lyon" (fallback: "Christmas Live: new videos today").
- **Body:** "Plus 12 more cities on Rally's globe today. Hop on Rally's train. 21 sleeps until Christmas." The countdown
  changes to "Christmas is tomorrow." on Dec 24 and "Merry Christmas!" on Dec 25.
- **Icon** Rally on navy; **large image** 1024x512 Rally banner (Android, Windows, ChromeOS); **badge** a white tree
  and star on transparent (`/rtl-badge.png`; Android's status bar shows only the shape, so the old full-colour badge
  showed as a blank square).
- **Buttons:** "Watch now" (Christmas Live, `&city=` of the first city) and "Events near me"
  (`/christmas-events-for-kids`, `utm_campaign=christmas-events`). Buttons show on Android and desktop Chrome/Edge.
- **Stays on screen** (`requireInteraction`), **alerts again each day** (`renotify` with tag `rtl-daily`), vibrates on
  Android.
- **Tap** focuses an open Rally tab and navigates it, otherwise opens a new one.
- Sent with `Urgency: high` (phones deliver right away instead of batching for battery) and `Topic: rtl-daily` (a phone
  that was offline gets only the newest one, not a pile).

UTM: `utm_source=push&utm_medium=notification&utm_campaign=christmas-live` (or `christmas-events` for the second button).

## Mobile

- **Android (Chrome, Samsung Internet, Firefox):** full support: prompt, picture, buttons, badge, vibration.
- **iPhone/iPad:** Safari only allows notifications for sites added to the Home Screen (iOS 16.4+). The Christmas Live
  page tells iPhone visitors to add it first; with the real manifest it now opens as an app from the Home Screen and the
  prompt works there. iOS shows title, body and icon only (no picture or buttons) and ignores "stay on screen".
- **The prompt** is already a bottom sheet on phones (full width, above the home indicator); on desktop it is a card in
  the corner.

## When the prompt shows

`embed.js` only asks when: the browser supports service workers, PushManager and Notification; permission is still
"default"; it is before Dec 25 2026, 12:00; the page is not `/config`, `/cart`, `/checkout`, `/commerce` or `/account`.
It counts asks in `localStorage` `rtl-ask-n`; the footer loader stops loading the promo after 2 asks or once
`rg-push` is `1`.

GA4 events: `live_push_invite_answer` (`answer`, `source`), `live_keep_click` (`action`: `push_ask`, `push_granted`,
`push_denied`, `push_off`), `live_app_install`, `live_app_open`.

## Change log

| Date | rally-push version | Change |
|---|---|---|
| Dec 4 2026 | `8aace8cf` | `requireInteraction` and `renotify`: notifications stopped flashing and disappearing on desktop. |
| Dec 4 2026 | `87b72230` | v2 (above). Cron `*/5 * * * *` added: **before this no notification had ever been sent** (40 subscribers, `sent` 0); the Worker had a `scheduled` handler but no cron trigger. Manifest route and footer block added the same day. |

What the site cannot control:
- **macOS native notifications** (Chrome's default on Mac, and Safari): macOS decides. They stay only when the visitor
  sets Chrome's notification style to Persistent / Alerts in System Settings → Notifications.
- **Safari and iOS** ignore `requireInteraction`, `image` and `actions`.

## Changing it

1. Edit `dashboard-workers/rally-push/worker.template.js`, rebuild `worker.js` (replace `__BADGE_B64__` with the base64
   of `badge.png`), run `node --check`.
2. Cloudflare dashboard → Workers & Pages → `rally-push` → Edit code → paste `worker.js` → Deploy. (Scripted uploads to
   the Cloudflare API from the dashboard are blocked by Cloudflare's firewall; use the editor.)
3. Check `https://www.rallytakesthetrain.com/rtl-sw.js` and `.../stats`, then add a change-log row here.
4. Keep the cron trigger: Settings → Trigger events must show "Every 5 minutes".
