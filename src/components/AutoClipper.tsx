'use client';

import React, { useState } from 'react';
import {
  Scissors,
  Sparkles,
  Play,
  Flame,
  Clock,
  ChevronRight,
  TrendingUp,
  SlidersHorizontal,
  Layers,
  CheckCircle,
  Zap,
  Target,
  BarChart3,
  Award,
} from 'lucide-react';
import { ClipItem } from '@/lib/types';
import { detectSmartViralMoments } from '@/lib/viral-detector';

interface AutoClipperProps {
  videoName: string;
  videoDuration: number;
  clips: ClipItem[];
  onSelectClip: (clip: ClipItem) => void;
  onGenerateNewClips: (options: { targetDuration: number; hookFocus: string }) => void;
  activeClipIndex: number;
}

export const AutoClipper: React.FC<AutoClipperProps> = ({
  videoName,
  videoDuration,
  clips,
  onSelectClip,
  onGenerateNewClips,
  activeClipIndex,
}) => {
  const [targetDuration, setTargetDuration] = useState<number>(30);
  const [hookFocus, setHookFocus] = useState<string>('viral_hook');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'curiosity' | 'climax' | 'shock'>('all');

  const smartMoments = detectSmartViralMoments(videoDuration, videoName);

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      onGenerateNewClips({ targetDuration, hookFocus });
      setIsRegenerating(false);
    }, 400);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Top AI Viral Detection Radar Banner */}
      <div className="bg-gradient-to-r from-amber-950/60 via-zinc-900 to-indigo-950/60 rounded-2xl border border-amber-800/40 p-5 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800/80">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                <Target className="w-4 h-4" />
              </span>
              <h2 className="text-base font-extrabold text-white">
                AI Smart Viral Moment Detector
              </h2>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                Deteksi Algoritma Aktif
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Mendeteksi momen dengan potensi retensi tertinggi, lonjakan audio & punchline viral secara otomatis.
            </p>
          </div>

          <button
            onClick={handleRegenerate}
            disabled={isRegenerating}
            className="flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black transition-all shadow-md shadow-amber-500/20 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 stroke-[3]" />
            <span>{isRegenerating ? 'Menganalisis Momen...' : 'Deteksi Ulang Momen'}</span>
          </button>
        </div>

        {/* Visual Retention & Energy Heatmap Bar */}
        <div className="space-y-2 p-3.5 rounded-xl bg-zinc-950/70 border border-zinc-800">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-zinc-300 flex items-center space-x-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
              <span>Grafik Estimasi Retensi Penonton (Audience Retention Heatmap):</span>
            </span>
            <span className="text-[10px] text-amber-400 font-bold">Puncak FYP: Detik 0 - 25s</span>
          </div>

          {/* Simulated Waveform & Heatmap bars */}
          <div className="h-9 w-full flex items-end gap-1 px-1 bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800">
            {[98, 95, 92, 88, 85, 90, 94, 96, 95, 89, 87, 84, 82, 88, 93, 97, 92, 86, 83, 80, 85, 89, 94, 91, 85].map(
              (val, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t transition-all ${
                    val >= 94
                      ? 'bg-gradient-to-t from-amber-500 to-yellow-400 opacity-95'
                      : val >= 88
                      ? 'bg-gradient-to-t from-indigo-500 to-violet-400 opacity-75'
                      : 'bg-zinc-700 opacity-50'
                  }`}
                  style={{ height: `${val - 40}%` }}
                  title={`Detik ${Math.round((i / 25) * videoDuration)}s - Skor: ${val}%`}
                />
              )
            )}
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
            <span>00:00 (Hook Awal)</span>
            <span className="text-amber-400 font-bold">Zona Viral Tertinggi</span>
            <span>{formatTime(videoDuration)} (Selesai)</span>
          </div>
        </div>

        {/* Generator Presets Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-zinc-400 flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Target Durasi Klip</span>
            </label>
            <div className="flex rounded-lg bg-zinc-950 p-1 border border-zinc-800">
              {[15, 30, 45, 60].map((dur) => (
                <button
                  key={dur}
                  onClick={() => setTargetDuration(dur)}
                  className={`flex-1 py-1 text-xs font-black rounded-md transition-all ${
                    targetDuration === dur
                      ? 'bg-amber-500 text-zinc-950 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {dur}s
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-zinc-400 flex items-center space-x-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Prioritas Deteksi Hook</span>
            </label>
            <select
              value={hookFocus}
              onChange={(e) => setHookFocus(e.target.value)}
              className="w-full py-1.5 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 font-bold focus:outline-none focus:border-amber-500"
            >
              <option value="viral_hook">Hook Penasaran & Punchline (Rekomendasi)</option>
              <option value="high_energy">Momen Energi Tertinggi & Tawa</option>
              <option value="topic_shift">Pergantian Topik & Fakta Mengejutkan</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-zinc-400 flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Format Klip Otomatis</span>
            </label>
            <div className="flex items-center px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 font-medium justify-between">
              <span>9:16 Vertical Shorts</span>
              <span className="text-[10px] text-emerald-400 font-bold">Auto-Reframe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Clips Recommendation Cards */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-extrabold text-white">Daftar Klip Pilihan AI</h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500 text-zinc-950">
              {clips.length} Klip Siap Dipotong
            </span>
          </div>
          <span className="text-xs text-zinc-400">
            Klik klip mana saja untuk membuka langsung di Studio Player & sesuaikan waktu mulai/selesai.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {clips.map((clip, idx) => {
            const isSelected = activeClipIndex === idx;

            return (
              <div
                key={idx}
                onClick={() => onSelectClip(clip)}
                className={`cursor-pointer rounded-2xl p-5 border transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-zinc-850 dark:bg-zinc-900 border-amber-500 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500'
                    : 'bg-zinc-900/80 dark:bg-zinc-900/80 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-850/80'
                }`}
              >
                {/* Glow accent for selected */}
                {isSelected && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
                )}

                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-lg bg-zinc-800 text-amber-400 flex items-center justify-center text-xs font-black border border-zinc-700">
                      #{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-zinc-300 font-mono">
                      {formatTime(clip.startTime)} - {formatTime(clip.endTime)} ({Math.round(clip.duration)} detik)
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-amber-950/80 border border-amber-700/60 text-amber-300 text-xs font-black">
                    <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>Skor: {clip.viralScore}%</span>
                  </div>
                </div>

                <h4 className="text-sm font-bold text-white mb-2 group-hover:text-amber-300 transition-colors line-clamp-2">
                  {clip.title}
                </h4>

                {/* Hook description badge */}
                <div className="p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80 mb-4 space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-amber-400 font-bold">Kategori Hook:</span>
                    <span className="text-emerald-400 font-bold">✓ High Retention</span>
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-snug">{clip.hookType}</p>
                </div>

                {/* Bottom actions */}
                <div className="flex items-center justify-between pt-2 border-t border-zinc-800/60 text-xs">
                  <div className="flex items-center space-x-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-bold">
                      {clip.aspectRatio || '9:16'} Shorts
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold">
                      Anti-Deteksi
                    </span>
                  </div>

                  <button
                    type="button"
                    className={`flex items-center space-x-1 font-black ${
                      isSelected ? 'text-amber-400' : 'text-zinc-400 group-hover:text-white'
                    }`}
                  >
                    <span>{isSelected ? 'Sedang Dipilih' : 'Edit di Studio'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
