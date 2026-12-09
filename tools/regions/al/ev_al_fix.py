# The stored events of the Alabama state guide's own towns, for mk_fix_region.py (the Birmingham, Montgomery and
# region-guide cards on the page are corrected by their own guides, so they are left out here).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ev_al import E as _ALL
ST = 'AL'
MEMBER = {'rocky-brook-rocket-reindeer-express-opelika-al', 'gardens-aglow-dothan-al', 'north-pole-stroll-dothan-al'}
E = [e for e in _ALL if e['slug'] in MEMBER]
