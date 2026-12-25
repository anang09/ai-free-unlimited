import { NextResponse } from 'next/server';
import { getDb } from '@/db';
import { clips } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    let result;
    if (projectId) {
      result = await getDb().select().from(clips).where(eq(clips.projectId, parseInt(projectId, 10)));
    } else {
      result = await getDb().select().from(clips);
    }

    return NextResponse.json({ success: true, clips: result });
  } catch (error) {
    console.error('Error fetching clips:', error);
    return NextResponse.json({ success: false, error: 'Gagal mengambil data klip' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      projectId,
      title,
      startTime,
      endTime,
      duration,
      viralScore,
      hookType,
      aspectRatio,
      antiDetectionSettings,
      watermarkRemoverSettings,
      layoutMode,
      textOverlays,
      audioSettings,
      exportedUrl,
    } = body;

    const [newClip] = await getDb()
      .insert(clips)
      .values({
        projectId: projectId || null,
        title: title || 'Klip Baru',
        startTime: startTime ?? 0,
        endTime: endTime ?? 30,
        duration: duration ?? 30,
        viralScore: viralScore ?? 88,
        hookType: hookType ?? 'Curiosity Gap',
        aspectRatio: aspectRatio ?? '9:16',
        layoutMode: layoutMode || 'auto_face',
        watermarkRemoverSettings: watermarkRemoverSettings ?? null,
        antiDetectionSettings: antiDetectionSettings ?? {
          preset: 'stealth',
          speedShift: 1.03,
          zoomScale: 1.04,
          mirrorHorizontal: false,
          noiseGrain: 15,
          colorGrade: 'subtle_warm',
          brightnessShift: 1.02,
          audioPitchShift: 0.3,
          watermarkOverlay: false,
          blurBackground: true,
          metadataScrubbed: true,
        },
        textOverlays: textOverlays ?? [],
        audioSettings: audioSettings ?? {
          originalVolume: 100,
          bgmVolume: 35,
          audioLoop: true,
        },
        exportedUrl: exportedUrl || null,
      })
      .returning();

    return NextResponse.json({ success: true, clip: newClip });
  } catch (error) {
    console.error('Error creating clip:', error);
    return NextResponse.json({ success: false, error: 'Gagal menyimpan klip' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const clipId = searchParams.get('id');

    if (!clipId) {
      return NextResponse.json({ success: false, error: 'ID klip tidak diberikan' }, { status: 400 });
    }

    await getDb().delete(clips).where(eq(clips.id, parseInt(clipId, 10)));
    return NextResponse.json({ success: true, message: 'Klip berhasil dihapus' });
  } catch (error) {
    console.error('Error deleting clip:', error);
    return NextResponse.json({ success: false, error: 'Gagal menghapus klip' }, { status: 500 });
  }
}
