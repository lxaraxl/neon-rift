"""Separate Aurielle's boot and greave from the embrace pose for a knee hinge."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

art = Path(__file__).resolve().parents[1] / 'art' / 'duo'
pose = Image.open(art / 'embrace-2.webp').convert('RGBA')
# Follow the outside armor seam. The other boot stays in the original portrait.
contour = [
    (220, 249), (224, 243), (231, 243), (238, 249), (239, 256),
    (234, 271), (231, 286), (228, 306), (225, 319), (225, 330),
    (225, 338), (227, 348), (234, 357), (234, 363), (228, 368),
    (209, 367), (202, 363), (199, 358), (199, 347), (197, 341),
    (197, 332), (200, 325), (204, 319), (206, 309), (207, 297),
    (207, 285), (207, 271), (209, 259), (213, 253),
]
mask = Image.new('L', (pose.width * 3, pose.height * 3))
ImageDraw.Draw(mask).polygon([(x * 3, y * 3) for x, y in contour], fill=255)
mask = mask.resize(pose.size, Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(.65))
pixels = np.array(pose)
coverage = np.asarray(mask, dtype=np.float32) / 255
for name, weight in [('lift-leg', coverage), ('lift-base', 1 - coverage)]:
    layer = pixels.copy()
    layer[:, :, 3] = np.round(pixels[:, :, 3] * weight).astype(np.uint8)
    Image.fromarray(layer).save(art / f'embrace-{name}.webp', lossless=True, method=6)
