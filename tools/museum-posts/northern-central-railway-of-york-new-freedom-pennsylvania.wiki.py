# Northern Central Railway of York: Wikipedia out as a source (Matt, Dec 9 2026). Run: python3 <this file>
# Museum Verified page (the railroad reviewed it on October 21, 2026). Lead's rule for verified pages: the railroad's
# review counts as a source, so only Wikipedia credits, links and JSON-LD citation entries come out (sameAs stays) and
# every reviewed fact stays unless the railroad's own current site contradicts it. Checked Dec 9 2026 against the
# railroad's rail line history, Hanover Junction and Howard Tunnel pages: nothing contradicts the militia's artillery
# on the hill above the Howard Tunnel or the countryside to Hanover Junction looking much as it did in 1863, so both
# stay on the railroad's review. The visible note already credits only the railroad and ExplorePAHistory.com.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _wiki_common import run

SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
run(os.path.dirname(os.path.abspath(__file__)), 'northern-central-railway-of-york-new-freedom-pennsylvania', [
    (f'<li><a href="https://en.wikipedia.org/wiki/Northern_Central_Railway_of_York" target="_blank" rel="noopener">Northern Central Railway of York on Wikipedia{SR}</a></li>', ''),
    (', {"@type": "CreativeWork", "name": "Northern Central Railway of York (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Northern_Central_Railway_of_York"}', ''),
])
