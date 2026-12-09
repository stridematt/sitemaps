# Griffith Park & Southern guide: every Holiday Lights entry window on the board opens its own FareHarbor booking
# (Dec 9 2026, Matt: "when i click a time it should open fareharbor link"). Availabilities and sold-out flags come from
# FareHarbor's calendar API for item 501055 (griffithparktrainrides, on Rally's FHDN list), saved by the lead as
# /tmp/b8/gp-avail-fresh.json on Dec 9; each link is the availability's own book_url in embed form with Rally's tags.
# Input <slug>.prev-times.html (the stored body); output <slug>.html.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); slug = "griffith-park-and-southern-railroad-los-angeles-california"
src = open(os.path.join(here, slug + ".prev-times.html")).read(); s = src
A = json.load(open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, slug + ".fh-dec9.json")))  # [[date, "HH:MM", pk, sold], ...]
CHECKED = A["checked"]; AV = {(d, t): (pk, sold) for d, t, pk, sold in A["rows"]}
TAGS = "?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;flow=no&amp;g4=yes"
MON = {"Dec": ("2026", "12"), "Jan": ("2027", "01")}
def hhmm(x):
    n, ap = x.split(); h = int(n) % 12 + (12 if ap == "pm" else 0); return f"{h:02d}:00"
linked = sold_n = 0
def day(m):
    global linked, sold_n
    head, label, body = m.group(1), m.group(2), m.group(3)
    _, mon, dd = label.split(); y, mm = MON[mon]; d = f"{y}-{mm}-{int(dd):02d}"
    def chip(c):
        global linked, sold_n
        t = c.group(1); k = AV.get((d, hhmm(t)))
        if not k or d < A["today"]: return c.group(0)  # a day already past keeps its plain chip
        pk, sold = k
        if sold:
            sold_n += 1
            return f'<span class="gpx-t">{t}<span class="rtt-sr"> window sold out</span></span>'
        linked += 1
        return (f'<a class="gpx-t gpx-t--open" href="https://fareharbor.com/embeds/book/griffithparktrainrides/items/501055/availability/{pk}/book/{TAGS}" '
                f'target="_blank" rel="noopener sponsored" data-ride="ca-griffith-park-holiday-lights" data-name="Holiday Lights Train {label} {t}">{t}'
                f'<span class="rtt-sr"> window open, book on FareHarbor (opens in a new tab)</span></a>')
    body = re.sub(r'<span class="gpx-t gpx-t--open">(\d{1,2} [ap]m)<span class="rtt-sr"> window open</span></span>', chip, body)
    return head + body
s = re.sub(r'(<li class="gpx-d[^"]*"><b>((?:Sun|Mon|Tue|Wed|Thu|Fri|Sat) (?:Dec|Jan) \d{1,2})</b>)([\s\S]*?</li>)', day, s)
# the count line under the board, from the same data (no stale counts)
up = [r for r in A["rows"] if r[0] >= A["today"]]
old = re.search(r"On December 8, 2026, 81 of the 83 remaining windows were open and 2 had sold out \(struck through\)\.", s)
assert old, "count line"
n_open = sum(1 for r in up if not r[3]); n_sold = len(up) - n_open
s = s.replace(old.group(0), f"On {CHECKED}, {n_open} of the {len(up)} remaining windows were open" + (f" and {n_sold} had sold out (struck through)." if n_sold else ".") + " Tap a time to book that window on FareHarbor.")
css = ('.rtt-post.rtt-post.amx-page a.gpx-t{display:inline-flex;align-items:center;min-height:30px;padding:4px 11px;cursor:pointer}'
       '.rtt-post.rtt-post.amx-page a.gpx-t--open:hover,.rtt-post.rtt-post.amx-page a.gpx-t--open:focus-visible{background:#2f5a3e;border-color:#2f5a3e;color:#fff}'
       '.rtt-post.rtt-post.amx-page a.gpx-t--open:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}'
       # lead QA: the struck-through sold chip and the breadcrumb's current page reach 4.5 to 1 (axe), as on the other guides
       '.rtt-post.rtt-post.amx-page .gpx-board .gpx-t:not(.gpx-t--open){color:#5f554f;border-color:#b9aea4}'
       '.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}')
i = s.find(".gpx-t--open{"); j = s.find("}", i); assert i > 0
s = s[:j + 1] + css + s[j + 1:]
# the two untagged item links already on the page (Sources list and the Offer in JSON-LD) get Rally's tags
u0 = "https://fareharbor.com/embeds/book/griffithparktrainrides/items/501055/"
assert s.count(f'href="{u0}"') == 1 and s.count(f'"url": "{u0}"') == 1
s = s.replace(f'href="{u0}"', f'href="{u0}{TAGS}"').replace(f'"url": "{u0}"', f'"url": "{u0}?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd"')
assert linked > 50 and "fareharbor.com/embeds/book/griffithparktrainrides/items/501055/availability/" in s
for u in re.findall(r'https://fareharbor\.com/[^"]+', s): assert "rallytakesthetrain-usd" in u, u
open(os.path.join(here, slug + ".html"), "w").write(s)
print("linked", linked, "sold", sold_n, "open", n_open, "of", len(up))
print("prev", hashlib.sha256(src.encode()).hexdigest()); print("new ", hashlib.sha256(s.encode()).hexdigest())
