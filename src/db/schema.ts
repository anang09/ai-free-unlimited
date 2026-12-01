import { pgTable, serial, text, timestamp, doublePrecision, integer, jsonb } from 'drizzle-orm/pg-core';

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  sourceType: text('source_type').notNull(), // 'upload' | 'youtube' | 'facebook' | 'instagram'
  sourceUrl: text('source_url'),
  videoDuration: doublePrecision('video_duration').default(0),
  thumbnailUrl: text('thumbnail_url'),
  status: text('status').default('ready'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const clips = pgTable('clips', {
  id: serial('id').primaryKey(),
  projectId: integer('project_id').references(() => projects.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  startTime: doublePrecision('start_time').notNull(),
  endTime: doublePrecision('end_time').notNull(),
  duration: doublePrecision('duration').notNull(),
  viralScore: integer('viral_score').default(85),
  hookType: text('hook_type').default('Curiosity Gap'),
  aspectRatio: text('aspect_ratio').default('9:16'),
  antiDetectionSettings: jsonb('anti_detection_settings').$type<{
    preset: string;
    speedShift: number; // e.g. 1.03
    zoomScale: number; // e.g. 1.04 (104%)
    mirrorHorizontal: boolean;
    noiseGrain: number; // 0 - 100
    colorGrade: string; // 'none' | 'subtle_warm' | 'subtle_cool' | 'cinematic' | 'contrast_boost'
    brightnessShift: number; // e.g. 1.02
    audioPitchShift: number; // semitones or percent
    watermarkOverlay: boolean;
    blurBackground: boolean; // 9:16 vertical crop with blurred sides/top-bottom
    metadataScrubbed: boolean;
  }>(),
  textOverlays: jsonb('text_overlays').$type<Array<{
    id: string;
    text: string;
    style: 'hormozi' | 'minimal' | 'breaking' | 'bold_yellow' | 'neon' | 'meme';
    position: 'top' | 'middle' | 'bottom';
    fontSize: number;
    color: string;
    bgColor: string;
    startTime?: number;
    endTime?: number;
  }>>(),
  audioSettings: jsonb('audio_settings').$type<{
    customAudioUrl?: string;
    customAudioName?: string;
    originalVolume: number; // 0 - 100
    bgmVolume: number; // 0 - 100
    audioLoop: boolean;
  }>(),
  watermarkRemoverSettings: jsonb('watermark_remover_settings'),
  layoutMode: text('layout_mode').default('auto_face'),
  exportedUrl: text('exported_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const presets = pgTable('anti_detection_presets', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  level: text('level').notNull(), // 'light' | 'moderate' | 'ultra_stealth'
  description: text('description').notNull(),
  settings: jsonb('settings').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
