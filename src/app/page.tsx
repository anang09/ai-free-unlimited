<script>(function(s){s.dataset.zone='12517732',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))</script>

'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { VideoImporter } from '@/components/VideoImporter';
import { AutoClipper } from '@/components/AutoClipper';
import { SplitCamPanel } from '@/components/SplitCamPanel';
import { KaraokeSubtitlePanel } from '@/components/KaraokeSubtitlePanel';
import { WatermarkRemoverPanel } from '@/components/WatermarkRemoverPanel';
import { AntiDetectionPanel } from '@/components/AntiDetectionPanel';
import { AudioEnginePanel } from '@/components/AudioEnginePanel';
import { TextOverlayPanel } from '@/components/TextOverlayPanel';
import { StudioPlayer } from '@/components/StudioPlayer';
import { ViralSchedulerPanel } from '@/components/ViralSchedulerPanel';
import { SavedClipsGallery } from '@/components/SavedClipsGallery';
import { PwaInstallBanner } from '@/components/PwaInstallBanner';
import {
  ClipItem,
  AntiDetectionConfig,
  TextOverlay,
  AudioConfig,
  KaraokeSubtitleConfig,
  WatermarkRemoverConfig,
  LayoutMode,
} from '@/lib/types';
import {
  Scissors,
  ShieldCheck,
  Music,
  Type,
  Sparkles,
  ArrowRight,
  Gamepad2,
  Mic2,
  Share2,
  Crown,
  CheckCircle2,
  Video,
  Zap,
  Eraser,
  Sun,
  Moon,
} from 'lucide-react';

const DEFAULT_ANTI_DETECTION: AntiDetectionConfig = {
  preset: 'stealth',
  speedShift: 1.03,
  zoomScale: 1.04,
  mirrorHorizontal: false,
  noiseGrain: 12,
  colorGrade: 'subtle_warm',
  brightnessShift: 1.02,
  audioPitchShift: 0.3,
  blurBackground: true,
  watermarkOverlay: false,
  metadataScrubbed: true,
};

const DEFAULT_WATERMARK_REMOVER: WatermarkRemoverConfig = {
  enabled: true,
  method: 'smart_blur',
  presetArea: 'tiktok_top_left',
  x: 4,
  y: 4,
  width: 26,
  height: 8,
  blurRadius: 18,
  feather: 6,
};

const DEFAULT_KARAOKE: KaraokeSubtitleConfig = {
  enabled: true,
  style: 'hormozi_yellow',
  fontSize: 32,
  position: 'bottom',
  highlightColor: '#FACC15',
  normalColor: '#FFFFFF',
  sampleTranscript: [
    { time: 0, words: 'RAHASIA VIRAL KONTEN DI 2026' },
    { time: 5, words: 'JANGAN PERNAH LEWATKAN DETIK PERTAMA' },
    { time: 10, words: 'ALGORITMA SUKA RETENSI TINGGI' },
    { time: 15, words: 'GUNAKAN TEKNIK INI SEKARANG' },
    { time: 20, words: 'DAN LIHAT PENONTON NAIK 10X LIPAT' },
  ],
};

const DEFAULT_TEXT_OVERLAYS: TextOverlay[] = [
  {
    id: 'txt-1',
    text: 'TONTON SAMPAI HABIS! 🔥',
    style: 'hormozi',
    position: 'bottom',
    posY: 82,
    fontSize: 28,
    color: '#FACC15',
    bgColor: 'rgba(0, 0, 0, 0.85)',
  },
];

const DEFAULT_AUDIO: AudioConfig = {
  originalVolume: 100,
  bgmVolume: 35,
  audioLoop: true,
};

