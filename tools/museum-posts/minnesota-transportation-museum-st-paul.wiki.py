# Minnesota Transportation Museum: Wikipedia out as a source (Matt, Dec 9 2026). Run: python3 <this file>
# The museum's older history (the note said "also from Wikipedia"), checked Dec 9 2026:
#   re-sourced to the Minnesota Streetcar Museum's Museum History (trolleyride.org/about/museum-history: founded in
#     1962 as the Minnesota Transportation Museum to save TCRT #1300; #1300 ran again that winter; "In 1967 MTM restored
#     it [the Princess depot] and staffs it to this day"; the December 2004 vote and the 2005 split; the Osceola & St.
#     Croix Valley Ry., "a jointly controlled subsidiary of MTM and the Osceola Historical Society"), the Minnesota
#     Historical Society's Minnehaha Depot page (mnhs.org/minnehahadepot/learn: built 1875 on the line of the Milwaukee
#     Road's forerunner, gingerbread trim, given to MNHS, "The Minnesota Transportation Museum restored the building ...
#     and maintains and interprets it") and the museum's own Minnehaha Depot page (the "Princess Depot" name).
#   cut: "Many of the founders came from the Minnesota Railfans Association, which had been running rail outings since
#     the 1940s." (the Streetcar Museum says only that #1300 had been given to that association); "it was the museum's
#     first building restoration"; "and in 2019 the 1940s and 1950s buses went to a private owner" (Wikipedia only).
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _wiki_common import run

SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
run(os.path.dirname(os.path.abspath(__file__)), 'minnesota-transportation-museum-st-paul', [
    (' Many of the founders came from the Minnesota Railfans Association, which had been running rail outings since the 1940s. With car No. 1300 restored,',
     ' With car No. 1300 restored,'),
    ('Finished in 1967, it was the museum&rsquo;s first building restoration, and MTM still operates it for the Minnesota Historical Society.</p>',
     'MTM restored it in 1967 and still operates it for the Minnesota Historical Society.</p>'),
    ('In 2004 and 2005 the streetcar side became its own group, the Minnesota Streetcar Museum, and in 2019 the 1940s and 1950s buses went to a private owner. What remains',
     'In 2004 and 2005 the streetcar side became its own group, the Minnesota Streetcar Museum. What remains'),
    (f'<li><a href="https://en.wikipedia.org/wiki/Minnesota_Transportation_Museum" target="_blank" rel="noopener">Minnesota Transportation Museum on Wikipedia{SR}</a></li>',
     f'<li><a href="https://trainride.org/minnehaha-depot/" target="_blank" rel="noopener">Minnehaha Depot (&ldquo;Princess Depot&rdquo;){SR}</a></li>'
     f'<li><a href="https://www.mnhs.org/minnehahadepot/learn" target="_blank" rel="noopener">Minnesota Historical Society: Minnehaha Depot{SR}</a></li>'
     f'<li><a href="https://trolleyride.org/about/museum-history/" target="_blank" rel="noopener">Minnesota Streetcar Museum: Museum History (the Minnesota Transportation Museum from 1962){SR}</a></li>'),
    ('older history of the museum also from Wikipedia.</p>',
     'older history of the museum from the Minnesota Streetcar Museum&rsquo;s history, the Minnesota Historical Society and the museum&rsquo;s Minnehaha Depot page.</p>'),
])
