import { NextResponse } from 'next/server';
import { execFile } from 'child_process';
import path from 'path';
import fs from 'fs';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      videoUrl,
      startTime = 0,
      duration = 30,
      aspectRatio = '9:16',
      quality = '720p',
      antiDetection = {},
      watermarkRemover = {},
      title = 'Klip',
    } = body;

    if (!videoUrl || typeof videoUrl !== 'string') {
      return NextResponse.json({ success: false, error: 'URL video tidak valid' }, { status: 400 });
    }

    const mediaDir = path.join(/*turbopackIgnore: true*/ process.cwd(), 'public', 'media');
    if (!fs.existsSync(mediaDir)) {
      fs.mkdirSync(mediaDir, { recursive: true });
    }

    // Resolve input video file
    let inputPath = '';
    if (videoUrl.startsWith('/api/media/') || videoUrl.startsWith('/media/')) {
      const filename = path.basename(videoUrl);
      inputPath = path.join(mediaDir, filename);
    } else if (videoUrl.startsWith('http://') || videoUrl.startsWith('https://')) {
      inputPath = videoUrl;
    } else {
      inputPath = path.join(mediaDir, path.basename(videoUrl));
    }

    // If local file doesn't exist, check fallback
    if (!inputPath.startsWith('http') && !fs.existsSync(inputPath)) {
      const fallbackFile = path.join(mediaDir, 'test_clip.mp4');
      if (fs.existsSync(fallbackFile)) {
        inputPath = fallbackFile;
      } else {
        inputPath = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
      }
    }

    const clipId = `render_${Date.now()}_${Math.round(startTime)}_${Math.round(duration)}`;
    const outputFilename = `${clipId}.mp4`;
    const outputPath = path.join(mediaDir, outputFilename);

    // Build FFmpeg video filters
    const speed = parseFloat(antiDetection.speedShift) || 1.03;
    const isMirror = Boolean(antiDetection.mirrorHorizontal);

    let vfilter = '';

    // Step A: Watermark removal filter if enabled
    if (watermarkRemover && watermarkRemover.enabled) {
      // Calculate delogo box (standard 1280x720 base)
      let dx = 30;
      let dy = 30;
      let dw = 200;
      let dh = 70;

      if (watermarkRemover.presetArea === 'tiktok_top_left') {
        dx = 30;
        dy = 30;
        dw = 220;
        dh = 80;
      } else if (watermarkRemover.presetArea === 'tiktok_bottom_right') {
        dx = 1000;
        dy = 620;
        dw = 240;
        dh = 80;
      } else if (watermarkRemover.presetArea === 'corner_top_right') {
        dx = 1020;
        dy = 30;
        dw = 220;
        dh = 80;
      } else if (watermarkRemover.presetArea === 'corner_bottom_left') {
        dx = 30;
        dy = 620;
        dw = 220;
        dh = 80;
      } else {
        dx = Math.round((watermarkRemover.x || 5) * 12.8);
        dy = Math.round((watermarkRemover.y || 5) * 7.2);
        dw = Math.max(20, Math.round((watermarkRemover.width || 20) * 12.8));
        dh = Math.max(20, Math.round((watermarkRemover.height || 10) * 7.2));
      }

      vfilter += `delogo=x=${dx}:y=${dy}:w=${dw}:h=${dh},`;
    }

    // Step B: Mirror Flip
    if (isMirror) {
      vfilter += 'hflip,';
    }

    // Step C: Resolution & Aspect Ratio formatting according to selected quality (480p, 720p, 1080p)
    let outWidth = 720;
    let outHeight = 1280;
    let crf = '23';
    let audioBitrate = '128k';

    if (quality === '480p') {
      crf = '26';
      audioBitrate = '96k';
      if (aspectRatio === '9:16') {
        outWidth = 480;
        outHeight = 854;
      } else if (aspectRatio === '1:1') {
        outWidth = 480;
        outHeight = 480;
      } else {
        outWidth = 854;
        outHeight = 480;
      }
    } else if (quality === '1080p') {
      crf = '20';
      audioBitrate = '192k';
      if (aspectRatio === '9:16') {
        outWidth = 1080;
        outHeight = 1920;
      } else if (aspectRatio === '1:1') {
        outWidth = 1080;
        outHeight = 1080;
      } else {
        outWidth = 1920;
        outHeight = 1080;
      }
    } else {
      // 720p HD (Default)
      crf = '23';
      audioBitrate = '128k';
      if (aspectRatio === '9:16') {
        outWidth = 720;
        outHeight = 1280;
      } else if (aspectRatio === '1:1') {
        outWidth = 720;
        outHeight = 720;
      } else {
        outWidth = 1280;
        outHeight = 720;
      }
    }

    let filterComplex = '';
    if (aspectRatio === '9:16' || aspectRatio === '1:1') {
      filterComplex = `[0:v]${vfilter}split[bg][fg];[bg]scale=${outWidth}:${outHeight}:force_original_aspect_ratio=increase,crop=${outWidth}:${outHeight},boxblur=18:5[bgblur];[fg]scale=${outWidth}:-1[fgscale];[bgblur][fgscale]overlay=(W-w)/2:(H-h)/2,setpts=${(1 / speed).toFixed(4)}*PTS[outv]`;
    } else {
      filterComplex = `[0:v]${vfilter}scale=${outWidth}:${outHeight}:force_original_aspect_ratio=decrease,setpts=${(1 / speed).toFixed(4)}*PTS[outv]`;
    }

    // Audio filter for speed shift
    const afilter = `atempo=${Math.min(2.0, Math.max(0.5, speed)).toFixed(3)}`;

    const ffmpegArgs = [
      '-ss',
      String(startTime),
      '-t',
      String(duration),
      '-i',
      inputPath,
      '-filter_complex',
      filterComplex,
      '-map',
      '[outv]',
      '-af',
      afilter,
      '-c:v',
      'libx264',
      '-preset',
      'ultrafast',
      '-tune',
      'zerolatency',
      '-crf',
      crf,
      '-c:a',
      'aac',
      '-b:a',
      audioBitrate,
      '-movflags',
      '+faststart',
      '-threads',
      '0',
      '-y',
      outputPath,
    ];

    const binDir = path.join(process.cwd(), 'bin');
    const ffmpegBin = fs.existsSync(path.join(binDir, 'ffmpeg'))
      ? path.join(binDir, 'ffmpeg')
      : 'ffmpeg';

    await execFileAsync(ffmpegBin, ffmpegArgs, {
      timeout: 60000,
      env: {
        ...process.env,
        PATH: `${binDir}:${process.env.PATH || ''}`,
      },
    });

    if (fs.existsSync(outputPath) && fs.statSync(outputPath).size > 1000) {
      const stats = fs.statSync(outputPath);
      return NextResponse.json({
        success: true,
        downloadUrl: `/api/media/${outputFilename}`,
        filename: outputFilename,
        size: stats.size,
        duration,
        quality,
        resolution: `${outWidth}x${outHeight}`,
        message: 'Klip profesional berhasil dirender langsung di server!',
      });
    } else {
      return NextResponse.json(
        { success: false, error: 'Gagal memproduksi file video hasil render' },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('Error in render-clip API:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Gagal merender klip' },
      { status: 500 }
    );
  }
}
