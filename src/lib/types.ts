export interface AntiDetectionConfig {
  preset: string;
  speedShift: number; // e.g. 1.03 for 103%
  zoomScale: number; // e.g. 1.04 for 104%
  mirrorHorizontal: boolean;
  noiseGrain: number; // 0 to 100
  colorGrade: 'none' | 'subtle_warm' | 'subtle_cool' | 'cinematic' | 'contrast_boost' | 'vignette';
  brightnessShift: number; // 0.95 to 1.1
  audioPitchShift: number; // -1 to +1
  blurBackground: boolean;
  watermarkOverlay: boolean;
  metadataScrubbed: boolean;
}

export type TextStyleModel =
  | 'hormozi' // Alex Hormozi (Bold Yellow + Heavy Black Stroke)
  | 'mrbeast' // MrBeast (Emerald Green Glow + White Bold)
  | 'breaking' // Breaking News Badge Banner
  | 'neon' // Cyber Neon Glow (Cyan / Magenta)
  | 'pop3d' // 3D Pop Gradient + Drop Shadow
  | 'minimal' // Clean Frosted Dark Capsule
  | 'meme'; // Classic Top Meme Header

export interface TextOverlay {
  id: string;
  text: string;
  style: TextStyleModel;
  position: 'top' | 'middle' | 'bottom' | 'custom';
  posY?: number; // 0 - 100%
  fontSize: number; // 18 - 56
  color: string;
  bgColor: string;
  outlineColor?: string;
  fontFamily?: string;
  isThumbnailTitle?: boolean;
}

export interface KaraokeSubtitleConfig {
  enabled: boolean;
  style: 'hormozi_yellow' | 'karaoke_bounce' | 'neon_cyan' | 'beast_green' | 'clean_white';
  fontSize: number;
  position: 'bottom' | 'middle';
  highlightColor: string;
  normalColor: string;
  sampleTranscript: Array<{ time: number; words: string }>;
}

export interface WatermarkRemoverConfig {
  enabled: boolean;
  method: 'smart_blur' | 'inpaint_patch' | 'mosaic' | 'edge_crop';
  presetArea: 'tiktok_top_left' | 'tiktok_bottom_right' | 'corner_top_right' | 'corner_bottom_left' | 'custom';
  x: number; // 0 to 100%
  y: number; // 0 to 100%
  width: number; // 0 to 100%
  height: number; // 0 to 100%
  blurRadius: number; // 5 to 40
  feather: number; // 0 to 20
}

export interface AudioConfig {
  customAudioFile?: File | null;
  customAudioUrl?: string;
  customAudioName?: string;
  originalVolume: number; // 0 - 150%
  bgmVolume: number; // 0 - 150%
  audioLoop: boolean;
}

export type LayoutMode = 'auto_face' | 'split_cam_gaming' | 'split_podcast' | 'full_reframe';

export type VideoQuality = '480p' | '720p' | '1080p';

export interface ViralMetadata {
  youtubeTitle: string;
  tiktokCaption: string;
  reelsCaption: string;
  hashtags: string[];
  bestTimeWIB: string;
  hookSummary: string;
}

export interface ViralMoment {
  id: string;
  title: string;
  startTime: number;
  endTime: number;
  duration: number;
  viralScore: number;
  hookType: string;
  reason: string;
  energyLevel: 'extreme' | 'high' | 'medium';
}

export interface ClipItem {
  id?: number | string;
  projectId?: number;
  title: string;
  startTime: number;
  endTime: number;
  duration: number;
  viralScore: number;
  hookType: string;
  aspectRatio: '9:16' | '1:1' | '16:9';
  layoutMode: LayoutMode;
  faceTrackingX: number; // -50 to 50 shift
  quality?: VideoQuality;
  karaoke: KaraokeSubtitleConfig;
  antiDetection: AntiDetectionConfig;
  watermarkRemover: WatermarkRemoverConfig;
  textOverlays: TextOverlay[];
  audio: AudioConfig;
  viralMetadata?: ViralMetadata;
  exportedUrl?: string;
}

export interface VideoProject {
  id: number;
  title: string;
  sourceType: 'upload' | 'youtube' | 'facebook' | 'instagram';
  sourceUrl?: string;
  videoDuration: number;
  thumbnailUrl?: string;
  status: string;
  createdAt: string;
  clips?: ClipItem[];
}
