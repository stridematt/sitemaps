"""Every decorating guide, by room (Dec 15 2026). Writes links.json: the five room lines that rebuild.js puts under
"All decorating guides" on every decoration guide and hub (spec.decorLinks).

  python3 tools/decor/links.py
"""
import json, os

D = os.path.dirname(os.path.abspath(__file__))

ROOMS = [
    ('christmas-decorations-for-the-tree', 'The tree', [
        ('best-artificial-christmas-trees', 'Christmas trees'), ('best-christmas-tree-stands', 'tree stands'),
        ('best-christmas-tree-lights', 'tree and indoor lights'), ('best-christmas-ornaments', 'ornaments'),
        ('best-christmas-tree-toppers', 'tree toppers and picks'), ('best-christmas-tree-skirts-and-collars', 'tree skirts and collars'),
        ('best-christmas-ribbon-and-bows', 'ribbon and bows'), ('best-christmas-tree-storage', 'tree storage bags'),
        ('best-ornament-storage', 'ornament and light storage')]),
    ('christmas-decorations-outdoor', 'Outdoor and front door', [
        ('best-outdoor-christmas-lights', 'outdoor lights and projectors'), ('best-christmas-light-projectors', 'light projectors'),
        ('best-christmas-wreaths', 'wreaths and the front door'), ('best-christmas-door-mats', 'door mats'),
        ('best-outdoor-christmas-decorations', 'outdoor decorations and inflatables'), ('best-christmas-inflatables', 'inflatables')]),
    ('christmas-decorations-mantel-and-living-room', 'Mantel and living room', [
        ('best-christmas-garlands', 'garlands'), ('best-christmas-stockings', 'stockings and holders'),
        ('best-christmas-pillows-and-blankets', 'throw pillows and blankets'), ('best-christmas-window-candles', 'window candles'),
        ('best-led-christmas-candles', 'flameless candles'), ('best-christmas-lanterns', 'lanterns'),
        ('best-christmas-nutcrackers', 'nutcrackers'), ('best-christmas-snow-globes', 'snow globes'),
        ('best-christmas-music-boxes', 'music boxes')]),
    ('christmas-decorations-table-and-displays', 'Table and displays', [
        ('best-nativity-sets', 'nativity sets'), ('best-christmas-village-sets', 'Christmas villages'),
        ('best-christmas-table-decorations', 'table decor and centerpieces'), ('best-christmas-centerpieces', 'centerpieces'),
        ('best-christmas-tablecloths', 'tablecloths and runners'), ('best-christmas-kitchen-decor', 'kitchen decor')]),
    ('christmas-decorations-kids-and-traditions', 'Kids and traditions', [
        ('best-christmas-train-sets', 'trains for under the tree'), ('best-advent-calendars', 'advent calendars'),
        ('best-christmas-decorations-for-kids', 'decorations kids can help with'), ('best-gingerbread-house-kits', 'gingerbread house kits'),
        ('best-elf-on-the-shelf-accessories', 'Elf on the Shelf accessories'), ('best-christmas-eve-box-ideas', 'Christmas Eve boxes')]),
]


def lines():
    return ['<a href="/gift-guides/%s"><b>%s:</b></a> %s' % (hub, name, ', '.join('<a href="/gift-guides/%s">%s</a>' % g for g in gs))
            for hub, name, gs in ROOMS]


if __name__ == '__main__':
    json.dump(lines(), open(os.path.join(D, 'links.json'), 'w'), indent=1, ensure_ascii=False)
    print(sum(len(r[2]) for r in ROOMS), 'guides')
