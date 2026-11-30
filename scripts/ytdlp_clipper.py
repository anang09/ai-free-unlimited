#!/usr/bin/env python3
import sys
import os
import json
import subprocess
import hashlib
import re
import shutil

# Ensure /app/bin is at the front of PATH for ffmpeg, ffprobe, deno, and yt-dlp
app_bin = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'bin'))
if os.path.exists(app_bin):
    os.environ["PATH"] = f"{app_bin}:{os.environ.get('PATH', '')}"

def get_ytdlp_bin():
    local_bin = os.path.join(app_bin, 'yt-dlp')
    if os.path.exists(local_bin) and os.access(local_bin, os.X_OK):
        return local_bin
    which_bin = shutil.which('yt-dlp')
    if which_bin:
        return which_bin
    return 'yt-dlp'

def get_ffmpeg_bin():
    local_bin = os.path.join(app_bin, 'ffmpeg')
    if os.path.exists(local_bin) and os.access(local_bin, os.X_OK):
        return local_bin
    which_bin = shutil.which('ffmpeg')
    if which_bin:
        return which_bin
    return 'ffmpeg'

def clean_filename(s):
    return re.sub(r'[^a-zA-Z0-9_\-]', '', s)

def extract_info(url):
    try:
        ytdlp = get_ytdlp_bin()
        cmd = [
            ytdlp,
            '--ffmpeg-location', get_ffmpeg_bin(),
            '--dump-single-json',
            '--skip-download',
            '--no-playlist',
            '--no-warnings',
            '--no-check-certificates',
            '--socket-timeout', '20',
            url
        ]
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=35)
        if p.returncode == 0 and p.stdout.strip():
            # Parse json
            first_line = p.stdout.strip().splitlines()[0]
            data = json.loads(first_line)
            title = data.get('title') or 'Video Media'
            duration = float(data.get('duration') or 60.0)
            uploader = data.get('uploader') or data.get('channel') or data.get('creator') or 'Kreator Konten'
            thumbnail = data.get('thumbnail') or ''
            webpage_url = data.get('webpage_url') or url
            video_id = data.get('id') or clean_filename(hashlib.md5(url.encode()).hexdigest()[:10])

            return {
                'success': True,
                'id': video_id,
                'title': title,
                'duration': duration,
                'uploader': uploader,
                'thumbnail': thumbnail,
                'originalUrl': webpage_url
            }
        else:
            err_msg = p.stderr.strip() or 'Gagal mengekstrak info dari URL video'
            return {'success': False, 'error': err_msg}
    except Exception as e:
        return {'success': False, 'error': str(e)}

def download_segment(url, out_path, start_sec=0, duration=30):
    try:
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        temp_id = hashlib.md5(f"{url}_{start_sec}_{duration}".encode()).hexdigest()[:8]
        temp_dir = os.path.join(os.path.dirname(out_path), 'temp')
        os.makedirs(temp_dir, exist_ok=True)
        temp_prefix = os.path.join(temp_dir, f"clip_{temp_id}")

        end_sec = max(5, start_sec + duration)
        ytdlp = get_ytdlp_bin()
        ffmpeg = get_ffmpeg_bin()

        # Step 1: Try fast section download with keyframe cut
        cmd = [
            ytdlp,
            '--ffmpeg-location', ffmpeg,
            '-f', '18/best[height<=720]/bestvideo[height<=720]+bestaudio/best',
            '--download-sections', f'*{start_sec}-{end_sec}',
            '--force-keyframes-at-cuts',
            '--no-playlist',
            '--no-part',
            '--no-warnings',
            '--no-check-certificates',
            '--socket-timeout', '30',
            url,
            '-o', f"{temp_prefix}.%(ext)s"
        ]

        p = subprocess.run(cmd, capture_output=True, text=True, timeout=90)

        # Look for downloaded section
        downloaded = [f for f in os.listdir(temp_dir) if f.startswith(f"clip_{temp_id}")]

        # Step 2: Fallback without section cut if site doesn't support sections
        if not downloaded:
            cmd_fallback = [
                ytdlp,
                '--ffmpeg-location', ffmpeg,
                '-f', '18/best[height<=480]/best',
                '--max-filesize', '60M',
                '--no-playlist',
                '--no-warnings',
                '--no-check-certificates',
                '--socket-timeout', '30',
                url,
                '-o', f"{temp_prefix}.%(ext)s"
            ]
            subprocess.run(cmd_fallback, capture_output=True, text=True, timeout=60)
            downloaded = [f for f in os.listdir(temp_dir) if f.startswith(f"clip_{temp_id}")]

        if not downloaded:
            return {'success': False, 'error': f"Gagal mengunduh video dari sumber: {p.stderr.strip()[:200]}"}

        raw_file = os.path.join(temp_dir, downloaded[0])

        # Step 3: Fast MP4 conversion using FFmpeg
        ffmpeg_cmd = [
            ffmpeg,
            '-ss', str(start_sec if '--download-sections' not in cmd else 0),
            '-t', str(duration),
            '-i', raw_file,
            '-threads', '0',
            '-c:v', 'libx264',
            '-c:a', 'aac',
            '-pix_fmt', 'yuv420p',
            '-preset', 'ultrafast',
            '-tune', 'zerolatency',
            '-crf', '24',
            '-movflags', '+faststart',
            '-y',
            out_path
        ]

        conv = subprocess.run(ffmpeg_cmd, capture_output=True, text=True, timeout=45)

        # Clean up temp file
        try:
            os.remove(raw_file)
        except:
            pass

        if os.path.exists(out_path) and os.path.getsize(out_path) > 1000:
            return {'success': True, 'path': out_path, 'size': os.path.getsize(out_path)}
        else:
            return {'success': False, 'error': f"Gagal memotong MP4 dengan FFmpeg: {conv.stderr.strip()[:200]}"}

    except Exception as e:
        return {'success': False, 'error': str(e)}

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print(json.dumps({'success': False, 'error': 'Argumen tidak lengkap'}))
        sys.exit(1)

    action = sys.argv[1]
    url = sys.argv[2]

    if action == 'info':
        res = extract_info(url)
        print(json.dumps(res))
    elif action == 'clip':
        out_file = sys.argv[3] if len(sys.argv) > 3 else 'public/media/output.mp4'
        start = float(sys.argv[4]) if len(sys.argv) > 4 else 0.0
        dur = float(sys.argv[5]) if len(sys.argv) > 5 else 30.0
        res = download_segment(url, out_file, start, dur)
        print(json.dumps(res))
    else:
        print(json.dumps({'success': False, 'error': 'Aksi tidak dikenal'}))
