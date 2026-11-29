#!/usr/bin/env python3
"""Local, streaming video review with source PTS, contact sheets and Whisper."""
from __future__ import annotations

import argparse
from collections import Counter, deque
from fractions import Fraction
import hashlib
import json
import math
from pathlib import Path
from queue import Queue
import re
import subprocess
import sys
from tempfile import TemporaryDirectory
from threading import Thread
import wave

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
TIME_BASE = re.compile(r'config in time_base: (\d+/\d+)')
FRAME_PTS = re.compile(r'\bn:\s*(\d+)\s+pts:\s*(-?\d+).*?\btype:\s*(\w+)')


def write_jsonl(stream, value):
    stream.write(json.dumps(value, ensure_ascii=False, separators=(',', ':')) + '\n')


def clock(seconds):
    minutes, remainder = divmod(seconds, 60)
    hours, minutes = divmod(int(minutes), 60)
    return f'{hours:02d}:{minutes:02d}:{remainder:06.3f}'


def time_arg(value):
    try:
        parts = value.split(':')
        if len(parts) > 3:
            raise ValueError
        seconds = sum(float(number) * 60**i for i, number in enumerate(reversed(parts)))
        if not math.isfinite(seconds) or seconds < 0:
            raise ValueError
        return seconds
    except ValueError as error:
        raise argparse.ArgumentTypeError('Use seconds or hh:mm:ss.mmm') from error


