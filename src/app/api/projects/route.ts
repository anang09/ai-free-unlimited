import { NextResponse } from 'next/server';
import { getDb } from '@/db';
import { projects, clips, presets } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';

// GET all projects with their clips
export async function GET() {
  try {
    const allProjects = await getDb().select().from(projects).orderBy(desc(projects.createdAt));
    const allClips = await getDb().select().from(clips).orderBy(desc(clips.createdAt));

    // Combine projects with their clips
    const result = allProjects.map((p) => ({
      ...p,
      clips: allClips.filter((c) => c.projectId === p.id),
    }));

    return NextResponse.json({ success: true, projects: result });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ success: false, error: 'Gagal mengambil data proyek' }, { status: 500 });
  }
}

// POST create new project
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, sourceType, sourceUrl, videoDuration, thumbnailUrl } = body;

    if (!title || !sourceType) {
      return NextResponse.json({ success: false, error: 'Judul dan tipe sumber wajib diisi' }, { status: 400 });
    }

    const [newProject] = await getDb()
      .insert(projects)
      .values({
        title,
        sourceType,
        sourceUrl: sourceUrl || '',
        videoDuration: videoDuration || 0,
        thumbnailUrl: thumbnailUrl || '',
        status: 'ready',
      })
      .returning();

    return NextResponse.json({ success: true, project: newProject });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json({ success: false, error: 'Gagal membuat proyek' }, { status: 500 });
  }
}