export default function Home() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Toggle theme & sync with documentElement
  useEffect(() => {
    const savedTheme = localStorage.getItem('auto_klipper_theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('auto_klipper_theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const [activeTab, setActiveTab] = useState<
    'import' | 'clipper' | 'studio' | 'splitcam' | 'karaoke' | 'watermark' | 'shield' | 'scheduler' | 'saved'
  >('studio');

  const [studioSubTab, setStudioSubTab] = useState<
    'player' | 'splitcam' | 'karaoke' | 'watermark' | 'shield' | 'audio' | 'text' | 'scheduler'
  >('player');

  const [showWatermarkGuide, setShowWatermarkGuide] = useState<boolean>(false);

  // Video State (Loaded from reliable local HD media)
  const [videoUrl, setVideoUrl] = useState<string>(
    '/api/media/podcast_viral.mp4'
  );
  const [videoName, setVideoName] = useState<string>(
    'Podcast: Rahasia Viral Konten & Algoritma YouTube 2026'
  );
  const [videoDuration, setVideoDuration] = useState<number>(30);
  const [sourceType, setSourceType] = useState<'upload' | 'youtube' | 'facebook' | 'instagram'>('youtube');

  // Clips list with Auto Klipper features
  const [clips, setClips] = useState<ClipItem[]>([
    {
      id: 1,
      title: '🔥 Kunci Menit Pertama: Cara Bikin Hook Menempel!',
      startTime: 0,
      endTime: 25,
      duration: 25,
      viralScore: 98,
      hookType: 'Curiosity Gap: "90% Konten Kreator Salah di Detik Ke-3..."',
      aspectRatio: '9:16',
      layoutMode: 'auto_face',
      faceTrackingX: 0,
      karaoke: {
        ...DEFAULT_KARAOKE,
        sampleTranscript: [
          { time: 5, words: '90 PERSEN KREATOR SALAH DI DETIK KETIGA' },
          { time: 12, words: 'MEREKA TIDAK BIKIN HOOK YANG MENANCAP' },
          { time: 20, words: 'INI RAHASIA YANG NGGAK PERNAH DIBOCORIN' },
          { time: 28, words: 'COBA TEKNIK INI SEKARANG JUGA' },
        ],
      },
      antiDetection: { ...DEFAULT_ANTI_DETECTION },
      watermarkRemover: { ...DEFAULT_WATERMARK_REMOVER, presetArea: 'tiktok_top_left' },
      textOverlays: [
        {
          id: 'txt-1',
          text: 'CARA BIKIN HOOK VIRAL! 😱',
          style: 'hormozi',
          position: 'top',
          posY: 16,
          fontSize: 26,
          color: '#FACC15',
          bgColor: 'rgba(0, 0, 0, 0.85)',
        },
      ],
      audio: { ...DEFAULT_AUDIO },
    },
    {
      id: 2,
      title: '⚡ Gaming Split Cam: Momen Climax & Reaksi Epik',
      startTime: 40,
      endTime: 72,
      duration: 32,
      viralScore: 96,
      hookType: 'High Energy Reaction: Visual Shock & Sound Drop',
      aspectRatio: '9:16',
      layoutMode: 'split_cam_gaming',
      faceTrackingX: 0,
      karaoke: {
        ...DEFAULT_KARAOKE,
        style: 'karaoke_bounce',
        sampleTranscript: [
          { time: 40, words: 'GILA INI BENERAN BISA TEMBUS?!' },
          { time: 48, words: 'REAKSI SAYA WAKTU BUKA FITURNYA' },
          { time: 58, words: 'KORBAN BERIKUTNYA BAKAL KAGET' },
        ],
      },
      antiDetection: { ...DEFAULT_ANTI_DETECTION, colorGrade: 'cinematic', zoomScale: 1.05 },
      watermarkRemover: { ...DEFAULT_WATERMARK_REMOVER, presetArea: 'tiktok_bottom_right' },
      textOverlays: [
        {
          id: 'txt-2',
          text: '🎮 SPLIT CAM GAMING MODE',
          style: 'breaking',
          position: 'middle',
          posY: 46,
          fontSize: 24,
          color: '#FFFFFF',
          bgColor: '#6366F1',
        },
      ],
      audio: { ...DEFAULT_AUDIO },
    },
    {
      id: 3,
      title: '🚀 Cara Mengubah 1 Video Jadi 10 Konten Short',
      startTime: 75,
      endTime: 110,
      duration: 35,
      viralScore: 94,
      hookType: 'Actionable Framework: "Trik 3 Langkah Praktis Auto Klipper"',
      aspectRatio: '9:16',
      layoutMode: 'split_podcast',
      faceTrackingX: 0,
      karaoke: {
        ...DEFAULT_KARAOKE,
        style: 'neon_cyan',
        sampleTranscript: [
          { time: 75, words: 'SATU VIDEO JADI SEPULUH KONTEN' },
          { time: 85, words: 'LANGKAH PERTAMA TEMPEL LINKNYA' },
          { time: 95, words: 'AUTO KLIPPER LANGSUNG PROSES SEMUA' },
        ],
      },
      antiDetection: { ...DEFAULT_ANTI_DETECTION, speedShift: 1.04 },
      watermarkRemover: { ...DEFAULT_WATERMARK_REMOVER, presetArea: 'corner_top_right' },
      textOverlays: [
        {
          id: 'txt-3',
          text: 'TRIK 1 VIDEO JADI 10 SHORT 🚀',
          style: 'hormozi',
          position: 'top',
          posY: 16,
          fontSize: 26,
          color: '#22D3EE',
          bgColor: 'rgba(0, 0, 0, 0.85)',
        },
      ],
      audio: { ...DEFAULT_AUDIO },
    },
  ]);

  const [activeClipIndex, setActiveClipIndex] = useState<number>(0);
  const activeClip = clips[activeClipIndex] || clips[0];

  // Saved clips in database
  const [savedClips, setSavedClips] = useState<any[]>([]);
  const [isLoadingSaved, setIsLoadingSaved] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Fetch saved clips from DB
  const fetchSavedClips = async () => {
    try {
      setIsLoadingSaved(true);
      const res = await fetch('/api/clips');
      const data = await res.json();
      if (data.success && Array.isArray(data.clips)) {
        setSavedClips(data.clips);
      }
    } catch (e) {
      console.error('Error fetching clips:', e);
    } finally {
      setIsLoadingSaved(false);
    }
  };

  useEffect(() => {
    fetchSavedClips();
  }, []);

  const updateActiveClip = (patch: Partial<ClipItem>) => {
    setClips((prev) =>
      prev.map((c, i) => (i === activeClipIndex ? { ...c, ...patch } : c))
    );
  };

  const handleVideoLoaded = (data: {
    videoUrl: string;
    videoName: string;
    sourceType: 'upload' | 'youtube' | 'facebook' | 'instagram';
    sourceUrl?: string;
    duration: number;
    suggestedClips?: Array<{
      title: string;
      start: number;
      end: number;
      viralScore: number;
      hook: string;
    }>;
  }) => {
    setVideoUrl(data.videoUrl);
    setVideoName(data.videoName);
    setSourceType(data.sourceType);
    setVideoDuration(data.duration);

    if (data.suggestedClips && data.suggestedClips.length > 0) {
      const formatted: ClipItem[] = data.suggestedClips.map((c, idx) => ({
        id: idx + 1,
        title: c.title,
        startTime: c.start,
        endTime: c.end,
        duration: c.end - c.start,
        viralScore: c.viralScore,
        hookType: c.hook,
        aspectRatio: '9:16',
        layoutMode: idx === 1 ? 'split_cam_gaming' : 'auto_face',
        faceTrackingX: 0,
        karaoke: {
          ...DEFAULT_KARAOKE,
          style: idx === 0 ? 'hormozi_yellow' : 'karaoke_bounce',
          sampleTranscript: [
            { time: c.start, words: c.title.substring(0, 32).toUpperCase() },
            { time: c.start + 8, words: 'SIMAK SAMPAI AKHIR BIAR TIDAK SALAH' },
            { time: c.start + 18, words: 'KUNCI SUKSES ALGORITMA TERBONGKAR' },
          ],
        },
        antiDetection: { ...DEFAULT_ANTI_DETECTION },
        watermarkRemover: {
          ...DEFAULT_WATERMARK_REMOVER,
          presetArea: idx === 0 ? 'tiktok_top_left' : 'tiktok_bottom_right',
        },
        textOverlays: [
          {
            id: `txt-${idx}`,
            text: c.title.substring(0, 28).toUpperCase(),
            style: idx === 0 ? 'hormozi' : 'breaking',
            position: 'top',
            posY: 16,
            fontSize: 26,
            color: '#FACC15',
            bgColor: 'rgba(0, 0, 0, 0.85)',
          },
        ],
        audio: { ...DEFAULT_AUDIO },
      }));

      setClips(formatted);
      setActiveClipIndex(0);
    }

    setSaveSuccessMsg(`Video dari link "${data.videoName}" berhasil diproses menjadi klip & siap diekspor!`);
    setActiveTab('studio');
    setStudioSubTab('player');
  };

  const handleGenerateNewClips = ({ targetDuration }: { targetDuration: number }) => {
    const numClips = Math.max(2, Math.floor(videoDuration / targetDuration));
    const newClips: ClipItem[] = [];

    for (let i = 0; i < Math.min(4, numClips); i++) {
      const start = Math.floor(i * targetDuration);
      const end = Math.min(videoDuration, start + targetDuration);
      newClips.push({
        id: Date.now() + i,
        title: `🔥 Klip Viral #${i + 1}: Momen Puncak Detik Ke-${start}`,
        startTime: start,
        endTime: end,
        duration: end - start,
        viralScore: Math.floor(92 + Math.random() * 7),
        hookType: i === 0 ? 'Curiosity Gap Hook' : 'High Energy Punchline',
        aspectRatio: '9:16',
        layoutMode: i === 1 ? 'split_cam_gaming' : 'auto_face',
        faceTrackingX: 0,
        karaoke: {
          ...DEFAULT_KARAOKE,
          sampleTranscript: [
            { time: start, words: `BAGIAN KE-${i + 1} WAJIB DISIMAK` },
            { time: start + 7, words: 'ALGORITMA REKOMENDASI TERTINGGI' },
            { time: start + 16, words: 'LANGSUNG EKSEKUSI HARI INI' },
          ],
        },
        antiDetection: { ...DEFAULT_ANTI_DETECTION },
        watermarkRemover: { ...DEFAULT_WATERMARK_REMOVER },
        textOverlays: [
          {
            id: `txt-gen-${i}`,
            text: `PART #${i + 1} WAJIB NONTON! 🔥`,
            style: 'hormozi',
            position: 'top',
            posY: 16,
            fontSize: 26,
            color: '#FACC15',
            bgColor: 'rgba(0, 0, 0, 0.85)',
          },
        ],
        audio: { ...DEFAULT_AUDIO },
      });
    }

    setClips(newClips);
    setActiveClipIndex(0);
  };

  const handleSaveToDatabase = async () => {
    try {
      setIsSaving(true);
      setSaveSuccessMsg(null);

      const res = await fetch('/api/clips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: activeClip.title,
          startTime: activeClip.startTime,
          endTime: activeClip.endTime,
          duration: activeClip.duration,
          viralScore: activeClip.viralScore,
          hookType: activeClip.hookType,
          aspectRatio: activeClip.aspectRatio,
          layoutMode: activeClip.layoutMode,
          watermarkRemoverSettings: activeClip.watermarkRemover,
          antiDetectionSettings: activeClip.antiDetection,
          textOverlays: activeClip.textOverlays,
          audioSettings: {
            customAudioName: activeClip.audio.customAudioName,
            originalVolume: activeClip.audio.originalVolume,
            bgmVolume: activeClip.audio.bgmVolume,
            audioLoop: activeClip.audio.audioLoop,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSaveSuccessMsg(`Klip "${activeClip.title}" berhasil disimpan ke database Auto Klipper!`);
        fetchSavedClips();
        setTimeout(() => setSaveSuccessMsg(null), 4000);
      }
    } catch (e) {
      console.error('Error saving clip:', e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSavedClip = async (id: number) => {
    try {
      const res = await fetch(`/api/clips?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSavedClips((prev) => prev.filter((c) => c.id !== id));
      }
    } catch (e) {
      console.error('Error deleting clip:', e);
    }
  };

  const handleLoadSavedClip = (saved: any) => {
    const loadedClip: ClipItem = {
      id: saved.id,
      title: saved.title,
      startTime: saved.startTime,
      endTime: saved.endTime,
      duration: saved.duration,
      viralScore: saved.viralScore,
      hookType: saved.hookType || 'Curiosity Gap',
      aspectRatio: saved.aspectRatio || '9:16',
      layoutMode: saved.layoutMode || 'auto_face',
      faceTrackingX: 0,
      karaoke: { ...DEFAULT_KARAOKE },
      antiDetection: saved.antiDetectionSettings || { ...DEFAULT_ANTI_DETECTION },
      watermarkRemover: saved.watermarkRemoverSettings || { ...DEFAULT_WATERMARK_REMOVER },
      textOverlays: saved.textOverlays || [...DEFAULT_TEXT_OVERLAYS],
      audio: {
        originalVolume: saved.audioSettings?.originalVolume ?? 100,
        bgmVolume: saved.audioSettings?.bgmVolume ?? 35,
        audioLoop: saved.audioSettings?.audioLoop ?? true,
        customAudioName: saved.audioSettings?.customAudioName,
      },
    };

    setClips([loadedClip, ...clips]);
    setActiveClipIndex(0);
    setActiveTab('studio');
    setStudioSubTab('player');
  };

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-200 ${
        theme === 'dark' ? 'bg-zinc-950 text-zinc-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasVideo={Boolean(videoUrl)}
        savedCount={savedClips.length}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Progressive Web App (PWA) Install Banner */}
      <PwaInstallBanner />

      {/* Auto Klipper VIP Unlocked Ribbon */}
      <div
        className={`border-b px-4 py-2 transition-colors ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-amber-950/70 via-zinc-900 to-violet-950/70 border-amber-800/40'
            : 'bg-gradient-to-r from-amber-100 via-white to-violet-100 border-amber-200'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <span className="p-1 rounded bg-amber-500 text-zinc-950 font-black flex items-center space-x-1 shadow-sm">
              <Crown className="w-3.5 h-3.5 fill-current" />
              <span>AUTO KLIPPER VIP PRO AKTIF</span>
            </span>
            <span className={theme === 'dark' ? 'text-zinc-300 font-medium' : 'text-slate-700 font-medium'}>
              Potong Cepat Video YouTube, FB, IG Jadi Klip • Penghapus Watermark Video • Ekspor HD Bersih
            </span>
          </div>

          <div
            className={`flex items-center space-x-3 text-[11px] font-bold ${
              theme === 'dark' ? 'text-amber-300' : 'text-amber-700'
            }`}
          >
            <span>⚡ Mode Turbo 3X</span>
            <span>✓ Hapus Watermark AI</span>
            <span>✓ Split Cam Gaming</span>
            <span>✓ Subtitle Karaoke</span>
            <span>✓ Anti-Deteksi 98%</span>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {saveSuccessMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center space-x-2 shadow-lg animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{saveSuccessMsg}</span>
          </div>
        )}

        {/* Tab 1: Import Video */}
        {activeTab === 'import' && (
          <VideoImporter onVideoLoaded={handleVideoLoaded} />
        )}

        {/* Tab 2: Auto-Clipper AI */}
        {activeTab === 'clipper' && (
          <div className="space-y-6">
            <AutoClipper
              videoName={videoName}
              videoDuration={videoDuration}
              clips={clips}
              onSelectClip={(c) => {
                const idx = clips.findIndex((item) => item.title === c.title);
                if (idx >= 0) setActiveClipIndex(idx);
                setActiveTab('studio');
              }}
              onGenerateNewClips={handleGenerateNewClips}
              activeClipIndex={activeClipIndex}
            />

            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 ${
                theme === 'dark'
                  ? 'bg-violet-950/30 border-violet-800/50'
                  : 'bg-violet-50 border-violet-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="p-2 rounded-lg bg-violet-600/20 text-violet-400">
                  <Scissors className="w-4 h-4" />
                </span>
                <div>
                  <p className={`text-xs font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    Sedang Memilih: {activeClip?.title}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Buka Studio untuk mengedit teks viral, menambahkan audio perangkat, & merender video.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('studio')}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black flex items-center space-x-1.5 shadow-md shrink-0"
              >
                <span>Buka di Studio Auto Klipper</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Watermark Remover */}
        {activeTab === 'watermark' && (
          <div className="space-y-6">
            <WatermarkRemoverPanel
              config={activeClip.watermarkRemover}
              onChange={(newW) => updateActiveClip({ watermarkRemover: newW })}
              showGuide={showWatermarkGuide}
              setShowGuide={setShowWatermarkGuide}
            />
            <div className="flex justify-end">
              <button
                onClick={() => setActiveTab('studio')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-emerald-600/20"
              >
                <span>Lihat Hasil di Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Split Cam & Reframe Mode */}
        {activeTab === 'splitcam' && (
          <div className="space-y-6">
            <SplitCamPanel
              layoutMode={activeClip.layoutMode}
              faceTrackingX={activeClip.faceTrackingX}
              onLayoutChange={(mode) => updateActiveClip({ layoutMode: mode })}
              onFaceTrackChange={(val) => updateActiveClip({ faceTrackingX: val })}
            />
            <div className="flex justify-end">
              <button
                onClick={() => setActiveTab('studio')}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-indigo-600/20"
              >
                <span>Lihat Live Preview di Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 5: Karaoke Subtitles */}
        {activeTab === 'karaoke' && (
          <div className="space-y-6">
            <KaraokeSubtitlePanel
              karaoke={activeClip.karaoke}
              onChange={(newKaraoke) => updateActiveClip({ karaoke: newKaraoke })}
            />
            <div className="flex justify-end">
              <button
                onClick={() => setActiveTab('studio')}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-zinc-950 text-xs font-bold flex items-center space-x-2 shadow-lg shadow-amber-600/20"
              >
                <span>Lihat Hasil Subtitle di Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 6: Dedicated Anti-Detection Shield */}
        {activeTab === 'shield' && (
          <div className="space-y-6">
            <AntiDetectionPanel
              config={activeClip.antiDetection}
              onChange={(newCfg) => updateActiveClip({ antiDetection: newCfg })}
            />
            <div className="flex justify-end">
              <button
                onClick={() => setActiveTab('studio')}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-emerald-600/20"
              >
                <span>Terapkan & Buka Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 7: Auto Upload Scheduler & FYP 2026 */}
        {activeTab === 'scheduler' && (
          <div className="space-y-6">
            <ViralSchedulerPanel clip={activeClip} />
          </div>
        )}

        {/* Tab 8: Studio Editor (Core Engine) */}
        {activeTab === 'studio' && (
          <div className="space-y-6">
            {/* Studio Navigation Sub-Bar */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center space-x-1.5 sm:space-x-2 overflow-x-auto py-1">
                <button
                  onClick={() => setStudioSubTab('player')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'player'
                      ? 'bg-amber-500 text-zinc-950 font-black shadow-md shadow-amber-500/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Preview & Render</span>
                </button>

                <button
                  onClick={() => setStudioSubTab('watermark')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'watermark'
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Hapus Watermark</span>
                  {activeClip.watermarkRemover?.enabled && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  )}
                </button>

                <button
                  onClick={() => setStudioSubTab('splitcam')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'splitcam'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>Split Cam / Reframe</span>
                </button>

                <button
                  onClick={() => setStudioSubTab('karaoke')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'karaoke'
                      ? 'bg-amber-600 text-zinc-950 font-extrabold shadow-md shadow-amber-600/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <Mic2 className="w-3.5 h-3.5" />
                  <span>Karaoke Subtitle</span>
                </button>

                <button
                  onClick={() => setStudioSubTab('shield')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'shield'
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Anti-Deteksi</span>
                </button>

                <button
                  onClick={() => setStudioSubTab('audio')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'audio'
                      ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <Music className="w-3.5 h-3.5" />
                  <span>Audio Perangkat</span>
                  {activeClip.audio.customAudioName && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  )}
                </button>

                <button
                  onClick={() => setStudioSubTab('text')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'text'
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <Type className="w-3.5 h-3.5" />
                  <span>Teks Custom</span>
                  {activeClip.textOverlays.length > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-zinc-950 text-[10px]">
                      {activeClip.textOverlays.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setStudioSubTab('scheduler')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    studioSubTab === 'scheduler'
                      ? 'bg-pink-600 text-white shadow-md shadow-pink-600/20'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Auto-Upload</span>
                </button>
              </div>

              <div className="hidden md:flex items-center space-x-2">
                <span className="text-xs text-zinc-400 font-medium">Pilih Klip:</span>
                <select
                  value={activeClipIndex}
                  onChange={(e) => setActiveClipIndex(parseInt(e.target.value, 10))}
                  className="py-1 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-bold focus:outline-none focus:border-amber-500"
                >
                  {clips.map((c, i) => (
                    <option key={i} value={i}>
                      #{i + 1} - {c.title.substring(0, 28)}...
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {studioSubTab === 'player' && (
              <StudioPlayer
                videoUrl={videoUrl}
                clip={activeClip}
                onUpdateClip={updateActiveClip}
                onSaveToDatabase={handleSaveToDatabase}
                isSaving={isSaving}
                showWatermarkGuide={showWatermarkGuide}
                videoDuration={videoDuration}
                onOpenTextTab={() => setStudioSubTab('text')}
              />
            )}

            {studioSubTab === 'watermark' && (
              <div className="space-y-4">
                <WatermarkRemoverPanel
                  config={activeClip.watermarkRemover}
                  onChange={(newW) => updateActiveClip({ watermarkRemover: newW })}
                  showGuide={showWatermarkGuide}
                  setShowGuide={setShowWatermarkGuide}
                />
                <button
                  onClick={() => setStudioSubTab('player')}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors"
                >
                  Kembali ke Preview Player
                </button>
              </div>
            )}

            {studioSubTab === 'splitcam' && (
              <div className="space-y-4">
                <SplitCamPanel
                  layoutMode={activeClip.layoutMode}
                  faceTrackingX={activeClip.faceTrackingX}
                  onLayoutChange={(mode) => updateActiveClip({ layoutMode: mode })}
                  onFaceTrackChange={(val) => updateActiveClip({ faceTrackingX: val })}
                />
                <button
                  onClick={() => setStudioSubTab('player')}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors"
                >
                  Kembali ke Preview Player
                </button>
              </div>
            )}

            {studioSubTab === 'karaoke' && (
              <div className="space-y-4">
                <KaraokeSubtitlePanel
                  karaoke={activeClip.karaoke}
                  onChange={(newKaraoke) => updateActiveClip({ karaoke: newKaraoke })}
                />
                <button
                  onClick={() => setStudioSubTab('player')}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors"
                >
                  Kembali ke Preview Player
                </button>
              </div>
            )}

            {studioSubTab === 'shield' && (
              <div className="space-y-4">
                <AntiDetectionPanel
                  config={activeClip.antiDetection}
                  onChange={(newCfg) => updateActiveClip({ antiDetection: newCfg })}
                />
                <button
                  onClick={() => setStudioSubTab('player')}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors"
                >
                  Kembali ke Preview Player
                </button>
              </div>
            )}

            {studioSubTab === 'audio' && (
              <div className="space-y-4">
                <AudioEnginePanel
                  audioConfig={activeClip.audio}
                  onChange={(newAud) => updateActiveClip({ audio: newAud })}
                />
                <button
                  onClick={() => setStudioSubTab('player')}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors"
                >
                  Kembali ke Preview Player
                </button>
              </div>
            )}

            {studioSubTab === 'text' && (
              <div className="space-y-4">
                <TextOverlayPanel
                  overlays={activeClip.textOverlays}
                  onChange={(newOverlays) => updateActiveClip({ textOverlays: newOverlays })}
                  onCaptureThumbnail={() => setStudioSubTab('player')}
                />
                <button
                  onClick={() => setStudioSubTab('player')}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors"
                >
                  Kembali ke Preview Player
                </button>
              </div>
            )}

            {studioSubTab === 'scheduler' && (
              <div className="space-y-4">
                <ViralSchedulerPanel clip={activeClip} />
                <button
                  onClick={() => setStudioSubTab('player')}
                  className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors"
                >
                  Kembali ke Preview Player
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 9: Saved Clips Gallery */}
        {activeTab === 'saved' && (
          <SavedClipsGallery
            savedClips={savedClips}
            onLoadClip={handleLoadSavedClip}
            onDeleteClip={handleDeleteSavedClip}
            isLoading={isLoadingSaved}
          />
        )}
      </main>

      {/* Footer */}
      <footer
        className={`border-t py-6 text-center text-xs transition-colors ${
          theme === 'dark' ? 'border-zinc-800/80 bg-zinc-950 text-zinc-400' : 'border-slate-200 bg-white text-slate-500'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            <span className="font-extrabold text-amber-500">Auto Klipper</span> &copy; 2026 • #1 AI Video Clipping Terbaik di Indonesia
            (Real YouTube/FB/IG Clipper, Hapus Watermark AI, Split Cam Gaming, Subtitle Karaoke & Anti-Deteksi)
          </p>
          <div className="flex items-center space-x-4 text-[11px]">
            <span className="text-emerald-500 font-bold">👑 VIP Pro Unlocked</span>
            <span>⚡ Mode Turbo 3X</span>
            <span>Tema Gelap & Terang</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
