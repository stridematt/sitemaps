# Northern Central Railway of York: Wikipedia out as a source (Matt, Dec 9 2026). Run: python3 <this file>
# The visible note already credits only the railroad and ExplorePAHistory.com; the Wikipedia link was still in Sources.
# Checked Dec 9 2026 against the railroad's rail line history, Hanover Junction and Howard Tunnel pages and the
# ExplorePAHistory.com Hanover Junction marker page:
#   re-sourced: "a vital north to south route for Union troops and supplies" (rail line history: "The NCR quickly
#     became a vital transportation link"; Hanover Junction page: soldiers and supplies transferred there); the militia
#     guarding the Howard Tunnel (Howard Tunnel page); wounded to hospitals in Harrisburg and Baltimore and the
#     Hanover Junction depot on the National Register (Hanover Junction page). All already cited.
#   cut: "with artillery on the hill above it" and "Much of the countryside between New Freedom and the junction looks
#     much as it did when his train passed." (on neither the railroad's pages nor the marker page).
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _wiki_common import run

SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
run(os.path.dirname(os.path.abspath(__file__)), 'northern-central-railway-of-york-new-freedom-pennsylvania', [
    (', while Pennsylvania militia guarded the Howard Tunnel with artillery on the hill above it.',
     ', while Pennsylvania militia guarded the Howard Tunnel.'),
    (' Much of the countryside between New Freedom and the junction looks much as it did when his train passed.', ''),
    (f'<li><a href="https://en.wikipedia.org/wiki/Northern_Central_Railway_of_York" target="_blank" rel="noopener">Northern Central Railway of York on Wikipedia{SR}</a></li>', ''),
])
