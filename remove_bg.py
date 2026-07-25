"""
Removes the dark background from logo.png and saves logo_transparent.png.
Works by replacing pixels close to the background colour with transparency.
"""

from PIL import Image
import math

INPUT  = r"src/assets/images/logo.png"
OUTPUT = r"src/assets/images/logo_transparent.png"

# Background colour visible in the image (dark navy)
BG = (10, 13, 30)
TOLERANCE = 40          # colour-distance threshold (0-255 scale, Euclidean)
FEATHER   = 20          # feather zone — pixels within this distance get partial alpha

def colour_distance(c1, c2):
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(c1, c2)))

img = Image.open(INPUT).convert("RGBA")
pixels = img.load()
w, h = img.size

for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        dist = colour_distance((r, g, b), BG)
        if dist < TOLERANCE:
            pixels[x, y] = (r, g, b, 0)                    # fully transparent
        elif dist < TOLERANCE + FEATHER:
            # partial alpha for a smooth edge
            ratio = (dist - TOLERANCE) / FEATHER
            pixels[x, y] = (r, g, b, int(a * ratio))

img.save(OUTPUT, "PNG")
print(f"Saved: {OUTPUT}")
