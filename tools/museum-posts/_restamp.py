# Set a published guide's page dates to one moment, in place (Dec 9 2026, Matt: the schema date and Squarespace's
# publish date should both be today, to signal freshness). Edits <slug>.html, which must equal the stored body:
#   every "datePublished" / "dateModified" in the post's JSON-LD (all are the WebPage and BlogPosting nodes in a body),
#   "lastReviewed" to the day, and the visible "Updated <Month D>, YYYY" line.
# Publish with SET_PUBLISH_NOW = true so Squarespace's publishOn matches.
# Usage: python3 _restamp.py <ISO moment, e.g. 2026-12-09T11:55:00-08:00> <slug> [<slug> ...]
import re, sys, hashlib, datetime
at = sys.argv[1]; day = at[:10]
d = datetime.date.fromisoformat(day); human = f"{d.strftime('%B')} {d.day}, {d.year}"
for slug in sys.argv[2:]:
    p = slug + ".html"; s = open(p).read(); before = hashlib.sha256(s.encode()).hexdigest()
    s, n = re.subn(r'("(?:datePublished|dateModified)":\s*")[^"]*(")', lambda m: m.group(1) + at + m.group(2), s)
    assert n >= 2, (slug, n)
    s, k = re.subn(r'("lastReviewed":\s*")[^"]*(")', lambda m: m.group(1) + day + m.group(2), s)
    s, u = re.subn(r'Updated [A-Z][a-z]+ \d{1,2}, \d{4}', "Updated " + human, s)
    assert u <= 1, (slug, u)
    open(p, "w").write(s)
    print(slug, "dates", n, "reviewed", k, "updated", u, before[:16], "->", hashlib.sha256(s.encode()).hexdigest())
