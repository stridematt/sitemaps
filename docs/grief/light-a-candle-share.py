"""Makes light-a-candle-christmas-share.jpg (1200x630), the Social Image and schema image of /light-a-candle.

Dec 17 2026: replaced the Thanksgiving share image (autumn leaves). Upload the result to R2 rally-event-images/events/
and to the page's Social Image in Squarespace (Pages, Light a Candle, gear, Social Image). Needs Pillow and the Crimson
Text and DM Sans fonts (Google Fonts). Run: python3 light-a-candle-share.py
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import random

FONTS = "/usr/share/fonts/truetype/google-fonts/ofl/"
S = 2
W, H = 1200 * S, 630 * S

base = Image.new("RGB", (W, H), (26, 17, 12))
glow = Image.new("L", (W, H), 0)
g = ImageDraw.Draw(glow)
cx, cy, R = W // 2, int(H * 0.27), int(W * 0.40)
for r in range(R, 0, -4):
    g.ellipse((cx - r, cy - int(r * 0.8), cx + r, cy + int(r * 0.8)), fill=int(235 * (1 - r / R) ** 1.5))
glow = glow.filter(ImageFilter.GaussianBlur(40))
base = Image.composite(Image.new("RGB", (W, H), (140, 94, 48)), base, glow).convert("RGBA")

shade = Image.new("L", (W, H), 0)
sd = ImageDraw.Draw(shade)
for y in range(H):
    t = max(0.0, (y / H - 0.45) / 0.55)
    sd.line([(0, y), (W, y)], fill=int(120 * t * t))
base = Image.composite(Image.new("RGBA", (W, H), (12, 7, 5, 255)), base, shade)

d = ImageDraw.Draw(base, "RGBA")
random.seed(11)
n = 0
while n < 70:  # soft snow, kept off the words
    x, y = random.randint(0, W), random.randint(0, int(H * 0.82))
    if int(W * 0.27) < x < int(W * 0.73) and int(H * 0.42) < y < int(H * 0.80):
        continue
    r = random.choice([2, 3, 3, 4]) * S // 2
    d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 248, 235, random.randint(25, 70)))
    n += 1

candles = [(W // 2, int(H * 0.40), 150 * S, 30 * S, 26 * S),
           (int(W * 0.12), int(H * 0.86), 70 * S, 15 * S, 14 * S), (int(W * 0.22), int(H * 0.86), 92 * S, 17 * S, 16 * S),
           (int(W * 0.78), int(H * 0.86), 92 * S, 17 * S, 16 * S), (int(W * 0.88), int(H * 0.86), 70 * S, 15 * S, 14 * S)]
for x, b, h, w, fl in candles:
    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gl)
    fy, rr = b - h - fl, int(fl * 5)
    for r in range(rr, 0, -3):
        gd.ellipse((x - r, fy - r, x + r, fy + r), fill=(255, 196, 100, int(85 * (1 - r / rr) ** 2)))
    base.alpha_composite(gl.filter(ImageFilter.GaussianBlur(8)))
    d = ImageDraw.Draw(base, "RGBA")
    d.rounded_rectangle((x - w // 2, b - h, x + w // 2, b), radius=w // 5, fill=(246, 239, 226, 255))
    d.line((x, b - h, x, b - h - int(fl * 0.35)), fill=(60, 45, 35, 255), width=2 * S)
    fw, fh, ty = int(fl * 0.55), int(fl * 1.5), b - h - int(fl * 0.25)
    d.ellipse((x - fw, ty - fh, x + fw, ty), fill=(238, 159, 58, 255))
    d.polygon([(x - fw * 0.8, ty - fh * 0.45), (x, ty - fh * 1.55), (x + fw * 0.8, ty - fh * 0.45)], fill=(238, 159, 58, 255))
    iw = int(fw * 0.5)
    d.ellipse((x - iw, ty - int(fh * 0.75), x + iw, ty - int(fh * 0.05)), fill=(255, 231, 163, 255))

f1 = ImageFont.truetype(FONTS + "crimsontext/CrimsonText-SemiBold.ttf", 64 * S)
f2 = ImageFont.truetype(FONTS + "crimsontext/CrimsonText-SemiBoldItalic.ttf", 60 * S)
f3 = ImageFont.truetype(FONTS + "dmsans/DMSans[opsz,wght].ttf", 26 * S)
f3.set_variation_by_axes([14, 700])
d = ImageDraw.Draw(base, "RGBA")


def center(text, font, y, color):
    d.text(((W - d.textlength(text, font=font)) / 2, y), text, font=font, fill=color)


center("Light a candle", f1, int(H * 0.44), (246, 239, 226, 255))
center("for someone you miss", f2, int(H * 0.555), (231, 180, 95, 255))
center("this Christmas", f2, int(H * 0.665), (231, 180, 95, 255))
center("A free wall of remembrance  \u00b7  rallytakesthetrain.com", f3, int(H * 0.875), (236, 228, 214, 235))
base.convert("RGB").resize((1200, 630), Image.LANCZOS).save(
    "light-a-candle-christmas-share.jpg", "JPEG", quality=90, optimize=True, progressive=True)
