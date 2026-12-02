# Builds payload_trains.json: the "Christmas trains in and near New York City" section,
# its CSS and an ItemList node for the NYC page. Every name, town and date comes from
# the linked Rally page's own Event data, read 2026-12-02. Matt and Kelsey's voice.
import json, html
from datetime import date

PAGE = "https://www.rallytakesthetrain.com/new-york-events/new-york-city/best-christmas-activities"
SITE = "https://www.rallytakesthetrain.com"
TODAY = date(2026, 12, 2)
E = "/christmas-events/"
R = "/christmas-train-rides/"
MON = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

def d(s):
    y, m, dd = map(int, s.split("-"))
    return date(y, m, dd)

def when(s, e):
    if not s:
        return None
    a, b = d(s), d(e or s)
    if a == b:
        return f"{MON[a.month]} {a.day}"
    if a.month == b.month:
        return f"{MON[a.month]} {a.day} to {b.day}"
    return f"{MON[a.month]} {a.day} to {MON[b.month]} {b.day}"

# (name, town, url, start, end, note, extra_link)
G = [
 ("nyc", "In the five boroughs", "Train shows you can reach on the subway", True,
  "Start here. These are the ones we’d do first with little kids, because nobody has to sit in a car to get there.",
  [
   ("Holiday Train Show at the New York Botanical Garden", "Bronx", E+"holiday-train-show-bronx-ny", "2026-11-14", "2027-01-10",
    "Model trains loop past New York landmarks built from bark and pinecones. Timed tickets.", None),
   ("Holiday Train Show Family Party at NYBG", "Bronx", E+"holiday-train-show-family-party-bronx-ny", "2026-12-04", "2026-12-04",
    "An evening family party at the train show.", None),
   ("New York Transit Museum Holiday Train Show", "Grand Central, Manhattan", E+"new-york-transit-museum-holiday-train-show-at-grand-central-ny", "2026-11-13", "2027-02-01",
    "Free, and an easy add-on if you are already at Grand Central.", None),
   ("Holiday Express: Toys and Trains at the New-York Historical", "Upper West Side", E+"holiday-express-toys-and-trains-at-the-new-york-historical-ny", "2026-12-01", "2027-03-14",
    "Antique toy trains, close to the Natural History museum.", None),
   ("Holiday Nostalgia Train rides on the subway", "Manhattan", E+"holiday-nostalgia-rides-new-york-ny", "2026-11-29", "2026-12-27",
    "Vintage subway cars from the 1930s on a regular fare.", ("Our ride guide", R+"new-york/holiday-nostalgia-train-on-the-subway-new-york-city")),
   ("Holiday Train Yard at the New York Transit Museum", "Brooklyn", E+"holiday-train-yard-at-movers-and-makers-at-the-new-york-transit-brooklyn-ny", "2026-12-13", "2026-12-13",
    "A Sunday afternoon session, 2 to 3:30 pm, in the museum’s old subway station.", None),
  ]),
 ("li", "Long Island", "Trains and trolleys an LIRR ride away", False,
  "Long Island has the most personal Polar Express we know of, and two small museum days with Santa.",
  [
   ("LIRR Holiday Lights Train", "Mineola", E+"lirr-holiday-lights-train-mineola-ny", "2026-11-23", "2027-01-03",
    "", None),
   ("The Polar Express Trolley Ride at North Fork Trolley", "Calverton", R+"new-york/polar-express-train-ride-calverton", "2026-11-27", "2026-12-23",
    "Golden tickets at the Scott’s Pointe station, the book read aloud, then the North Pole.", ("Event details", E+"polar-express-trolley-ride-at-north-fork-trolley-in-calverton-ny")),
   ("Open House with Santa at the Railroad Museum of Long Island", "Riverhead", E+"open-house-with-santa-at-the-railroad-museum-of-long-island-in-riverhead-ny", "2026-12-05", "2026-12-06",
    "A weekend museum day, short enough for toddlers.", None),
   ("Santa Comes to Town on the Greenport Scoot", "Greenport", E+"santa-comes-to-town-on-the-greenport-scoot-at-the-railroad-museum-of-long-ny", "2026-12-12", "2026-12-12",
    "Santa arrives at 10:30 am on the LIRR train. Be on the platform early.", None),
  ]),
 ("hv", "Westchester, Hudson Valley and the Catskills", "Worth a Saturday drive north", False,
  "Two model train shows close to the city, then real rides once you get into the Catskills.",
  [
   ("The Great Holiday Train Show at the New Castle Historical Society", "Chappaqua", E+"the-great-holiday-train-show-at-the-new-castle-historical-society-chappaqua-ny", "2026-11-21", "2027-01-03",
    "A small model train show in northern Westchester.", None),
   ("The Polar Express at the Catskill Mountain Railroad", "Kingston", R+"new-york/polar-express-train-ride-kingston", "2026-11-13", "2026-12-30",
    "Out and back on one track, so you ride forward one way and backward the other.", None),
   ("Santa Claus Express at the Cooperstown and Charlotte Valley", "Milford", R+"new-york/santa-claus-express-milford", "2026-12-05", "2026-12-20",
    "A heritage line near Cooperstown.", None),
   ("Holidays on the Hill Train Show at Lasdon Park", "Katonah", E+"holidays-on-the-hill-train-show-at-lasdon-park-katonah-ny", "2026-11-28", "2026-11-28", "", None),
   ("Santa’s Silver Sleigh in the Catskills", "Arkville", R+"new-york/santas-silver-sleigh-in-the-catskills-arkville", "2026-11-28", "2026-11-28", "", None),
  ]),
 ("nj", "New Jersey", "The closest real train rides to Manhattan", False,
  "If your kid wants an actual train ride with Santa on board, New Jersey is the shortest drive.",
  [
   ("The Polar Express Train Ride", "Whippany", E+"the-polar-express-train-ride-at-whippany-nj", "2026-11-01", "2026-12-30",
    "The nearest Polar Express to Manhattan that we know of.", None),
   ("The Polar Express at Delaware River Railroad Excursions", "Phillipsburg", R+"new-jersey/polar-express-train-ride-phillipsburg", "2026-11-27", "2026-12-20",
    "About 90 minutes round trip, longer than Whippany’s.", None),
   ("Santa Express at the Black River and Western Railroad", "Flemington", R+"new-jersey/santa-express-flemington", None, None,
    "Flemington to Ringoes and back behind a vintage diesel.", ("Event details", E+"santa-express-at-black-river-and-western-railroad-flemington-nj")),
   ("Santa Claus Express at Pine Creek Railroad", "Wall Township", E+"santa-claus-express-at-pine-creek-railroad-wall-township-nj", "2026-11-27", "2026-12-20",
    "A short narrow gauge ride inside Allaire State Park.", None),
   ("Ride With Santa at Tri-State Railway Historical Society", "Wayne", R+"new-jersey/ride-with-santa-wayne", "2026-12-05", "2026-12-05",
    "One day only.", None),
   ("Woodstown Central Railroad Christmas trains", "Woodstown", R+"new-jersey/woodstown-central-railroad-christmas-trains", "2026-11-28", "2026-12-06", "", None),
   ("Seashore Lines Santa Express", "Richland and Tuckahoe", R+"new-jersey/seashore-lines-santa-express-richland-and-tuckahoe", None, None,
    "Down near Cape May. Check the page for this year’s runs.", None),
  ]),
 ("ct", "Connecticut", "Museum railroads up I-84 and I-91", False,
  "Connecticut’s railroad museums do Christmas well, with trolleys and lit evening trains.",
  [
   ("Santa Trains at the Danbury Railway Museum", "Danbury", R+"connecticut/santa-trains-danbury", None, None,
    "In the railyard of the 1903 Union Station. Check the page for this year’s runs.", None),
   ("Santa Express at the Railroad Museum of New England", "Thomaston", R+"connecticut/santa-express-thomaston", "2026-11-27", "2026-12-23",
    "A 90 minute afternoon ride up the Naugatuck valley.", None),
   ("Northern Lights Limited", "Thomaston", R+"connecticut/northern-lights-limited-thomaston", "2026-12-03", "2026-12-06",
    "The evening train, glowing, straight to Santa’s Workshop.", None),
   ("Winterfest and the Tunnel of Lights at the Connecticut Trolley Museum", "East Windsor", R+"connecticut/winterfest-and-the-tunnel-of-lights-east-windsor", "2026-11-27", "2026-12-30",
    "Trolley rides through a tunnel of lights.", None),
   ("Storytime Trolley with Santa and Elf", "East Windsor", R+"connecticut/storytime-trolley-with-santa-and-elf-east-windsor", "2026-12-12", "2026-12-20",
    "The daytime version, on two December weekends.", None),
  ]),
 ("up", "Upstate and Western New York", "For a train weekend away", False,
  "Too far for a day from the city, but if you are already upstate for the holidays, these are the ones.",
  [
   ("The Polar Express at the Medina Railroad Museum", "Medina", R+"new-york/polar-express-train-ride-medina", "2026-11-21", "2026-12-27",
    "Between Buffalo and Rochester, in an old freight house full of model trains.", None),
   ("The Polar Express Train Ride", "Utica", E+"the-polar-express-train-ride-utica-ny", "2026-11-22", "2026-12-20", "", None),
   ("Santa’s Wonderland Express at the Arcade and Attica", "Arcade", R+"new-york/santas-wonderland-express-arcade", "2026-12-04", "2026-12-20", "", None),
   ("Santa Express at the New York and Lake Erie", "Gowanda", R+"new-york/santa-express-train-ride-gowanda", "2026-11-28", "2026-12-13", "", None),
   ("Santa Trains to the North Pole", "Rush", R+"new-york/santa-trains-to-the-north-pole-rush", "2026-12-04", "2026-12-12", "", None),
   ("Holly Trolley Rides at the New York Museum of Transportation", "Rush", R+"new-york/holly-trolley-rides-rush", "2026-12-06", "2026-12-13", "", None),
   ("Candy Cane Express on the Saratoga, Corinth and Hudson", "Corinth", R+"new-york/candy-cane-express-corinth", "2026-11-27", "2026-12-20", "", None),
   ("Adirondack Christmas Train", "Utica", R+"new-york/adirondack-christmas-train-utica", "2026-11-27", "2026-11-29", "", None),
   ("Santa Train at the Adirondack Railroad", "Thendara", R+"new-york/santa-train-thendara", "2026-11-27", "2026-11-29", "", None),
   ("Tupper Lake’s Adirondack Christmas Train", "Tupper Lake", R+"new-york/tupper-lakes-adirondack-christmas-train", "2026-11-21", "2026-11-29", "", None),
  ]),
]

