# Hoosier Valley Railroad Museum: Wikipedia out as a source (Matt, Dec 9 2026). Run: python3 <this file>
# The details the note said were "first found on Wikipedia" are on the museum's own pages (read Dec 9 2026):
#   the 1992 name: hoosiervalley.org/support/volunteers ("In 1992, the Miami County Steam Locomotive Association was
#   reorganized as the Hoosier Valley Railroad Museum"); the 1999 depot, Lilly Endowment grant, C&O style on the Erie
#   main line: hoosiervalley.org/explore/north-judson-depot. Brantwood, the 1865 merger, the Kankakee Belt Route, the
#   1983 removal, the 2004 railbanking and Erie Division, the Erie Trail, CSX 2004 and the Chesapeake & Indiana: the
#   Railroad History page, already cited. Nothing cut. JSON-LD sameAs and citation entries are not touched.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _wiki_common import run

SR = '<span class="rtt-sr">(opens in a new tab)</span>'
run(os.path.dirname(os.path.abspath(__file__)), 'hoosier-valley-railroad-museum-north-judson-indiana', [
    (f'<li><a href="https://www.hoosiervalley.org/explore/grasselli-tower" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: Grasselli Tower{SR}</a></li>',
     f'<li><a href="https://www.hoosiervalley.org/explore/grasselli-tower" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: Grasselli Tower{SR}</a></li>'
     f'<li><a href="https://www.hoosiervalley.org/explore/north-judson-depot" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: North Judson Depot{SR}</a></li>'
     f'<li><a href="https://www.hoosiervalley.org/support/volunteers" target="_blank" rel="noopener">Hoosier Valley Railroad Museum: We Love Our Volunteers (the 1992 name){SR}</a></li>'),
    (f'<li><a href="https://en.wikipedia.org/wiki/Hoosier_Valley_Railroad_Museum" target="_blank" rel="noopener">Hoosier Valley Railroad Museum on Wikipedia{SR}</a></li>', ''),
    ('History is from the museum&rsquo;s Railroad History, About the Museum and Grasselli Tower pages and the Federal Railroad Administration notice in the Federal Register (June 21, 2016), with a few details first found on Wikipedia.',
     'History is from the museum&rsquo;s Railroad History, About the Museum, North Judson Depot, Volunteers and Grasselli Tower pages and the Federal Railroad Administration notice in the Federal Register (June 21, 2016).'),
])
