"""Exercise source timestamps and change detection with a small local VFR video."""
from fractions import Fraction
from pathlib import Path
import json
import subprocess
import sys
from tempfile import TemporaryDirectory

SCRIPT = Path(__file__).with_name('video_analysis.py')


def read(path):
    return [json.loads(line) for line in path.read_text().splitlines()]


with TemporaryDirectory() as directory:
    root = Path(directory)
    source = root / 'fixed-offset.mkv'
    subprocess.run([
        'ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'color=blue:s=128x96:r=25:d=6',
        '-vf', "drawbox=x=12:y=10:w=100:h=75:c=yellow:t=fill:enable='gte(t,3)',"
               "select='not(mod(n,3))+not(mod(n,7))'",
        '-fps_mode', 'vfr', '-c:v', 'libx264', '-output_ts_offset', '5', str(source),
    ], check=True)
    subprocess.run([sys.executable, str(SCRIPT), 'analyse', str(source), '--chunk', '2',
                    '--output', str(root/'overview')], check=True)
    events = read(root/'overview/keyframes.jsonl')
    assert len(read(root/'overview/index.jsonl')) == 3
    assert any(e['reason'] in ('change', 'cut') and 2.9 <= e['time_s'] <= 3.6 for e in events)
    assert all((root/'overview'/e['chunk']/e['image']).is_file() for e in events)
    assert list((root/'overview').glob('chunk-*/contact-*.jpg'))

    subprocess.run([sys.executable, str(SCRIPT), 'inspect', str(source), '--start', '2.76', '--end', '3.3',
                    '--fps', '0', '--output', str(root/'detail')], check=True)
    detail = read(root/'detail/keyframes.jsonl')
    probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0',
                            '-show_entries', 'frame=pts', '-of', 'json', str(source)],
                           check=True, capture_output=True, text=True)
    base = Fraction(detail[0]['source_time_base'])
    original = [frame['pts'] for frame in json.loads(probe.stdout)['frames']]
    assert [e['source_pts'] for e in read(root/'overview/timestamps.jsonl')] == original
    expected = [pts for pts in original if Fraction('7.76') <= pts*base < Fraction('8.3')]
    assert [e['source_pts'] for e in detail] == expected
    assert [e['source_pts'] for e in read(root/'detail/timestamps.jsonl')] == expected
    assert len(set(b-a for a, b in zip(expected, expected[1:]))) >= 2, 'test source must be VFR'
    print('Change detection, three parts, contact sheets and source PTS match FFprobe.')