def esc(s):
    return html.escape(s, quote=True)

def row(it):
    name, town, url, s, e, note, extra = it
    past = bool(s) and d(e or s) < TODAY
    w = when(s, e)
    chip = ("Ran " + w if past else w) if w else "Dates on the page"
    xl = f' <a class="rtt-tr__x" href="{esc(extra[1])}">{esc(extra[0])}</a>' if extra else ""
    nt = f'<p>{esc(note)}{xl}</p>' if (note or xl) else ""
    if past and not note:
        nt = f'<p>Finished for 2026. Bookmark it for next year.{xl}</p>'
    cls = ' class="is-past"' if past else ""
    dt = f' data-end="{e or s}"' if s else ""
    return (f'<li{cls}{dt}><span class="rtt-pl__t">{esc(chip)}</span><div>'
            f'<b><a href="{esc(url)}">{esc(name)}</a></b><span class="rtt-tr__w">{esc(town)}</span>{nt}</div></li>')

def group(g):
    key, label, title, opened, lede, items = g
    live = [i for i in items if not (i[3] and d(i[4] or i[3]) < TODAY)]
    past = [i for i in items if i not in live]
    rows = "".join(row(i) for i in live + past)
    return (f'<details class="rtt-pl__d" data-tr="{key}"{" open" if opened else ""}><summary>'
            f'<span class="rtt-pl__who">{esc(label)}</span><span class="rtt-pl__ti">{esc(title)}</span>'
            f'<span class="rtt-pl__go" aria-hidden="true"></span></summary>'
            f'<div class="rtt-pl__b"><p class="rtt-pl__lede">{esc(lede)}</p><ol class="rtt-pl__l rtt-tr__l">{rows}</ol></div></details>')

