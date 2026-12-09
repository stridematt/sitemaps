# Lebanon Mason Monroe Railroad: Wikipedia out as a source (Matt, Dec 9 2026). Run: python3 <this file>
# Museum Verified page (the railroad reviewed it on October 26, 2026). Lead's rule for verified pages: the railroad's
# review counts as a source, so only the Wikipedia credit comes out and every reviewed fact stays unless the
# railroad's own current site contradicts it. Checked Dec 9 2026 against lebanonrr.com/history and /community: nothing
# there contradicts the Highland Route reason ("between the Little and Great Miami Rivers"; the history page says the
# line was built outside the river valleys) or the Indiana and Ohio freight and trackage rights lines (the community
# page says the crews are qualified on lines the I&O controls). Those facts now rest on the railroad's review, which
# the note already names. No JSON-LD citation entry names Wikipedia on this page.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _wiki_common import run

run(os.path.dirname(os.path.abspath(__file__)), 'lebanon-mason-monroe-railroad-ohio', [
    ('for history, the Norwood Historical Society, the National Park Service and Wikipedia.',
     'for history, the Norwood Historical Society and the National Park Service.'),
])
