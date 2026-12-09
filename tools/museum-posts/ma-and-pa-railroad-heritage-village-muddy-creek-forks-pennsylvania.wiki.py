# Ma & Pa Railroad Heritage Village: Wikipedia out as a source (Matt, Dec 9 2026). Run: python3 <this file>
# The fact that rested on Wikipedia (playbook section 10): the 77-mile Baltimore to York route. Re-sourced to the
#   National Register Multiple Property Documentation Form "Railroad Resources of York County, Pennsylvania"
#   (NPGallery 64500537): "The Maryland and Pennsylvania Railroad, when it ran as a continuous line between York and
#   Baltimore consisted of 77.2 miles of track." The same form describes the winding route (476 curves) and the narrow
#   gauge. The railfan-pioneer line is the society's equipment page (flatcar #110), already cited; its history pages
#   (history.php, mapabriefhistory.php) answer with a browser check, so they were not read. Nothing cut.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _wiki_common import run

SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
NA = (f'<li><a href="https://catalog.archives.gov/id/71994105" target="_blank" rel="noopener">National Register of Historic Places nomination: '
      f'Muddy Creek Bridge, Maryland and Pennsylvania Railroad (National Archives){SR}</a></li>')
run(os.path.dirname(os.path.abspath(__file__)), 'ma-and-pa-railroad-heritage-village-muddy-creek-forks-pennsylvania', [
    (NA, NA + f'<li><a href="https://npgallery.nps.gov/NRHP/GetAsset/NRHP/64500537_text" target="_blank" rel="noopener">National Register of Historic Places: '
              f'Railroad Resources of York County, Pennsylvania (National Park Service, 1995; the Ma &amp; Pa&rsquo;s 77.2 miles){SR}</a></li>'),
    ('with the National Register nomination for the Ma &amp; Pa&rsquo;s Muddy Creek Bridge and Wikipedia for some railroad history.',
     'with the National Register nomination for the Ma &amp; Pa&rsquo;s Muddy Creek Bridge and the National Register&rsquo;s Railroad Resources of York County study for the length of the line.'),
])
