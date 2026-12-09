"""Oregon, Dec 9 2026: runs tools/regions/ev_import_state.py with one fix for Oregon's event pages. Some date lists
write a run as "<b>November 26, 2026 to December 31, 2026</b><span>4:30 to 9 pm</span>"; the shared parser reads only
"through <date>", so such an event looked over. This rewrites that one form to "<b>November 26, 2026</b><span>4:30 to
9 pm through December 31, 2026</span>" before parsing (nothing else changes).
Usage: same arguments as ev_import_state.py."""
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
