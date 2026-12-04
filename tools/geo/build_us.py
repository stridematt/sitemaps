"""Build tools/geo/us/<xx>.json from the zipcodes package (see README.md)."""
import collections, json, os, re, unicodedata
import zipcodes

OUT = os.path.join(os.path.dirname(__file__), "us")

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = re.sub(r"['’`]", "", s)
    s = re.sub(r"[^0-9a-z]+", " ", s).strip()
    s = re.sub(r"\bsainte\b", "ste", s)
    return re.sub(r"\bsaint\b", "st", s)

acc = collections.defaultdict(list)
for z in zipcodes.list_all():
    if not z.get("active") or not z.get("lat") or float(z["lat"]) == 0:
        continue
    lat, lng = float(z["lat"]), float(z["long"])
    for i, c in enumerate([z["city"]] + (z.get("acceptable_cities") or [])):
        acc[(c.title() if c.isupper() else c, z["state"])].append((lat, lng, 1 if i == 0 else 0))
shards = collections.defaultdict(dict)
for (name, st), v in acc.items():
    k = norm(name)
    if not k:
        continue
    row = [name, st, round(sum(x[0] for x in v) / len(v), 2), round(sum(x[1] for x in v) / len(v), 2), sum(x[2] for x in v)]
    shards[k[:2].replace(" ", "_")].setdefault(k, []).append(row)
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    os.remove(os.path.join(OUT, f))
for key, names in shards.items():
    for rows in names.values():
        rows.sort(key=lambda r: -r[4])
    with open(os.path.join(OUT, key + ".json"), "w") as f:
        json.dump(names, f, separators=(",", ":"), ensure_ascii=False)
print(len(shards), "files")
