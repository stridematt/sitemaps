# Lebanon Mason Monroe Railroad: Wikipedia out as a source (Matt, Dec 9 2026). Run: python3 <this file>
# Checked Dec 9 2026 against lebanonrr.com/history, lebanonrr.com/community and the Norwood Historical Society page:
#   re-sourced: the Highland Route's reason. lebanonrr.com/history: "As the only railroad built outside the river
#     valleys, the Cincinnati Northern is the only railroad immune to the Ohio River flood of 1884. It soon acquires the
#     nickname 'The Highland Route.'" "Between the Little and Great Miami Rivers" is on neither source: cut.
#   cut: the Indiana and Ohio still moving freight over the Lebanon track and the LM&M's "trackage rights" (Wikipedia
#     only; the railroad's community page says only that its crews are qualified on lines the I&O controls). Cut in the
#     history section and in FAQ 19 and its JSON-LD copy, which say the same.
#   City of Lebanon owns the track to Hageman Junction: lebanonrr.com/history and /community, kept.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _wiki_common import run

FAQ_OLD = ('The track from Lebanon to Hageman Junction is owned by the City of Lebanon, and the Indiana and Ohio Railway still hauls freight over it. '
           'Passenger trains run under trackage rights by Cincinnati Scenic Railway, a 501(c)(3) nonprofit')
FAQ_NEW = ('The track from Lebanon to Hageman Junction is owned by the City of Lebanon. '
           'Passenger trains are run by Cincinnati Scenic Railway, a 501(c)(3) nonprofit')
run(os.path.dirname(os.path.abspath(__file__)), 'lebanon-mason-monroe-railroad-ohio', [
    ('Because it ran along the high ground between the Little and Great Miami Rivers, it became known as the Highland Route:',
     'Because it was built away from the river valleys, it became known as the Highland Route:'),
    ('<p>The track from Lebanon to Hageman Junction now belongs to the City of Lebanon. The Indiana and Ohio still moves freight over the line, and the Lebanon Mason Monroe Railroad holds trackage rights to run passenger trains. The railroad is operated by',
     '<p>The track from Lebanon to Hageman Junction now belongs to the City of Lebanon. The railroad is operated by'),
    ('<p>' + FAQ_OLD, '<p>' + FAQ_NEW),
    ('"text": "' + FAQ_OLD, '"text": "' + FAQ_NEW),
    ('for history, the Norwood Historical Society, the National Park Service and Wikipedia.',
     'for history, the Norwood Historical Society and the National Park Service.'),
])
