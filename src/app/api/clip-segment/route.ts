import { NextResponse } from 'next/server';
import { execFile } from 'child_process';
import path from 'path';
import fs from 'fs';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

export async function POST(request: Request) {
  try {
    const { url, start = 0, duration = 30 } = await request.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ success: false, error: 'URL video tidak valid' }, { status: 400 });
    }

    const scriptPath = path.join(process.cwd(), 'scripts', 'ytdlp_clipper.py');
    const mediaDir = path.join(process.cwd(), 'public', 'media');
    if (!fs.existsSync(mediaDir)) {
      fs.mkdirSync(mediaDir, { recursive: true });
    }

    const clipId = `custom_${Math.round(start)}_${Math.round(duration)}_${Date.now().toString().slice(-5)}`;
    const outputFilename = `${clipId}.mp4`;
    const outputPath = path.join(mediaDir, outputFilename);

    const binDir = path.join(process.cwd(), 'bin');
    const execEnv = {
      ...process.env,
      PATH: `${binDir}:${process.env.PATH || ''}`,
    };

    const { stdout } = await execFileAsync(
      'python3',
      [scriptPath, 'clip', url.trim(), outputPath, String(start), String(duration)],
      { timeout: 90000, env: execEnv }
    );

    const res = JSON.parse(stdout.trim());

    if (res.success && fs.existsSync(outputPath)) {
      return NextResponse.json({
        success: true,
        streamUrl: `/api/media/${outputFilename}`,
        filename: outputFilename,
        size: res.size,
      });
    } else {
      return NextResponse.json(
        { success: false, error: res.error || 'Gagal memotong segmen video' },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('Error in clip-segment:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Gagal memproses segmen video' },
      { status: 500 }
    );
  }
}
