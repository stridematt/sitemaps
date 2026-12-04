"""Christmas books + Christmas Eve box candidates for Kelsey to approve.

Run:  python3 demand/extras.py
Writes:
  demand/extras_candidates.sql  - inserts every candidate as active=0, source='candidate' (invisible until approved)
  demand/extras_rows.json       - rows for Kelsey's review sheet
Approve:  python3 demand/extras.py approve "Name 1" "Name 2" ...   (or --file approved.txt, one name per line)
          prints UPDATE statements that flip those picks to active=1, source='kelsey-approved'.
Picks link to an Amazon search for the name (tag added by the Worker), so no ASINs are needed.
"""
import json, sys

# (name, section, age_min, age_max)
BOOKS = [
    ("Little Blue Truck's Christmas (Alice Schertle)", "Christmas books", 1, 4),
    ("Spot's First Christmas (Eric Hill)", "Christmas books", 1, 3),
    ("Llama Llama Holiday Drama (Anna Dewdney)", "Christmas books", 2, 5),
    ("Corduroy's Christmas (Don Freeman)", "Christmas books", 2, 5),
    ("Christmas in the Barn (Margaret Wise Brown)", "Christmas books", 2, 6),
    ("Bear Stays Up for Christmas (Karma Wilson)", "Christmas books", 2, 6),
    ("Construction Site on Christmas Night (Sherri Duskey Rinker)", "Christmas books", 2, 5),
    ("Pete the Cat Saves Christmas (Eric Litwin)", "Christmas books", 3, 6),
    ("The Biggest Christmas Tree Ever (Steven Kroll)", "Christmas books", 3, 7),
    ("Olive, the Other Reindeer (Vivian Walsh)", "Christmas books", 3, 7),
    ("Stick Man (Julia Donaldson)", "Christmas books", 3, 7),
    ("How the Grinch Stole Christmas! (Dr. Seuss)", "Christmas books", 3, 8),
    ("'Twas the Night Before Christmas (Clement C. Moore)", "Christmas books", 3, 8),
    ("Santa Claus: The World's Number One Toy Expert (Marla Frazee)", "Christmas books", 3, 7),
    ("The Elf on the Shelf: A Christmas Tradition", "Christmas books", 3, 8),
    ("The Polar Express (Chris Van Allsburg)", "Christmas books", 4, 9),
    ("Dasher: How a Brave Little Doe Changed Christmas Forever (Matt Tavares)", "Christmas books", 4, 8),
    ("The Legend of the Candy Cane (Lori Walburg)", "Christmas books", 4, 8),
    ("The Jolly Christmas Postman (Janet and Allan Ahlberg)", "Christmas books", 4, 8),
    ("Magic Tree House: Christmas in Camelot (Mary Pope Osborne)", "Christmas books", 7, 10),
    ("The Best Christmas Pageant Ever (Barbara Robinson)", "Christmas books", 8, 10),
    ("The Christmas Pig (J.K. Rowling)", "Christmas books", 7, 10),
    ("A Boy Called Christmas (Matt Haig)", "Christmas books", 8, 10),
]

