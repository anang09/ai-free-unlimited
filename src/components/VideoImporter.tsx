'use client';

import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  Link2,
  Sparkles,
  FileVideo,
  CheckCircle2,
  AlertCircle,
  Play,
  Flame,
  Loader2,
  Clock,
  Scissors,
  Check,
} from 'lucide-react';

const YoutubeIcon = () => (
  <svg className="w-4 h-4 fill-current text-red-500 shrink-0" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current text-pink-500 shrink-0" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current text-blue-500 shrink-0" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

interface VideoImporterProps {
  onVideoLoaded: (data: {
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
  }) => void;
}

export const VideoImporter: React.FC<VideoImporterProps> = ({ onVideoLoaded }) => {
  const [activeMode, setActiveMode] = useState<'url' | 'upload'>('url');
  const [inputUrl, setInputUrl] = useState('');
  const [startSecond, setStartSecond] = useState<number>(0);
  const [clipDuration, setClipDuration] = useState<number>(35);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successInfo, setSuccessInfo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sample quick test videos (100% local reliable HD streams)
  const sampleVideos = [
    {
      title: 'Podcast: Rahasia Viral Konten & Algoritma YouTube 2026',
      platform: 'YouTube',
      duration: '00:30',
      tag: '🔥 Paling Viral',
      url: '/api/media/podcast_viral.mp4',
      clips: [
        {
          title: '🔥 Kunci Menit Pertama: Cara Bikin Hook Menempel!',
          start: 0,
          end: 25,
          viralScore: 98,
          hook: 'Curiosity Gap: "90% Konten Kreator Salah di Detik Ke-3..."',
        },
        {
          title: '⚡ Algoritma Rahasia Yang Nggak Pernah Dibocorin',
          start: 10,
          end: 28,
          viralScore: 94,
          hook: 'Contrarian View: "Jangan Pernah Upload di Jam Ini"',
        },
      ],
    },
    {
      title: 'Gaming Highlight: Climax Moment & Fast Reaction',
      platform: 'Gaming / Shorts',
      duration: '00:15',
      tag: '⚡ Gaming Viral',
      url: '/api/media/gaming_viral.mp4',
      clips: [
        {
          title: '😱 Reaksi Pertama Mencoba Fitur Split Cam',
          start: 0,
          end: 15,
          viralScore: 96,
          hook: 'Visual Shock: "Gila, ini split camera game otomatis?!"',
        },
      ],
    },
    {
      title: 'Instagram Reel: 5 Kebiasaan Orang Sukses Sebelum Jam 7 Pagi',
      platform: 'Instagram Reel',
      duration: '00:15',
      tag: '🧠 Motivasi Edukasi',
      url: '/api/media/reels_viral.mp4',
      clips: [
        {
          title: '🧠 Kebiasaan #1 Yang Bikin Fokus 10x Lipat',
          start: 0,
          end: 15,
          viralScore: 98,
          hook: 'High Retention: "Lakukan ini begitu bangun tidur!"',
        },
      ],
    },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setErrorMessage('Harap unggah file video yang valid (MP4, WebM, MOV)');
      return;
    }

    setIsLoading(true);
    setLoadingStep('Membaca file video dari perangkat...');
    setErrorMessage('');

    try {
      const objectUrl = URL.createObjectURL(file);
      const tempVideo = document.createElement('video');
      tempVideo.src = objectUrl;

      tempVideo.onloadedmetadata = async () => {
        const duration = tempVideo.duration || 60;
        setLoadingStep('Mengunggah ke server untuk akselerasi potong FFmpeg...');

        let resolvedUrl = objectUrl;
        try {
          const formData = new FormData();
          formData.append('file', file);
          const uploadRes = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
          });
          const uploadData = await uploadRes.json();
          if (uploadData.success && uploadData.url) {
            resolvedUrl = uploadData.url;
          }
        } catch (uploadErr) {
          console.warn('Server upload fallback to local URL:', uploadErr);
        }

        setIsLoading(false);
        setSuccessInfo(`File "${file.name}" berhasil dimuat (${Math.round(duration)} detik)`);

        const generatedClips = [
          {
            title: `🔥 Highlight Utama: Bagian Paling Menarik`,
            start: Math.min(2, duration * 0.05),
            end: Math.min(32, duration * 0.4),
            viralScore: 98,
            hook: 'High Energy Hook: Menarik perhatian dalam 3 detik pertama',
          },
          {
            title: `⚡ Momen Puncak / Punchline Kunci`,
            start: Math.min(35, duration * 0.45),
            end: Math.min(65, duration * 0.8),
            viralScore: 94,
            hook: 'Climax Moment: Penjelasan penting & emosional',
          },
        ];

        onVideoLoaded({
          videoUrl: resolvedUrl,
          videoName: file.name,
          sourceType: 'upload',
          duration,
          suggestedClips: generatedClips,
        });
      };

      tempVideo.onerror = () => {
        setIsLoading(false);
        setErrorMessage('Gagal membaca metadata video. Coba format MP4 standar.');
      };
    } catch (err) {
      setIsLoading(false);
      setErrorMessage('Terjadi kesalahan saat memproses file video.');
    }
  };

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    setIsLoading(true);
    setErrorMessage('');
    setSuccessInfo(null);
    setLoadingStep('1. Menganalisis link video dengan engine Auto Klipper...');

    try {
      setTimeout(() => {
        setLoadingStep('2. Mengunduh & memotong stream video HD (H.264 MP4)...');
      }, 1200);

      const res = await fetch('/api/parse-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: inputUrl,
          start: startSecond,
          duration: clipDuration,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setLoadingStep('3. Menyiapkan klip di Studio Editor...');
        setSuccessInfo(
          `Berhasil memproses link ${data.platform.toUpperCase()}: "${data.title}" (${Math.round(data.duration)} detik)`
        );

        setTimeout(() => {
          onVideoLoaded({
            videoUrl: data.streamUrl,
            videoName: data.title,
            sourceType: data.platform,
            sourceUrl: data.originalUrl,
            duration: data.duration,
            suggestedClips: data.suggestedClips,
          });
        }, 400);
      } else {
        setErrorMessage(data.error || 'Gagal memproses URL video.');
      }
    } catch (err) {
      setErrorMessage('Koneksi timeout saat memproses video link. Silakan coba lagi atau gunakan sampel di bawah.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadSample = (sample: typeof sampleVideos[0]) => {
    setIsLoading(true);
    setLoadingStep('Memuat video demo viral...');
    setErrorMessage('');
    setSuccessInfo(`Video "${sample.title}" berhasil dimuat.`);

    setTimeout(() => {
      setIsLoading(false);
      onVideoLoaded({
        videoUrl: sample.url,
        videoName: sample.title,
        sourceType: sample.platform.includes('YouTube') ? 'youtube' : 'instagram',
        duration: 120,
        suggestedClips: sample.clips,
      });
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Intro Banner Auto Klipper */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-950/70 via-zinc-900 to-violet-950/70 border border-amber-800/40 p-6 shadow-2xl">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Auto Klipper Engine v3.0 • Real YouTube Clipper Aktif</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Tempel Link Video, Otomatis Jadi Klip Shorts Viral
            </h1>
            <p className="text-sm text-zinc-300 max-w-2xl leading-relaxed">
              Mendukung link <span className="text-red-400 font-bold">YouTube</span>,{' '}
              <span className="text-blue-400 font-bold">Facebook</span>,{' '}
              <span className="text-pink-400 font-bold">Instagram Reels</span>,{' '}
              <span className="text-cyan-400 font-bold">TikTok</span>, atau{' '}
              <span className="text-amber-300 font-bold">Upload dari perangkat</span>. Server Auto Klipper otomatis
              mengunduh dan memotong klip menjadi MP4 lokal siap diedit dengan perisai anti-deteksi hak cipta.
            </p>
          </div>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex border-b border-zinc-800">
        <button
          onClick={() => setActiveMode('url')}
          className={`flex items-center space-x-2 px-6 py-3 text-sm font-bold border-b-2 transition-all ${
            activeMode === 'url'
              ? 'border-amber-500 text-amber-400 bg-amber-500/5'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Link2 className="w-4 h-4" />
          <span>Import Link (YouTube, FB, IG, TikTok)</span>
        </button>

        <button
          onClick={() => setActiveMode('upload')}
          className={`flex items-center space-x-2 px-6 py-3 text-sm font-bold border-b-2 transition-all ${
            activeMode === 'upload'
              ? 'border-amber-500 text-amber-400 bg-amber-500/5'
              : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload dari Perangkat</span>
        </button>
      </div>

      {/* URL Input Zone */}
      {activeMode === 'url' ? (
        <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-5">
          <div className="flex items-center space-x-4 text-xs text-zinc-400 pb-2 border-b border-zinc-800/60 overflow-x-auto">
            <span className="flex items-center space-x-1.5 text-red-400 whitespace-nowrap">
              <YoutubeIcon />
              <span>YouTube Video & Shorts</span>
            </span>
            <span className="flex items-center space-x-1.5 text-pink-400 whitespace-nowrap">
              <InstagramIcon />
              <span>Instagram Reels</span>
            </span>
            <span className="flex items-center space-x-1.5 text-blue-400 whitespace-nowrap">
              <FacebookIcon />
              <span>Facebook Watch</span>
            </span>
            <span className="text-zinc-500">•</span>
            <span className="text-emerald-400 font-bold whitespace-nowrap">
              ✓ Server-side MP4 Clipper Ready
            </span>
          </div>

          <form onSubmit={handleUrlSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="Tempel link video (contoh: https://www.youtube.com/watch?v=... atau https://instagram.com/reel/...)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700/80 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !inputUrl.trim()}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-violet-600 hover:opacity-95 disabled:opacity-50 text-white text-sm font-extrabold shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center space-x-2 shrink-0"
              >
                {isLoading ? (
                  <span className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memproses...</span>
                  </span>
                ) : (
                  <>
                    <Scissors className="w-4 h-4" />
                    <span>Potong Jadi Klip Otomatis</span>
                  </>
                )}
              </button>
            </div>

            {/* Custom Time Trim Options */}
            <div className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-2 text-zinc-300">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="font-bold">Target Pemotongan Awal:</span>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1.5">
                  <span className="text-zinc-400">Mulai:</span>
                  <input
                    type="number"
                    min="0"
                    value={startSecond}
                    onChange={(e) => setStartSecond(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-16 px-2 py-1 rounded bg-zinc-900 border border-zinc-700 text-center font-mono text-white text-xs"
                  />
                  <span className="text-zinc-500">detik</span>
                </div>

                <div className="flex items-center space-x-1.5">
                  <span className="text-zinc-400">Durasi:</span>
                  <select
                    value={clipDuration}
                    onChange={(e) => setClipDuration(parseInt(e.target.value, 10))}
                    className="px-2 py-1 rounded bg-zinc-900 border border-zinc-700 text-white text-xs font-bold"
                  >
                    <option value={30}>30 Detik (Shorts Standar)</option>
                    <option value={45}>45 Detik (High Retention)</option>
                    <option value={60}>60 Detik (Maksimal)</option>
                  </select>
                </div>
              </div>
            </div>

            {isLoading && (
              <div className="p-3.5 rounded-xl bg-violet-950/40 border border-violet-800/60 text-xs text-violet-300 flex items-center space-x-3 animate-pulse">
                <Loader2 className="w-4 h-4 animate-spin text-amber-400 shrink-0" />
                <span>{loadingStep || 'Sedang memproses video...'}</span>
              </div>
            )}
          </form>
        </div>
      ) : (
        /* Upload Zone */
        <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-8 text-center hover:border-amber-500/50 transition-all group">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="video/mp4,video/webm,video/quicktime,video/x-matroska"
            className="hidden"
          />

          <div
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer flex flex-col items-center justify-center space-y-4 py-8"
          >
            <div className="w-16 h-16 rounded-2xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 group-hover:bg-amber-600/20 transition-all shadow-inner">
              <UploadCloud className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <p className="text-base font-bold text-white">
                Klik untuk unggah atau seret file video ke sini
              </p>
              <p className="text-xs text-zinc-400">
                Mendukung format MP4, WebM, MOV hingga resolusi 4K (Diproses langsung secara aman)
              </p>
            </div>

            <button
              type="button"
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black shadow-lg shadow-amber-500/25 transition-all flex items-center space-x-2"
            >
              <FileVideo className="w-4 h-4" />
              <span>Pilih File dari Perangkat</span>
            </button>
          </div>
        </div>
      )}

      {/* Notifications */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-950/50 border border-red-800/80 text-red-300 text-xs flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successInfo && (
        <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-800/80 text-emerald-300 text-xs flex items-center space-x-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
          <span>{successInfo}</span>
        </div>
      )}

      {/* Quick Test Demo Video Gallery */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm font-bold text-zinc-200">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Atau Coba Cepat dengan Video Sampel Terpopuler:</span>
          </div>
          <span className="text-xs text-zinc-500">Siap potong & uji anti-deteksi</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {sampleVideos.map((item, idx) => (
            <div
              key={idx}
              onClick={() => loadSample(item)}
              className="cursor-pointer group p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/50 hover:bg-zinc-850 transition-all flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-800/50">
                    {item.platform}
                  </span>
                  <span className="text-[10px] text-zinc-400">{item.duration}</span>
                </div>
                <h4 className="text-xs font-semibold text-zinc-200 group-hover:text-amber-300 transition-colors line-clamp-2">
                  {item.title}
                </h4>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-800/50">
                <span className="text-[11px] text-amber-400 font-medium">{item.tag}</span>
                <button
                  type="button"
                  className="flex items-center space-x-1 text-[11px] font-bold text-amber-400 group-hover:text-amber-300"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Pilih Video Ini</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
