'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Sparkles,
  Scissors,
  CheckCircle2,
  ShieldCheck,
  Save,
  Loader2,
  Gamepad2,
  Mic2,
  Crown,
  Eraser,
  Zap,
  Film,
  Check,
  Camera,
  Layers,
  ArrowRight,
  Clock,
  Sliders,
  Type,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ClipItem, VideoQuality } from '@/lib/types';
import { drawVideoFrame } from '@/lib/canvas-renderer';

interface StudioPlayerProps {
  videoUrl: string;
  clip: ClipItem;
  onUpdateClip: (updated: Partial<ClipItem>) => void;
  onSaveToDatabase: () => Promise<void>;
  isSaving: boolean;
  showWatermarkGuide?: boolean;
  videoDuration?: number;
  onOpenTextTab?: () => void;
}

export const StudioPlayer: React.FC<StudioPlayerProps> = ({
  videoUrl,
  clip,
  onUpdateClip,
  onSaveToDatabase,
  isSaving,
  showWatermarkGuide = false,
  videoDuration = 60,
  onOpenTextTab,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(clip.startTime);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStep, setExportStep] = useState<string>('');
  const [exportProgress, setExportProgress] = useState(0);
  const [exportedBlobUrl, setExportedBlobUrl] = useState<string | null>(null);
  const [exportedType, setExportedType] = useState<'mp4' | 'webm'>('mp4');
  const [turboRenderMode, setTurboRenderMode] = useState<boolean>(true);
  const [selectedQuality, setSelectedQuality] = useState<VideoQuality>(clip.quality || '720p');
  const [renderedResolution, setRenderedResolution] = useState<string>('');
  const [isEditingStart, setIsEditingStart] = useState(false);
  const [isEditingEnd, setIsEditingEnd] = useState(false);
  const [customStartInput, setCustomStartInput] = useState(String(clip.startTime));
  const [customEndInput, setCustomEndInput] = useState(String(clip.endTime));

  const totalVideoDuration = Math.max(videoDuration || 60, clip.endTime + 10);

  const getCanvasDimensions = () => {
    switch (clip.aspectRatio) {
      case '9:16':
        return { width: 540, height: 960 };
      case '1:1':
        return { width: 720, height: 720 };
      case '16:9':
      default:
        return { width: 960, height: 540 };
    }
  };

  const { width: canvasWidth, height: canvasHeight } = getCanvasDimensions();

  // Sync inputs when clip changes
  useEffect(() => {
    setCustomStartInput(String(Math.round(clip.startTime * 10) / 10));
    setCustomEndInput(String(Math.round(clip.endTime * 10) / 10));
  }, [clip.startTime, clip.endTime]);

  // Sync video time when clip start time changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = clip.startTime;
      setCurrentTime(clip.startTime);
    }
  }, [clip.startTime]);

  // Adjust playback speed from Anti-Detection settings
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = clip.antiDetection.speedShift || 1.03;
    }
  }, [clip.antiDetection.speedShift]);

  // Adjust volumes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = Math.min(1, (clip.audio.originalVolume || 100) / 100);
    }
    if (audioRef.current) {
      audioRef.current.volume = Math.min(1, (clip.audio.bgmVolume || 35) / 100);
    }
  }, [clip.audio.originalVolume, clip.audio.bgmVolume]);

  // Main Canvas Render Loop
  const renderFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    drawVideoFrame(
      ctx,
      video,
      canvas.width,
      canvas.height,
      clip.aspectRatio,
      clip.layoutMode || 'auto_face',
      clip.faceTrackingX || 0,
      clip.antiDetection,
      clip.watermarkRemover,
      clip.textOverlays,
      clip.karaoke,
      video.currentTime,
      showWatermarkGuide
    );

    // Loop clip boundaries
    if (video.currentTime >= clip.endTime) {
      video.currentTime = clip.startTime;
      if (audioRef.current && clip.audio.audioLoop) {
        audioRef.current.currentTime = 0;
      }
    }

    setCurrentTime(video.currentTime);

    animFrameRef.current = requestAnimationFrame(renderFrame);
  }, [
    clip.aspectRatio,
    clip.layoutMode,
    clip.faceTrackingX,
    clip.antiDetection,
    clip.watermarkRemover,
    clip.textOverlays,
    clip.karaoke,
    clip.startTime,
    clip.endTime,
    clip.audio.audioLoop,
    showWatermarkGuide,
  ]);

  // Setup loop
  useEffect(() => {
    animFrameRef.current = requestAnimationFrame(renderFrame);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [renderFrame]);

  // Toggle Play / Pause
  const togglePlay = () => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      if (audio) audio.pause();
      setIsPlaying(false);
    } else {
      if (video.currentTime >= clip.endTime || video.currentTime < clip.startTime) {
        video.currentTime = clip.startTime;
      }
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          if (audio && clip.audio.customAudioUrl) {
            audio.play().catch(() => {});
          }
        })
        .catch(() => setIsPlaying(false));
    }
  };

  const handleSeek = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  // INTERACTIVE IN/OUT POINT SETTERS (CLICKABLE)
  const setInPointCurrent = () => {
    const newStart = Math.max(0, Math.min(currentTime, clip.endTime - 2));
    onUpdateClip({ startTime: Math.round(newStart * 10) / 10, duration: clip.endTime - newStart });
  };

  const setOutPointCurrent = () => {
    const newEnd = Math.max(clip.startTime + 2, currentTime);
    onUpdateClip({ endTime: Math.round(newEnd * 10) / 10, duration: newEnd - clip.startTime });
  };

  const setQuickDuration = (seconds: number) => {
    const newEnd = Math.min(totalVideoDuration, clip.startTime + seconds);
    onUpdateClip({ endTime: Math.round(newEnd * 10) / 10, duration: newEnd - clip.startTime });
  };

  const applyCustomStart = () => {
    const parsed = parseFloat(customStartInput);
    if (!isNaN(parsed) && parsed >= 0 && parsed < clip.endTime) {
      onUpdateClip({ startTime: parsed, duration: clip.endTime - parsed });
      handleSeek(parsed);
    }
    setIsEditingStart(false);
  };

  const applyCustomEnd = () => {
    const parsed = parseFloat(customEndInput);
    if (!isNaN(parsed) && parsed > clip.startTime) {
      onUpdateClip({ endTime: parsed, duration: parsed - clip.startTime });
    }
    setIsEditingEnd(false);
  };

  // CAPTURE THUMBNAIL FRAME AS HIGH-RES PNG IMAGE
  const handleDownloadThumbnail = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `thumbnail-${clip.title.replace(/\s+/g, '-').toLowerCase().substring(0, 30)}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (err) {
      alert('Gagal mengambil thumbnail. Pastikan video sedang dimuat di kanvas.');
    }
  };

  // 1. REVOLUTIONARY: SERVER-SIDE ULTRA RELIABLE FAST MP4 RENDER WITH QUALITY (480p, 720p, 1080p)
  const handleServerRenderMP4 = async () => {
    if (videoUrl.startsWith('blob:')) {
      await handleClientCanvasExport();
      return;
    }

    setIsExporting(true);
    setExportProgress(15);
    setExportStep(`Menyiapkan FFmpeg untuk resolusi ${selectedQuality.toUpperCase()}...`);
    setExportedBlobUrl(null);
    setExportedType('mp4');

    if (videoRef.current) videoRef.current.pause();
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);

    try {
      setExportProgress(35);
      setExportStep(`Memproses pemotongan, delogo watermark & reframe ${selectedQuality}...`);

      const duration = Math.max(3, clip.endTime - clip.startTime);

      const res = await fetch('/api/render-clip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl,
          startTime: clip.startTime,
          duration,
          aspectRatio: clip.aspectRatio,
          quality: selectedQuality,
          antiDetection: clip.antiDetection,
          watermarkRemover: clip.watermarkRemover,
          title: clip.title,
        }),
      });

      setExportProgress(80);
      setExportStep(`Mengemas video ${selectedQuality.toUpperCase()} MP4 H.264...`);

      const data = await res.json();

      if (data.success && data.downloadUrl) {
        setExportProgress(100);
        setExportStep('Selesai!');
        setExportedBlobUrl(data.downloadUrl);
        setRenderedResolution(data.resolution || selectedQuality.toUpperCase());
        setIsExporting(false);

        try {
          confetti({
            particleCount: 140,
            spread: 80,
            origin: { y: 0.6 },
          });
        } catch (e) {}
      } else {
        throw new Error(data.error || 'Gagal merender video di server');
      }
    } catch (err: any) {
      console.warn('Server render failed, falling back to client canvas recorder:', err);
      handleClientCanvasExport();
    }
  };

  // 2. CLIENT-SIDE CANVAS MEDIA RECORDER
  const handleClientCanvasExport = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    setIsExporting(true);
    setExportProgress(0);
    setExportStep('Merekam kanvas studio...');
    setExportedBlobUrl(null);
    setExportedType('webm');

    video.pause();
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);

    try {
      video.currentTime = clip.startTime;
      const originalRate = video.playbackRate;
      if (turboRenderMode) {
        video.playbackRate = 1.4;
      }

      await new Promise((r) => setTimeout(r, 200));

      const stream = canvas.captureStream(30);

      try {
        const audioCtx = new (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const dest = audioCtx.createMediaStreamDestination();
        const sourceVideo = audioCtx.createMediaElementSource(video);
        const gainVideo = audioCtx.createGain();
        gainVideo.gain.value = (clip.audio.originalVolume || 100) / 100;
        sourceVideo.connect(gainVideo);
        gainVideo.connect(dest);
        gainVideo.connect(audioCtx.destination);

        dest.stream.getAudioTracks().forEach((track) => {
          stream.addTrack(track);
        });
      } catch (e) {}

      let recorder: MediaRecorder;
      try {
        recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9,opus' });
      } catch (err) {
        recorder = new MediaRecorder(stream);
      }

      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        video.playbackRate = originalRate;
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setExportedBlobUrl(url);
        setRenderedResolution(`${canvasWidth}x${canvasHeight}`);
        setIsExporting(false);
        setExportProgress(100);

        try {
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch (e) {}
      };

      recorder.start();

      await video.play();
      if (audioRef.current && clip.audio.customAudioUrl) {
        audioRef.current.currentTime = 0;
        audioRef.current.playbackRate = turboRenderMode ? 1.4 : 1.0;
        audioRef.current.play().catch(() => {});
      }

      const totalDuration = clip.endTime - clip.startTime;
      const progressInterval = setInterval(() => {
        const elapsed = video.currentTime - clip.startTime;
        const pct = Math.min(98, Math.round((elapsed / totalDuration) * 100));
        setExportProgress(pct);

        if (video.currentTime >= clip.endTime) {
          clearInterval(progressInterval);
          video.pause();
          video.playbackRate = originalRate;
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.playbackRate = 1.0;
          }
          recorder.stop();
        }
      }, 100);
    } catch (err) {
      console.error('Export error:', err);
      setIsExporting(false);
      alert('Gagal merekam video di browser.');
    }
  };

  const formatSec = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 10);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${ms}`;
  };

  return (
    <div className="space-y-6">
      {/* Hidden elements for decoding */}
      <video
        ref={videoRef}
        src={videoUrl}
        playsInline
        preload="auto"
        style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}
      />

      {clip.audio.customAudioUrl && (
        <audio
          ref={audioRef}
          src={clip.audio.customAudioUrl}
          preload="auto"
          style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}
        />
      )}

      {/* Main Studio Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Center: Interactive Canvas Player */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center bg-zinc-950/90 dark:bg-zinc-950/90 rounded-2xl border border-zinc-800 p-4 sm:p-6 shadow-2xl relative overflow-hidden">
          {/* Top Aspect Ratio & Badges */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-4 mb-2 border-b border-zinc-800/80">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-zinc-300">Format:</span>
              <div className="flex rounded-lg bg-zinc-900 p-1 border border-zinc-800">
                {(['9:16', '1:1', '16:9'] as const).map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => onUpdateClip({ aspectRatio: ratio })}
                    className={`px-3 py-1 text-xs font-extrabold rounded-md transition-all ${
                      clip.aspectRatio === ratio
                        ? 'bg-amber-500 text-zinc-950 shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {ratio === '9:16' ? '9:16 Shorts' : ratio === '1:1' ? '1:1 Persegi' : '16:9 Lanskap'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {/* Thumbnail Capture Button */}
              <button
                onClick={handleDownloadThumbnail}
                className="px-2.5 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 hover:text-white hover:bg-indigo-900 text-xs font-bold flex items-center space-x-1 transition-all"
                title="Download gambar thumbnail saat ini"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Snap Thumbnail</span>
              </button>

              {clip.watermarkRemover?.enabled && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-bold flex items-center space-x-1">
                  <Eraser className="w-3 h-3 text-emerald-400" />
                  <span>Hapus Watermark</span>
                </span>
              )}

              <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-[11px] font-bold flex items-center space-x-1">
                <Crown className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>No Watermark</span>
              </span>
            </div>
          </div>

          {/* Canvas Wrapper */}
          <div className="relative max-w-full flex items-center justify-center p-2 rounded-xl bg-zinc-900/40 border border-zinc-800/60 shadow-inner">
            <canvas
              ref={canvasRef}
              width={canvasWidth}
              height={canvasHeight}
              className={`rounded-lg shadow-2xl max-h-[460px] w-auto object-contain transition-all ${
                clip.aspectRatio === '9:16' ? 'aspect-[9/16]' : clip.aspectRatio === '1:1' ? 'aspect-square' : 'aspect-video'
              }`}
            />

            {!isPlaying && (
              <button
                onClick={togglePlay}
                className="absolute w-16 h-16 rounded-full bg-amber-500/90 hover:bg-amber-400 text-zinc-950 flex items-center justify-center shadow-2xl shadow-amber-500/50 backdrop-blur-sm transition-all hover:scale-110"
              >
                <Play className="w-7 h-7 fill-current ml-1" />
              </button>
            )}
          </div>

          {/* INTERACTIVE TIMELINE SCRUBBER & IN/OUT MARKERS */}
          <div className="w-full mt-5 space-y-3">
            {/* Visual Timeline Track with Clip Range Highlight */}
            <div className="space-y-1.5 p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
              <div className="flex items-center justify-between text-xs text-zinc-300 font-bold">
                <span className="flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Posisi Saat Ini: <span className="font-mono text-amber-400">{formatSec(currentTime)}</span></span>
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  Total Video: {formatSec(totalVideoDuration)}
                </span>
              </div>

              {/* Interactive Timeline Scrubber Bar */}
              <div className="relative w-full py-2">
                <input
                  type="range"
                  min={0}
                  max={totalVideoDuration}
                  step="0.1"
                  value={currentTime}
                  onChange={(e) => handleSeek(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-2 bg-zinc-800 rounded-lg relative z-20"
                />

                {/* Visual active clip segment highlight */}
                <div
                  className="absolute top-2 h-2 bg-amber-500/40 rounded pointer-events-none z-10 border-x-2 border-amber-400"
                  style={{
                    left: `${(clip.startTime / totalVideoDuration) * 100}%`,
                    width: `${((clip.endTime - clip.startTime) / totalVideoDuration) * 100}%`,
                  }}
                />
              </div>

              {/* Direct Clickable In / Out Point Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-zinc-800/80">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={setInPointCurrent}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 text-xs font-bold transition-all flex items-center space-x-1"
                    title="Setel titik awal klip ke posisi jarum saat ini"
                  >
                    <span>[ Setel Mulai Disini</span>
                  </button>

                  <button
                    onClick={setOutPointCurrent}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 text-xs font-bold transition-all flex items-center space-x-1"
                    title="Setel titik akhir klip ke posisi jarum saat ini"
                  >
                    <span>Setel Selesai Disini ]</span>
                  </button>
                </div>

                {/* Quick duration presets from start time */}
                <div className="flex items-center space-x-1 text-[11px]">
                  <span className="text-zinc-500 mr-1">Cepat:</span>
                  {[15, 30, 45, 60].map((dur) => (
                    <button
                      key={dur}
                      onClick={() => setQuickDuration(dur)}
                      className={`px-2 py-0.5 rounded font-bold transition-all ${
                        Math.round(clip.duration) === dur
                          ? 'bg-amber-500 text-zinc-950 font-black'
                          : 'bg-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      +{dur}s
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Playback Controls Row */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center space-x-2">
                <button
                  onClick={togglePlay}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black transition-all flex items-center space-x-2 shadow-md shadow-amber-500/20"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Jeda</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Putar Klip</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleSeek(clip.startTime)}
                  className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-all"
                  title="Ulang dari awal klip"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="text-right">
                <p className="text-xs font-bold text-white truncate max-w-xs">{clip.title}</p>
                <p className="text-[10px] text-amber-400 font-bold">Skor Viral: {clip.viralScore}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Trim Inspector, Quality Selector & Export Cards */}
        <div className="lg:col-span-5 space-y-5">
          {/* Trim Timeline Inspector & Direct Clickable Time Editor */}
          <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-5 space-y-4 shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <div className="flex items-center space-x-2">
                <Scissors className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Atur Pemotongan (Trim Inspector)</h3>
              </div>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-500 text-zinc-950">
                {Math.round(clip.duration)} Detik
              </span>
            </div>

            {/* Title edit */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-400">Judul Klip:</label>
                {onOpenTextTab && (
                  <button
                    onClick={onOpenTextTab}
                    className="text-[11px] font-bold text-amber-400 hover:underline flex items-center space-x-1"
                  >
                    <Type className="w-3 h-3" />
                    <span>Ubah Model & Warna Teks</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                value={clip.title}
                onChange={(e) => onUpdateClip({ title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-xs font-bold focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* CLICKABLE WAKTU MULAI & WAKTU SELESAI */}
            <div className="grid grid-cols-2 gap-3">
              {/* Start Time Box */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-950 border border-zinc-800">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-zinc-400">Waktu Mulai:</label>
                  <button
                    onClick={() => handleSeek(clip.startTime)}
                    className="text-[10px] text-amber-400 hover:underline font-bold"
                    title="Lompat ke detik mulai"
                  >
                    Lompat
                  </button>
                </div>

                {isEditingStart ? (
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      step="0.1"
                      value={customStartInput}
                      onChange={(e) => setCustomStartInput(e.target.value)}
                      onBlur={applyCustomStart}
                      onKeyDown={(e) => e.key === 'Enter' && applyCustomStart()}
                      autoFocus
                      className="w-full px-2 py-1 rounded bg-zinc-900 border border-amber-500 text-xs font-mono font-bold text-white text-center"
                    />
                    <button
                      onClick={applyCustomStart}
                      className="px-2 py-1 rounded bg-amber-500 text-zinc-950 text-xs font-black"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => setIsEditingStart(true)}
                    className="cursor-pointer py-1 px-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-700/60 hover:border-amber-500 transition-all flex items-center justify-between group"
                    title="Klik untuk mengubah waktu mulai langsung"
                  >
                    <span className="text-xs font-mono font-black text-white group-hover:text-amber-400">
                      {formatSec(clip.startTime)}
                    </span>
                    <span className="text-[10px] text-zinc-500 group-hover:text-amber-400 font-bold">Ubah</span>
                  </div>
                )}

                <div className="flex space-x-1 pt-1">
                  <button
                    onClick={() => onUpdateClip({ startTime: Math.max(0, clip.startTime - 1) })}
                    className="flex-1 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] font-bold text-zinc-200"
                  >
                    -1s
                  </button>
                  <button
                    onClick={() => onUpdateClip({ startTime: Math.min(clip.endTime - 2, clip.startTime + 1) })}
                    className="flex-1 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] font-bold text-zinc-200"
                  >
                    +1s
                  </button>
                </div>
              </div>

              {/* End Time Box */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-950 border border-zinc-800">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-zinc-400">Waktu Selesai:</label>
                  <button
                    onClick={() => handleSeek(clip.endTime)}
                    className="text-[10px] text-amber-400 hover:underline font-bold"
                    title="Lompat ke detik selesai"
                  >
                    Lompat
                  </button>
                </div>

                {isEditingEnd ? (
                  <div className="flex items-center space-x-1">
                    <input
                      type="number"
                      step="0.1"
                      value={customEndInput}
                      onChange={(e) => setCustomEndInput(e.target.value)}
                      onBlur={applyCustomEnd}
                      onKeyDown={(e) => e.key === 'Enter' && applyCustomEnd()}
                      autoFocus
                      className="w-full px-2 py-1 rounded bg-zinc-900 border border-amber-500 text-xs font-mono font-bold text-white text-center"
                    />
                    <button
                      onClick={applyCustomEnd}
                      className="px-2 py-1 rounded bg-amber-500 text-zinc-950 text-xs font-black"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => setIsEditingEnd(true)}
                    className="cursor-pointer py-1 px-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-700/60 hover:border-amber-500 transition-all flex items-center justify-between group"
                    title="Klik untuk mengubah waktu selesai langsung"
                  >
                    <span className="text-xs font-mono font-black text-white group-hover:text-amber-400">
                      {formatSec(clip.endTime)}
                    </span>
                    <span className="text-[10px] text-zinc-500 group-hover:text-amber-400 font-bold">Ubah</span>
                  </div>
                )}

                <div className="flex space-x-1 pt-1">
                  <button
                    onClick={() => onUpdateClip({ endTime: Math.max(clip.startTime + 2, clip.endTime - 1) })}
                    className="flex-1 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] font-bold text-zinc-200"
                  >
                    -1s
                  </button>
                  <button
                    onClick={() => onUpdateClip({ endTime: clip.endTime + 1 })}
                    className="flex-1 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] font-bold text-zinc-200"
                  >
                    +1s
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* EXPORT, RESOLUTION QUALITY & RENDER ENGINE CARD */}
          <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-2xl border border-zinc-800 p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Pilihan Kualitas & Render Klip</span>
              </h3>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                Siap Download
              </span>
            </div>

            {/* PILIHAN KUALITAS VIDEO: 480p, 720p, 1080p */}
            <div className="space-y-1.5 p-3 rounded-xl bg-zinc-950/80 border border-zinc-800">
              <label className="text-xs font-bold text-zinc-300 flex items-center justify-between">
                <span>Pilih Resolusi Video Klip:</span>
                <span className="text-amber-400 font-mono text-[11px] font-extrabold">
                  {selectedQuality === '1080p'
                    ? '1080x1920 (Full HD Super Jernih)'
                    : selectedQuality === '720p'
                    ? '720x1280 (HD Standar TikTok/Shorts)'
                    : '480x854 (SD Hemat Kuota)'}
                </span>
              </label>

              <div className="grid grid-cols-3 gap-2 pt-1">
                {(
                  [
                    { id: '480p', label: '480p SD', badge: 'Cepat' },
                    { id: '720p', label: '720p HD', badge: 'Populer' },
                    { id: '1080p', label: '1080p FHD', badge: 'Ultra' },
                  ] as const
                ).map((q) => (
                  <button
                    key={q.id}
                    onClick={() => {
                      setSelectedQuality(q.id);
                      onUpdateClip({ quality: q.id });
                    }}
                    className={`py-2 px-2 rounded-xl border text-center transition-all ${
                      selectedQuality === q.id
                        ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-md font-black'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    <p className="text-xs font-extrabold">{q.label}</p>
                    <p
                      className={`text-[9px] ${
                        selectedQuality === q.id ? 'text-zinc-950 font-bold' : 'text-zinc-500'
                      }`}
                    >
                      {q.badge}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Rendering Progress Indicator */}
            {isExporting && (
              <div className="space-y-2 p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/60">
                <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                  <span className="flex items-center space-x-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{exportStep || 'Sedang Memproses Klip...'}</span>
                  </span>
                  <span>{exportProgress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 transition-all duration-300"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Ready to Download Box */}
            {exportedBlobUrl ? (
              <div className="space-y-2.5 p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/70 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-300 flex items-center space-x-1.5">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Klip Berhasil Dibuat!</span>
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 uppercase">
                    {renderedResolution} {exportedType.toUpperCase()}
                  </span>
                </div>

                <a
                  href={exportedBlobUrl}
                  download={`auto-klipper-${clip.title.replace(/\s+/g, '-').toLowerCase().substring(0, 30)}-${selectedQuality}.${exportedType}`}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download File Video ({selectedQuality.toUpperCase()} MP4)</span>
                </a>

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={handleServerRenderMP4}
                    className="flex-1 py-1.5 text-[11px] text-zinc-400 hover:text-white transition-colors"
                  >
                    Render Ulang Resolusi Lain
                  </button>
                  <button
                    onClick={handleDownloadThumbnail}
                    className="flex-1 py-1.5 text-[11px] text-amber-400 hover:underline transition-colors"
                  >
                    Download Thumbnail (.PNG)
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  onClick={handleServerRenderMP4}
                  disabled={isExporting}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-violet-600 hover:opacity-95 disabled:opacity-50 text-zinc-950 text-xs font-black shadow-lg shadow-amber-500/25 transition-all flex items-center justify-center space-x-2"
                >
                  {isExporting ? (
                    <span>Memproses... ({exportProgress}%)</span>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 fill-current" />
                      <span>Render & Download Klip ({selectedQuality.toUpperCase()})</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Save to Project Database Button */}
            <button
              onClick={onSaveToDatabase}
              disabled={isSaving}
              className="w-full py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold transition-all flex items-center justify-center space-x-2 border border-zinc-700/60"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Menyimpan ke Database...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Simpan Klip ke Koleksi Proyek</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