def probe(source):
    result = subprocess.run(
        ['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(source)],
        check=True, capture_output=True, text=True,
    )
    meta = json.loads(result.stdout)
    video = next((s for s in meta['streams'] if s['codec_type'] == 'video'
                  and not s.get('disposition', {}).get('attached_pic')), None)
    if video is None:
        raise ValueError('The file has no video stream.')
    audio = next((s for s in meta['streams'] if s['codec_type'] == 'audio'), None)
    raw_origin = meta['format'].get('start_time', video.get('start_time', '0'))
    origin = Fraction(raw_origin) if raw_origin != 'N/A' else Fraction(0)
    rotation = next((d['rotation'] for d in video.get('side_data_list', []) if 'rotation' in d), 0)
    w, h = (video['height'], video['width']) if rotation % 180 else (video['width'], video['height'])
    raw_duration = meta['format'].get('duration', 'N/A')
    duration = float(raw_duration) if raw_duration != 'N/A' else None
    if 'matroska' in meta['format'].get('format_name', ''):
        # Matroska DURATION tags written by FFmpeg denote the last timestamp.
        ends = [(s.get('tags') or {}).get('DURATION') for s in (video, audio) if s]
        valid = [time_arg(t) for t in ends if t and re.fullmatch(r'\d+:\d+:\d+(\.\d+)?', t)]
        if valid and max(valid) > float(origin):
            duration = max(valid) - float(origin)
    return video, audio, origin, duration, (w, h)


def frames(source, video, origin, start, end, sample, size, timestamps):
    """Decode one frame at a time. showinfo sees PTS before the raw muxer."""
    w, h = size
    absolute_start = float(origin) + start
    filters = [f'gte(t,{absolute_start:.9f})']
    if end is not None:
        filters.append(f'lt(t,{float(origin)+end:.9f})')
    select = '*'.join(filters)
    chain = [f"select='{select}'", 'showinfo@source=checksum=0']
    if sample:
        chain.append(f"select='isnan(prev_selected_t)+gte(t-prev_selected_t,{1/sample-1e-8:.10f})'")
    chain.extend((f'scale={w}:{h}', 'showinfo@sampled=checksum=0'))
    command = ['ffmpeg', '-nostdin', '-nostats', '-hide_banner', '-loglevel', 'info', '-copyts']
    if start > 0:
        command += ['-ss', f'{start:.9f}']
    if end is not None:
        command += ['-t', f'{end-start:.9f}']
    command += ['-i', str(source), '-map', f'0:{video["index"]}', '-an', '-sn',
                '-vf', ','.join(chain),
                '-fps_mode', 'passthrough', '-pix_fmt', 'bgr24', '-threads', '1']
    command += ['-f', 'rawvideo', 'pipe:1']
    process = subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    details, tail = Queue(), deque(maxlen=12)

    def read_metadata():
        bases = dict.fromkeys(('source', 'sampled'), Fraction(video['time_base']))
        for raw in process.stderr:
            line = raw.decode(errors='replace')
            logger = re.search(r'\[showinfo@(source|sampled) @ ', line)
            if not logger:
                if line.strip():
                    tail.append(line.strip())
                continue
            kind = logger[1]
            if match := TIME_BASE.search(line):
                bases[kind] = Fraction(match[1])
            elif match := FRAME_PTS.search(line):
                frame_number, pts = int(match[1]), int(match[2])
                base, picture_type = bases[kind], match[3]
                if kind == 'source':
                    write_jsonl(timestamps, {'number': frame_number + 1, 'source_pts': pts,
                                'source_time_base': str(base), 'picture_type': picture_type,
                                'time_s': round(float(pts * base - origin), 9)})
                else:
                    details.put((pts, base, picture_type))
        details.put(None)

    worker = Thread(target=read_metadata, daemon=True)
    worker.start()
    try:
        frame_bytes = w * h * 3
        while data := process.stdout.read(frame_bytes):
            position = details.get()
            if len(data) != frame_bytes:
                raise RuntimeError(f'FFmpeg returned {len(data)} of {frame_bytes} expected frame bytes.')
            if position is None:
                raise RuntimeError('FFmpeg returned a frame with missing PTS.\n' + '\n'.join(tail))
            pts, time_base, frame_type = position
            rgba = np.frombuffer(data, dtype=np.uint8).reshape(h, w, 3)
            yield rgba, pts, time_base, frame_type
        if process.wait():
            raise RuntimeError('FFmpeg video decoding failed.\n' + '\n'.join(tail))
    finally:
        process.stdout.close()
        if process.poll() is None:
            process.terminate()
            try:
                process.wait(timeout=3)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()
        worker.join()
        process.stderr.close()


def change(previous, frame):
    small = cv2.resize(frame, (160, 96), interpolation=cv2.INTER_AREA)
    lab = cv2.cvtColor(small, cv2.COLOR_BGR2LAB)
    if previous is None:
        return lab, 0.0, []
    delta = cv2.absdiff(lab, previous)
    mask = ((delta[:, :, 0] > 17) | (delta[:, :, 1] > 14) | (delta[:, :, 2] > 14))
    grid = mask.reshape(3, 32, 4, 40).mean(axis=(1, 3))
    areas = [{'column': int(x) + 1, 'row': int(y) + 1, 'difference': round(float(grid[y, x]), 3)}
             for y, x in zip(*np.where(grid >= .13))]
    return lab, float(mask.mean()), areas


def colors(frame):
    small = cv2.resize(frame, (60, 42), interpolation=cv2.INTER_AREA)
    # Quantised RGB buckets. Approximate source palette of the saved frame.
    rgb = cv2.cvtColor(small, cv2.COLOR_BGR2RGB)
    bins = (rgb // 32).reshape(-1, 3)
    common = Counter(map(tuple, bins)).most_common(5)
    return ['#' + ''.join(f'{int(channel)*32+16:02X}' for channel in key) for key, _ in common]


def speech(source, audio, origin, start, end, model, language, directory):
    if model is None or end <= start:
        return []
    with TemporaryDirectory(dir=directory) as work:
        wav = Path(work) / 'audio.wav'
        absolute = float(origin) + start
        audio_filter = f'asetpts=PTS-({absolute:.9f})/TB,aresample=16000:async=1:first_pts=0'
        command = ['ffmpeg', '-nostdin', '-v', 'error', '-copyts', '-ss', f'{start:.9f}',
                   '-i', str(source), '-map', f'0:{audio["index"]}', '-vn', '-af', audio_filter,
                   '-ac', '1', '-ar', '16000', '-t', f'{end-start:.9f}', str(wav)]
        subprocess.run(command, check=True)
        if wav.stat().st_size < 1200:
            return []
        with wave.open(str(wav), 'rb') as pcm:
            samples = np.frombuffer(pcm.readframes(pcm.getnframes()), dtype='<i2').astype(np.float32) / 32768
        segments, info = model.transcribe(samples, language=language, vad_filter=True, beam_size=2)
        return [{'type': 'speech', 'time_s': round(start + segment.start, 6),
                 'end_s': round(min(end, start + segment.end), 6),
                 'source_seconds': round(float(origin) + start + segment.start, 6),
                 'language': info.language, 'text': segment.text.strip()}
                for segment in segments if segment.start < end - start and segment.text.strip()]


def sheets(directory, records, dimensions):
    outputs = []
    width, height = dimensions
    if height > width:
        columns, tile_w, tile_h = 4, 170, min(320, round(160 * height / width) + 29)
    else:
        columns, tile_w, tile_h = 3, 300, 200
    for n, offset in enumerate(range(0, len(records), 12), 1):
        group = records[offset:offset+12]
        sheet = np.full((tile_h * math.ceil(len(group) / columns), tile_w * columns, 3),
                        (26, 21, 31), np.uint8)
        for i, record in enumerate(group):
            original = cv2.imread(str(directory / record['image']))
            h, w = original.shape[:2]
            ratio = min((tile_w - 10) / w, (tile_h - 29) / h)
            thumb = cv2.resize(original, (max(1, int(w*ratio)), max(1, int(h*ratio))),
                               interpolation=cv2.INTER_AREA)
            x, y = (i % columns) * tile_w, (i // columns) * tile_h
            cw = x + (tile_w - thumb.shape[1]) // 2
            sheet[y+4:y+4+thumb.shape[0], cw:cw+thumb.shape[1]] = thumb
            label = f'{clock(record["time_s"])}  {record["reason"]}  #{record["number"]}'
            font = cv2.FONT_HERSHEY_SIMPLEX
            (label_width, _), _ = cv2.getTextSize(label, font, .43, 1)
            scale = .43 * min(1, (tile_w-14) / label_width)
            cv2.putText(sheet, label, (x+7,y+tile_h-9), font, scale, (238,232,250), 1)
        filename = f'contact-{n:03}.jpg'
        cv2.imwrite(str(directory / filename), sheet, [cv2.IMWRITE_JPEG_QUALITY, 90])
        outputs.append(filename)
    return outputs


def analyse(args, source, root):
    video, audio, origin, duration, dimensions = probe(source)
    start, end = args.start, args.end if args.end is not None else duration
    if args.mode == 'inspect' and (args.end is None or end - start > 120):
        raise ValueError('Inspect requires an explicit range of at most 120 seconds.')
    if end is not None and duration is not None:
        end = min(end, duration)
    if end is not None and start >= end:
        raise ValueError('The start must be before the end of the selected video range.')
    ratio = min(1, args.size / max(dimensions))
    size = tuple(max(2, round(d * ratio / 2) * 2) for d in dimensions)
    model = None
    if audio is not None and not args.no_speech and args.mode == 'analyse':
        try:
            from faster_whisper import WhisperModel
        except ImportError as exc:
            raise RuntimeError('Install scripts/video-requirements.txt to transcribe the audio locally.') from exc
        model = WhisperModel(args.whisper_model, device='cpu', compute_type='int8',
                             download_root=str(args.model_cache), local_files_only=args.offline)
    root.mkdir(parents=True)
    meta = {'source': str(source), 'bytes': source.stat().st_size, 'original_dimensions': dimensions,
            'analysis_dimensions': size, 'source_origin': str(origin), 'duration_s': duration,
            'requested_start_s': start, 'requested_end_s': end, 'sample_fps': args.fps,
            'audio_stream': audio is not None, 'local_whisper': args.whisper_model if model else None}
    (root / 'source.json').write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding='utf-8')
    with (root / 'index.jsonl').open('w', encoding='utf-8') as index, \
         (root / 'timeline.jsonl').open('w', encoding='utf-8') as timeline, \
         (root / 'timestamps.jsonl').open('w', encoding='utf-8') as timestamps, \
         (root / 'keyframes.jsonl').open('w', encoding='utf-8') as keyframes:
        number, chunk_index = 0, 0
        previous, chunk, last = None, None, start
        records = []
        last_saved = -math.inf

        def finish_chunk(bound):
            base = start + chunk_index * args.chunk
            if bound <= base:
                return
            folder = root / f'chunk-{chunk_index+1:04}'
            folder.mkdir(exist_ok=True)
            spoken = speech(source, audio, origin, base, bound, model, args.language, folder)
            pages = sheets(folder, records, dimensions=size)
            (folder / 'events.json').write_text(
                json.dumps(sorted([*records, *spoken], key=lambda v:v['time_s']), ensure_ascii=False, indent=2),
                encoding='utf-8',
            )
            for event in sorted([*records, *spoken], key=lambda v:v['time_s']):
                write_jsonl(timeline, {'chunk': folder.name, **event})
            write_jsonl(index, {'folder': folder.name, 'from': base, 'to': bound,
                                'frames': len(records), 'speech_segments': len(spoken), 'contact_sheets': pages})
            index.flush()
            timeline.flush()
            keyframes.flush()
            print(f'{folder.name} {clock(base)}–{clock(bound)} · {len(records)} frames · {len(spoken)} speech',
                  flush=True)

        for frame, pts, time_base, frame_type in frames(source, video, origin, start, end, args.fps, size, timestamps):
            elapsed = max(start, float(pts * time_base - origin))
            if end is not None and elapsed >= end:
                break
            last = elapsed
            while elapsed >= start + (chunk_index+1) * args.chunk:
                finish_chunk(start + (chunk_index+1) * args.chunk)
                chunk_index += 1
                records = []
                chunk = None
            previous, difference, areas = change(previous, frame)
            if args.mode != 'inspect' and (difference >= args.change
                    or max((area['difference'] for area in areas), default=0) >= .35):
                reason = 'cut' if difference >= .42 else 'change'
            elif not records:
                reason = 'opening'
            elif args.mode == 'inspect':
                reason = 'detail'
            elif elapsed - last_saved >= args.checkpoint:
                reason = 'checkpoint'
            else:
                continue
            if chunk is None:
                chunk = root / f'chunk-{chunk_index+1:04}'
                (chunk / 'frames').mkdir(parents=True, exist_ok=True)
            number += 1
            filename = f'frames/{number:07d}.jpg'
            if not cv2.imwrite(str(chunk / filename), frame, [cv2.IMWRITE_JPEG_QUALITY, 94]):
                raise RuntimeError(f'Could not write the frame to {chunk / filename}')
            event = {'type': 'frame', 'number': number, 'time_s': round(elapsed, 6), 'clock': clock(elapsed),
                     'source_pts': pts, 'source_time_base': str(time_base),
                     'source_seconds': round(float(pts*time_base), 9), 'picture_type': frame_type,
                     'reason': reason, 'changed': round(difference, 3), 'areas': areas,
                     'palette': colors(frame), 'image': filename}
            records.append(event)
            write_jsonl(keyframes, {'chunk': chunk.name, **event})
            last_saved = elapsed
        if number == 0:
            raise RuntimeError('No video frames found in the selected range.')
        stop = end if end is not None else last + 1 / max(args.fps, 1)
        while stop > start + (chunk_index+1) * args.chunk:
            finish_chunk(start + (chunk_index+1) * args.chunk)
            chunk_index += 1
            records = []
        finish_chunk(stop)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode', choices=('analyse', 'inspect'))
    parser.add_argument('video', help='A filename within video_input or an explicit file path')
    parser.add_argument('--start', type=time_arg, default=0)
    parser.add_argument('--end', type=time_arg)
    parser.add_argument('--fps', type=float, help='Maximum sample rate. Use 0 for every decoded frame in inspect.')
    parser.add_argument('--chunk', type=float, default=90, help='Seconds per part')
    parser.add_argument('--change', type=float, default=.075, help='Global changed-pixel threshold')
    parser.add_argument('--checkpoint', type=float, default=8, help='Maximum time between saved sample frames')
    parser.add_argument('--size', type=int, default=680, help='Long side of saved frame, in pixels')
    parser.add_argument('--no-speech', action='store_true')
    parser.add_argument('--whisper-model', default='base', help='Local faster-whisper model name or model directory')
    parser.add_argument('--language', help='Force the language only when known')
    parser.add_argument('--model-cache', type=Path, default=ROOT/'.video_analysis'/'models')
    parser.add_argument('--offline', action='store_true', help='Use cached model weights only')
    parser.add_argument('--output', type=Path, help='New output directory')
    args = parser.parse_args()
    if args.fps is None:
        args.fps = 2 if args.mode == 'analyse' else 12
    if not math.isfinite(args.fps) or args.fps < 0 or args.mode == 'analyse' and not args.fps:
        parser.error('Use a positive --fps, or 0 with inspect.')
    if not all(map(math.isfinite, (args.chunk, args.change, args.checkpoint))) or not (
        0 < args.chunk <= 300 and 0 < args.change <= 1 and args.checkpoint > 0 and args.size >= 32
    ):
        parser.error('Invalid chunk, threshold, checkpoint or image size.')
    source = Path(args.video).expanduser()
    if not source.is_absolute() and not source.is_file():
        source = ROOT / 'video_input' / source
    try:
        source = source.resolve(strict=True)
        if not source.is_file():
            raise ValueError('Select a local video file.')
        options = (args.mode, args.start, args.end, args.fps, args.chunk, args.change,
                   args.checkpoint, args.size, args.no_speech, args.language, args.whisper_model)
        identity = hashlib.sha256(f'{source}:{source.stat().st_mtime_ns}:{options}'.encode()).hexdigest()[:12]
        output = (args.output or ROOT/'.video_analysis'/f'{source.stem}-{identity}').resolve()
        if output.exists():
            raise ValueError(f'Output already exists: {output}. Choose a new directory with --output.')
        analyse(args, source, output)
        print(output)
    except (OSError, ValueError, RuntimeError, subprocess.CalledProcessError) as error:
        print(str(error), file=sys.stderr)
        if isinstance(error, subprocess.CalledProcessError) and error.stderr:
            print(error.stderr, file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
