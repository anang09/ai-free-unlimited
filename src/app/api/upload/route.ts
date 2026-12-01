import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'File tidak ditemukan' }, { status: 400 });
    }

    const mediaDir = path.join(process.cwd(), 'public', 'media');
    if (!fs.existsSync(mediaDir)) {
      fs.mkdirSync(mediaDir, { recursive: true });
    }

    const ext = path.extname(file.name) || (file.type.includes('audio') ? '.mp3' : '.mp4');
    const safeBaseName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 16) || 'upload';
    const filename = `${safeBaseName}_${Date.now().toString().slice(-6)}${ext}`;
    const filePath = path.join(mediaDir, filename);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    await fs.promises.writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/api/media/${filename}`,
      filename,
      size: buffer.length,
      message: 'File berhasil diunggah ke server!',
    });
  } catch (error: any) {
    console.error('Error in upload API:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Gagal mengunggah file' },
      { status: 500 }
    );
  }
}
