# U.S. place list for the hub search

`us/<xx>.json`: every U.S. town and city in the USPS ZIP code data (the `zipcodes` Python package, 3.0.1), keyed by
the normalized name (lowercase, no accents or punctuation, "saint" as "st") and split by its first two characters.
Each row is `[name, state, lat, lng, zip codes]` (the centroid of the town's ZIP codes, most ZIP codes first).

The Worker serves these at `/rtt/geo/us/<xx>.json` (worker/src/hubsearch.js, `geoShard`). The hub finder loads one file
only when a search finds no city guide, then lists the guides closest to the town.

Rebuild: `python3 tools/geo/build_us.py` (needs `pip install zipcodes`).
