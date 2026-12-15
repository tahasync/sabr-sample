from PIL import Image, ImageDraw, ImageFilter, features
from pathlib import Path

specs = {
    'harmony-bar': (
        'assets/img/Harmoney soap bar.jpeg', (220, 450, 980, 900),
        [(71, 99), (77, 83), (91, 72), (120, 65), (200, 60), (330, 58),
         (480, 61), (570, 65), (602, 72), (615, 85), (618, 130), (620, 290),
         (614, 335), (601, 356), (580, 370), (530, 377), (440, 381),
         (300, 380), (180, 377), (120, 370), (91, 358), (76, 340), (72, 310)]
    ),
    'lavender-bar': (
        'assets/img/Lavender soap bar.jpeg', (100, 100, 990, 680),
        [(75, 118), (84, 102), (105, 90), (150, 80), (250, 68), (400, 63),
         (570, 67), (680, 75), (735, 88), (775, 105), (810, 145), (818, 220),
         (818, 420), (812, 440), (795, 456), (760, 466), (650, 472),
         (500, 474), (350, 473), (220, 470), (150, 464), (110, 455), (82, 440)]
    )
}

out = Path('assets/img')
for name, (source, crop, polygon) in specs.items():
    original = Image.open(source).convert('RGB').crop(crop)

    # Draw the silhouette at higher resolution for clean, transparent edges.
    scale = 4
    mask = Image.new('L', (original.width * scale, original.height * scale), 0)
    points = [(x * scale, y * scale) for x, y in polygon]
    ImageDraw.Draw(mask).polygon(points, fill=255)
    mask = mask.resize(original.size, Image.Resampling.LANCZOS)
    # Pull the edge inward slightly to remove the pale fringe from the source backdrop.
    mask = mask.filter(ImageFilter.MinFilter(5))
    mask = mask.filter(ImageFilter.GaussianBlur(0.25))

    cutout = original.convert('RGBA')
    cutout.putalpha(mask)
    for width in (800, 1200):
        height = round(cutout.height * width / cutout.width)
        image = cutout.resize((width, height), Image.Resampling.LANCZOS)
        image.save(out / f'{name}-{width}.png', 'PNG', optimize=True)
        image.save(out / f'{name}-{width}.webp', 'WEBP', quality=88, method=6)
        if features.check('avif'):
            image.save(out / f'{name}-{width}.avif', 'AVIF', quality=80, speed=6)

print('Transparent soap cutouts exported.')
