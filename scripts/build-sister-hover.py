"""Build the collection miniatures from the sisters' individual battle poses."""
from pathlib import Path

from PIL import Image

art = Path(__file__).resolve().parents[1] / 'art'
width, height = 192, 204
shoulder = {'front': .54, 'front-alt': .53, 'left': .47,
            'right': -.47, 'back-alt': -.53, 'back': -.54}


def rest(name, view):
    return Image.open(art / 'sisters' / 'flight' / f'{name}-{view}-rest.webp').convert('RGBA')


def compose(white, dark, view, frame=0):
    x, y = frame % 8 * width, frame // 8 * height
    box = (x, y, x + width, y + height)
    canvas = Image.new('RGBA', (350, 286))
    carrier = (79, 74)
    hover = (carrier[0] + round(150 * shoulder[view]), carrier[1] - round(150 * .065))
    layers = [(white, hover), (dark, (carrier[0], carrier[1] - round(150 * .48)))]
    if not view.startswith('back'):
        layers.reverse()
    for atlas, position in layers:
        canvas.alpha_composite(atlas.crop(box), position)
    return canvas


for view in shoulder:
    sprite = compose(rest('aurielle', view), rest('vespera', view), view)
    sprite.crop(sprite.getbbox()).save(art / 'miniatures' / f'aurielle-{view}.webp', quality=94, method=5)

showcase = Image.new('RGBA', (672, 476))
white, dark = rest('aurielle', 'front'), rest('vespera', 'front')
for frame in range(24):
    sprite = compose(white, dark, 'front', frame).crop((75, 10, 324, 250))
    sprite.thumbnail((112, 119), Image.Resampling.LANCZOS)
    showcase.alpha_composite(sprite, (frame % 6 * 112 + (112 - sprite.width) // 2,
                                      frame // 6 * 119 + 119 - sprite.height))
showcase.save(art / 'showcase' / 'aurielle.webp', quality=90, method=4)