N = sum(len(g[5]) for g in G)
SEC = (
 '<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h">'
 '<p class="rtt-plan__k">Christmas trains</p>'
 '<h2 id="rtt-trains-h">Christmas train rides and train shows in and near New York City</h2>'
 '<p class="rtt-plan__lede">We named our book after a corgi who rides the train, so yes, we take Christmas trains seriously. '
 f'Here are all {N} train rides, trolley rides and model train shows we have pages for around New York City, '
 'grouped by how far you have to go. Open a group, pick one, and the link takes you to the times, tickets and our tips.</p>'
 + "".join(group(g) for g in G) +
 '<p class="rtt-pl__x">Comparing the Polar Express rides? Our guides line them up side by side: '
 f'<a href="/blog/christmas-train-ride-new-york">Christmas train rides in New York</a>, '
 f'<a href="/blog/christmas-train-ride-new-jersey">Christmas train rides in New Jersey</a> and '
 f'<a href="/blog/christmas-train-ride-connecticut">Christmas train rides in Connecticut</a>.</p>'
 '</section>'
)

CSS = """
.rtt-plan--train{background:linear-gradient(180deg,#f2f5fb 0%,#fcfdff 60%)!important;border-color:#dbe3f0!important}
.rtt-plan--train .rtt-plan__k,.rtt-plan--train .rtt-pl__who{color:#2f4f86}
.rtt-tr__l>li{grid-template-columns:118px 1fr!important}
.rtt-tr__l:before{left:58px!important;background:#dbe3f0!important}
.rtt-tr__l .rtt-pl__t{background:#e7edf8;color:#1f3762;white-space:normal;line-height:1.25}
.rtt-tr__l b a{color:#2b2622;font-weight:800;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:3px;text-decoration-color:#9fb2d6}
.rtt-tr__l b a:hover,.rtt-tr__l b a:focus-visible{color:#1f3762}
.rtt-tr__w{display:block;font:700 12.5px/1.3 "Nunito",sans-serif;color:#5d554d;margin:0 0 2px}
.rtt-tr__x{font-weight:700;color:#2f4f86;margin-left:4px;white-space:nowrap}
.rtt-tr__l li.is-past{opacity:.72}
.rtt-tr__l li.is-past .rtt-pl__t{background:#efebe6;color:#4a423b}
.rtt-plan--train .rtt-pl__x a{color:#1f3762;font-weight:800}
@media (max-width:640px){.rtt-tr__l>li{grid-template-columns:1fr!important;gap:4px!important}.rtt-tr__l:before{display:none}}
""".strip()

items = []
for g in G:
    for it in g[5]:
        items.append({"@type": "ListItem", "position": len(items) + 1, "name": it[0] + ", " + it[1],
                      "url": SITE + it[2]})
LD = {"@type": "ItemList", "@id": PAGE + "#christmas-trains",
      "name": "Christmas train rides and train shows in and near New York City",
      "description": "Every Christmas train ride, trolley ride and model train show Rally Takes the Train covers in New York City, Long Island, Westchester, the Hudson Valley, upstate New York, New Jersey and Connecticut.",
      "itemListOrder": "https://schema.org/ItemListUnordered", "numberOfItems": len(items), "itemListElement": items}

json.dump({"sec": SEC, "css": CSS, "ld": LD, "n": N}, open("/home/claude/nyc/payload_trains.json", "w"), ensure_ascii=False)
print(N, len(SEC), len(CSS))
