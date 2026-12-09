"""Oregon, Dec 9 2026: runs tools/regions/ev_import_state.py with one fix for Oregon's event pages. Some date lists
write a run as "<b>November 26, 2026 to December 31, 2026</b><span>4:30 to 9 pm</span>"; the shared parser reads only
"through <date>", so such an event looked over. This rewrites that one form to "<b>November 26, 2026</b><span>4:30 to
9 pm through December 31, 2026</span>" before parsing (nothing else changes).
Usage: same arguments as ev_import_state.py.
Dec 9 2026, later: California's shared reader (tools/regions/evparse.py, PR #970, now imported by ev_import_state.py) reads
date runs and rows with no year too. Rerun on Oregon's pages it found one more event (Holiday Sparkles at Powerland,
Brooks), which was added to events_import.json and rechecked on its host; it also dropped the start times written inside
the bold date ("Saturday, December 12, 2026, 7 pm") on 26 cards, so the earlier import was kept for every other card.
Dec 9 2026, later still: main's evparse.py keeps those start times, so events_import.json is now written by
tools/regions/ev_import_state.py itself (same 103 events; per-day rows for the Saturday Market, the Nutcracker and the
Tigard snowman hunt). This wrapper is kept for the record only."""
import os, re, sys, runpy
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma'))
import ev_import as I
_M = r'(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}'
_RUN = re.compile(r'<li><b>(' + _M + r')\s+to\s+(' + _M + r')</b>(?:<span>([\s\S]*?)</span>)?</li>')
_parse = I.parse
def parse(t, slug):
    t = _RUN.sub(lambda m: f'<li><b>{m.group(1)}</b><span>{(m.group(3) or "").strip()} through {m.group(2)}</span></li>', t)
    return _parse(t, slug)
I.parse = parse
sys.argv = [os.path.join(H, '..', 'ev_import_state.py')] + sys.argv[1:]
runpy.run_path(sys.argv[0], run_name='__main__')
