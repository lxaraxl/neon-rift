"""Bake the illustrated flight poses directly into the sisters' combat atlases."""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[1]
art = root / 'art'
out = art / 'sisters' / 'flight'
views = ('front', 'front-alt', 'left', 'right', 'back-alt', 'back')


def bake():
    with tempfile.TemporaryDirectory() as directory:
        work = Path(directory)
        shutil.copytree(art / 'duo' / 'miniatures', work / 'miniatures')
        frame_builder = Path(__file__).with_name('build-combat-frames.py')
        for flags in (('--group', 'rest'), ('--actions',)):
            subprocess.run([sys.executable, str(frame_builder),
                            '--duo-components', str(work), *flags], check=True)

        out.mkdir(exist_ok=True)
        for part in ('aurielle', 'vespera'):
            for view in views:
                name = f'{part}-{view}'
                rest = work / 'combat' / f'{name}-rest.webp'
                shutil.copyfile(rest, out / rest.name)
                shutil.copyfile(work / 'actions' / f'{name}.webp', out / f'{name}-actions.webp')
                with Image.open(rest) as atlas:
                    atlas.crop((0, 0, 192, 204)).save(out / f'{name}.webp', lossless=True)


if __name__ == '__main__':
    bake()