# Christmas Eve box: one section per slot
BOX = [
    # pajamas
    ("Matching Family Christmas Pajamas Set", "Pajamas", 1, 10),
    ("Kids Christmas Pajamas Two-Piece Cotton Set", "Pajamas", 3, 10),
    ("Toddler Christmas Footed Pajamas", "Pajamas", 1, 3),
    ("Girls Christmas Nightgown", "Pajamas", 3, 10),
    ("Kids Christmas Slipper Socks Non-Slip", "Pajamas", 1, 10),
    # cocoa and treats
    ("Hot Cocoa Bombs Gift Set", "Cocoa and treats", 3, 10),
    ("Hot Chocolate Mix Gift Tin with Marshmallows", "Cocoa and treats", 3, 10),
    ("Kids Christmas Mug Set for Hot Cocoa", "Cocoa and treats", 3, 10),
    ("Christmas Cookie Decorating Kit for Kids", "Cocoa and treats", 4, 10),
    ("Gingerbread House Kit", "Cocoa and treats", 4, 10),
    ("Peppermint Candy Canes Bulk", "Cocoa and treats", 2, 10),
    # activity
    ("Christmas Jigsaw Puzzle for Kids", "Quiet activity", 3, 8),
    ("Christmas Coloring Book and Crayons Set", "Quiet activity", 2, 7),
    ("Christmas Sticker Book for Kids", "Quiet activity", 2, 6),
    ("Christmas Bingo Family Game", "Quiet activity", 4, 10),
    ("Christmas Ornament Painting Kit for Kids", "Quiet activity", 4, 10),
    # movie night
    ("The Polar Express Blu-ray", "Movie night", 4, 10),
    ("Rudolph the Red-Nosed Reindeer DVD", "Movie night", 2, 8),
    ("A Charlie Brown Christmas DVD", "Movie night", 3, 10),
    ("Frosty the Snowman DVD", "Movie night", 2, 8),
    ("Elf Blu-ray", "Movie night", 7, 10),
    ("Popcorn Movie Night Snack Set", "Movie night", 3, 10),
    # keepsake and magic
    ("Wooden Christmas Eve Box", "Keepsake and magic", 1, 10),
    ("Magic Reindeer Food Kit", "Keepsake and magic", 2, 8),
    ("Santa's Magic Key for Homes Without a Chimney", "Keepsake and magic", 2, 8),
    ("Personalized Christmas Ornament for Kids", "Keepsake and magic", 1, 10),
    ("Light-Up Reindeer Antlers Headband", "Keepsake and magic", 2, 8),
    # a small gift
    ("Christmas Plush Reindeer Stuffed Animal", "A small gift", 1, 5),
    ("Glow-in-the-Dark Stars and Moon Wall Stickers", "A small gift", 2, 8),
    ("Kids Flashlight Set for Bedtime Fun", "A small gift", 3, 8),
    ("Christmas Squishy Fidget Toy Set", "A small gift", 4, 10),
]

SLOT = {"Pajamas": "pajamas", "Cocoa and treats": "treats", "Quiet activity": "activity",
        "Movie night": "movie", "Keepsake and magic": "magic", "A small gift": "gift"}

def rows():
    out = []
    for n, s, lo, hi in BOOKS:
        out.append(dict(name=n, section=s, lo=lo, hi=hi, cat="christmas-books", tags=["books", "christmasbooks"]))
    for n, s, lo, hi in BOX:
        out.append(dict(name=n, section="Christmas Eve box: " + s, lo=lo, hi=hi, cat="box-" + SLOT[s], tags=["christmaseve"]))
    return out

q = lambda v: "NULL" if v is None else (str(v) if isinstance(v, int) else "'" + str(v).replace("'", "''") + "'")

if __name__ == "__main__":
    R = rows()
    if len(sys.argv) > 1 and sys.argv[1] == "approve":
        names = sys.argv[2:]
        if names and names[0] == "--file":
            names = [l.strip() for l in open(names[1]) if l.strip()]
        known = {r["name"] for r in R}
        bad = [n for n in names if n not in known]
        if bad:
            sys.exit("Unknown names: " + "; ".join(bad))
        for n in names:
            print("UPDATE gift_picks SET active=1, source='kelsey-approved' WHERE name=%s;" % q(n))
        sys.exit(0)
    sql = ["-- Candidates only: active=0 and source='candidate' keep them invisible until Kelsey approves."]
    for r in R:
        sql.append("INSERT OR IGNORE INTO gift_picks (name,category,age_min,age_max,tags,source,active) VALUES (%s,%s,%d,%d,%s,'candidate',0);"
                   % (q(r["name"]), q(r["cat"]), r["lo"], r["hi"], q(json.dumps(r["tags"]))))
    open("demand/extras_candidates.sql", "w").write("\n".join(sql) + "\n")
    json.dump([[r["name"], r["section"], "%d-%d" % (r["lo"], r["hi"])] for r in R], open("demand/extras_rows.json", "w"), indent=1, ensure_ascii=False)
    print(len(R), "candidates:", len(BOOKS), "books,", len(BOX), "box items")
