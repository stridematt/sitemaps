# The stored events of the state flagship's own towns, for mk_fix_region.py (the Richmond, Norfolk, Virginia Beach and
# region-guide cards on the page are corrected by their own guides, so they are left out here).
from ev_va import E as _ALL
MEMBER = {'light-up-the-tracks-ashland-va', 'christmas-market-ashland-va', 'gingerbread-houses-make-your-own-ashland-va', 'santa-visits-the-library-ashland-va',
          'christmas-crafts-and-cocoa-powhatan-va', 'breakfast-with-the-grinch-spotsylvania-courthouse-va', 'pictures-with-santa-at-the-fredericksburg-visitor-center-va',
          'stories-and-cookies-with-mrs-claus-harrisonburg-va', 'community-holiday-light-show-ballou-park-danville-va'}
E = [e for e in _ALL if e['slug'] in MEMBER]
