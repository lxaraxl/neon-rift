"""Assemble the Eclipse sisters from individually animated sprites."""
import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / 'art'
VIEWS = ('front', 'front-alt', 'back', 'back-alt', 'left', 'right')


def together(white, dark, size=None, foot=None, left=False):
    if size is None:
        height = max(white.height, dark.height)
        white, dark = [im.resize((round(im.width*height/im.height), height), Image.Resampling.LANCZOS)
                       for im in (white, dark)]
        width = white.width + dark.width - round(height*.16)
        output = Image.new('RGBA', (width, height))
        output.alpha_composite(white, (0, 0))
        output.alpha_composite(dark, (width-dark.width, 0))
        return output

    width, height = size
    out = Image.new('RGBA', size)
    # Keep each fighter's boot on the same floor line and leave room for the wings.
    for im, center in zip((white, dark), (.68, .34) if left else (.34, .68)):
        scaled = (.76 if width>=192 else .72)
        sprite = im.resize((round(width*scaled), round(height*scaled)), Image.Resampling.LANCZOS)
        out.alpha_composite(sprite, (round(width*center-sprite.width/2), round(foot*(1-scaled))))
    return out


def atlas(source, name, size, foot, left=False):
    def load(part):
        return Image.open(source / name.replace('{part}', part)).convert('RGBA')
    white, dark = load('aurielle'), load('vespera')
    out = Image.new('RGBA', white.size)
    width, height = size
    for y in range(0, out.height, height):
        for x in range(0, out.width, width):
            rect = (x, y, x+width, y+height)
            out.paste(together(white.crop(rect), dark.crop(rect), size, foot, left), (x, y))
    return out


def build(source,actions_only=False):
    def save(im, name, quality=86):
        im.save(ROOT / name, quality=quality, method=3, alpha_quality=95)

    if actions_only:
        for view in VIEWS:
            name=f'actions/{{part}}-{view}.webp'
            save(atlas(source,name,(192,204),175,view=='left'),name.format(part='aurielle'))
        return

    for view in VIEWS:
        name = f'miniatures/{{part}}-{view}.webp'
        white, dark = [Image.open(source / name.replace('{part}', part)).convert('RGBA')
                       for part in ('aurielle', 'vespera')]
        if view == 'left':
            white, dark = dark, white
        save(together(white,dark), name.format(part='aurielle'), 93)
        for name in [
            *(f'combat/{{part}}-{view}-{group}.webp' for group in ('rest','motion','clash','power')),
            f'actions/{{part}}-{view}.webp',
            f'stride/{{part}}-{view}.webp',
        ]:
            save(atlas(source,name,(192,204),175,view=='left'), name.format(part='aurielle'))

    show=atlas(source,'showcase/{part}.webp',(112,119),102)
    save(show,'showcase/aurielle.webp')
    turn = Image.new('RGBA', (96*len(VIEWS), 102))
    for index,view in enumerate(VIEWS):
        im=Image.open(ROOT / f'combat/aurielle-{view}-rest.webp')
        turn.paste(im.crop((0,0,192,204)).resize((96,102),Image.Resampling.LANCZOS),(index*96,0))
    save(turn,'combat/aurielle-turn.webp',90)
    white,dark=[Image.open(source / 'big' / f'{part}.webp').convert('RGBA') for part in ('aurielle','vespera')]
    save(together(white,dark),'big/aurielle.webp',94)


def export_battle_parts(source):
    output = ROOT / 'sisters'
    output.mkdir(exist_ok=True)
    for part in ('aurielle', 'vespera'):
        for view in VIEWS:
            name = f'{part}-{view}'
            for group, path in (
                ('rest', source / 'combat' / f'{name}-rest.webp'),
                ('actions', source / 'actions' / f'{name}.webp'),
                ('motion', source / 'stride' / f'{name}.webp'),
            ):
                shutil.copyfile(path, output / f'{name}-{group}.webp')


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('components',nargs='?',type=Path,help='Reuse an already baked component art tree')
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--battle-parts',action='store_true',help='Export separate battle atlases for both sisters')
    mode.add_argument('--actions-only',action='store_true',help='Rebuild only attack and skill atlases')
    parser.add_argument('--jobs',type=int,default=4)
    args=parser.parse_args()
    def export(source):
        if args.battle_parts:
            export_battle_parts(source)
        else:
            build(source,args.actions_only)

    if args.components:
        export(args.components)
    else:
        with tempfile.TemporaryDirectory() as path:
            source=Path(path)
            for folder in ('big','miniatures'):
                shutil.copytree(ROOT/'duo'/folder, source/folder)
            modes=(['--actions'],) if args.actions_only else ([],['--actions'],['--stride'],['--showcase'])
            if args.battle_parts:
                modes=(['--group','rest'],['--actions'],['--stride'])
            for mode in modes:
                subprocess.run([sys.executable,str(Path(__file__).with_name('build-combat-frames.py')),
                                '--duo-components',path,'--jobs',str(args.jobs),*mode],check=True)
            export(source)
