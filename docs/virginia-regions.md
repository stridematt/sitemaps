# Virginia region flagships (Dec 8 2026, Matt)

Regions are flagship guides of their own, with a weekend page, inside the state collection. Matt's decisions:

| Page | Address | Takes in (301 after Matt's review) |
|---|---|---|
| Roanoke and the Blue Ridge | `/virginia-events/roanoke-blue-ridge/best-christmas-activities` | the Roanoke flagship, Bedford, Lynchburg, Blacksburg, Floyd, Salem, Shawsville, Christiansburg, Vinton, Forest, Appomattox |
| Northern Virginia | `/virginia-events/northern-virginia/best-christmas-activities` | Manassas, Alexandria, Fairfax, Occoquan, Arlington, Woodbridge, Middleburg, Reston, Herndon, Stafford, Chantilly, South Riding, Warrenton, Leesburg, McLean, Vienna, Ashburn, Centreville, Dale City, Sterling, Front Royal |
| Hampton Roads | `/virginia-events/hampton-roads/best-christmas-activities` | Franklin, Chesapeake, Newport News, Yorktown, Hampton, Suffolk, Williamsburg, Portsmouth, Smithfield |
| Virginia (state flagship) | `/virginia-events/best-christmas-activities` | `/christmas-events/virginia`, Ashland, Powhatan, Charlottesville, Harrisonburg, Waynesboro, Fredericksburg, Spotsylvania Courthouse, Culpeper, Danville |

Each has a weekend page at `<flagship>/this-weekend`.

- **Stay as city flagships:** Norfolk, Virginia Beach and Richmond. The Hampton Roads page links to Norfolk and Virginia Beach.
- **Status (Dec 9 2026):** Roanoke and the Blue Ridge is live and released for indexing (guide and weekend page). Northern Virginia is built and held for review ([weekend-cities/northern-virginia-va.md](weekend-cities/northern-virginia-va.md)): 50 events in 24 towns (none of the stored events in Occoquan, Leesburg, Vienna, Ashburn or Front Royal has a 2026 date still to come; those towns have not been searched for new events yet). Northern Virginia was released Dec 9. Hampton Roads was released Dec 9 ([weekend-cities/hampton-roads-va.md](weekend-cities/hampton-roads-va.md)): 45 stored events in 12 towns, no new event pages. The state flagship was released Dec 9 ([weekend-cities/virginia-va.md](weekend-cities/virginia-va.md)): 38 events, 3 new event pages.
- **Washington DC** stays on its own guide. It links to and from Northern Virginia.
- **Indexing:** pages are built noindex. When Matt approves a page, it is released for indexing and its move SQL is
  handed over in the same step, so no 301 ever points at a noindex page.
- **Accuracy:** every event is checked on the host's own site (2026 dates, price, address) before it goes on a page.
- **Worker:** the move system (`MOVES`, the `place_id` join in `loadMoves1`) is one city to one city, and
  `MOVES.from` is used as each guide's identity key in about 20 places, so regions don't go through it.
  - Northern Virginia, Hampton Roads and the state flagship are guides with no old address. Like Frankfurt
    (playbook 14.y), each goes in `FLAGSHIP_OWN` in the same PR as its routes.
  - As built (Dec 8 2026), the Blue Ridge region did not take over Roanoke's move row. It has its own place
    `US-VA/roanoke-blue-ridge` and a placeholder old address `/christmas-events/roanoke-blue-ridge-va` (a `gone` row
    joined to the guide's `live` row), with its own weekend settings. Northern Virginia and Hampton Roads can do the same.
    Full steps: [region-guide-playbook.md](region-guide-playbook.md).
  - Member town pages 301 through `RTT_REDIRECTS` pairs, added only after Matt's review.
  - The member towns' events are repointed (`city_path`, `page_listings`) to the region by one SQL file per region.

## Region finder on the state guide (Dec 9 2026, Matt)

Matt: the state page should name the other flagship guides as regions, not towns, near the top, so a reader can find
every Christmas event in Virginia from it. `tools/regions/va/regions_nav.py` puts "Find Christmas events by region" right
under the lede: Northern Virginia, Richmond, Hampton Roads (with the Norfolk and Virginia Beach guides), Roanoke and the
Blue Ridge, each with its towns and weekend page, then this page's own part (Central Virginia, the Shenandoah Valley and
Southside) with jump links to each town's first card, and Washington, DC. It removes the old "Christmas events near
Virginia" strip, which the Worker folded as "Towns near Virginia", and renames the foot strip to "regions and cities".
`build_region.py` applies it to the state guide; run `python3 regions_nav.py <stored block>` to apply it to a stored
block (idempotent). Jump links correct themselves while the lazily drawn cards above them grow.

## Dec 9 2026: the merge (Matt: "do the final redirect")

- Every Virginia town page 301s to the guide that took it in (`VA_GUIDES` in `worker/src/index.js`): 21 towns to Northern
  Virginia, 9 to Hampton Roads, 11 (with Roanoke) to Roanoke and the Blue Ridge, 9 to the state guide. Each town's
  today-and-this-weekend page goes to its guide's weekend page. `/christmas-events/virginia` (and its weekend page) 301
  to `/virginia-events/best-christmas-activities`; the old Roanoke guide 301s to Roanoke and the Blue Ridge. Richmond,
  Norfolk and Virginia Beach keep their own guides (their old addresses already moved).
- `redirectLinks` points every link on the site at the new addresses; `crumbTidy` names each guide step in a Virginia
  breadcrumb for its guide and drops a step that repeats the one before, so an event reads Christmas Events > Virginia >
  its region or city guide > event, or Christmas Events > Virginia > event when the state guide has it. Weekend pages
  get the same. Test: `worker/test/varedirects.test.mjs`.
- `tools/regions/va/va-merge.sql`: events' `city_path` to their guide, listings copied to the guide, and the town and old
  Roanoke guide rows set to `gone`.
- The guides' nearby strips link guides, not the towns they took in.
