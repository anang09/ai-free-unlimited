'use client';

import React from 'react';
import {
  FolderHeart,
  Play,
  Trash2,
  Calendar,
  Flame,
  ShieldCheck,
  Music,
  Type,
  ChevronRight,
  Eraser,
} from 'lucide-react';

interface SavedClipData {
  id: number;
  title: string;
  startTime: number;
  endTime: number;
  duration: number;
  viralScore: number;
  hookType: string;
  aspectRatio: string;
  layoutMode?: string;
  watermarkRemoverSettings?: {
    enabled: boolean;
    presetArea: string;
    method: string;
  };
  antiDetectionSettings: {
    preset: string;
    speedShift: number;
    zoomScale: number;
  };
  textOverlays?: Array<{ text: string }>;
  audioSettings?: { customAudioName?: string };
  createdAt: string;
}

interface SavedClipsGalleryProps {
  savedClips: SavedClipData[];
  onLoadClip: (clip: SavedClipData) => void;
  onDeleteClip: (id: number) => void;
  isLoading: boolean;
}

export const SavedClipsGallery: React.FC<SavedClipsGalleryProps> = ({
  savedClips,
  onLoadClip,
  onDeleteClip,
  isLoading,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400">
              <FolderHeart className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-white">Koleksi Klip Tersimpan di Database</h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Daftar klip yang telah Anda rancang lengkap dengan perisai anti-deteksi, musik latar, dan teks.
          </p>
        </div>

        <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 self-start sm:self-auto">
          Total: {savedClips.length} Klip
        </span>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-zinc-500 text-xs animate-pulse">
          Memuat data klip dari database...
        </div>
      ) : savedClips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedClips.map((clip) => (
            <div
              key={clip.id}
              className="bg-zinc-900/80 rounded-2xl border border-zinc-800 hover:border-violet-500/40 p-5 space-y-4 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                    {clip.aspectRatio || '9:16'} Shorts
                  </span>
                  <div className="flex items-center space-x-1 text-amber-400 text-xs font-extrabold">
                    <Flame className="w-3.5 h-3.5 fill-current" />
                    <span>{clip.viralScore}%</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-violet-300 transition-colors line-clamp-2">
                  {clip.title}
                </h3>

                <div className="text-[11px] text-zinc-400 space-y-1">
                  <p>
                    Durasi: <span className="text-zinc-200 font-medium">{Math.round(clip.duration)}s</span> (
                    {formatTime(clip.startTime)} - {formatTime(clip.endTime)})
                  </p>
                  <p className="flex items-center space-x-1.5 text-emerald-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Anti-Deteksi: {clip.antiDetectionSettings?.preset?.toUpperCase() || 'STEALTH'}</span>
                  </p>
                  {clip.watermarkRemoverSettings?.enabled && (
                    <p className="flex items-center space-x-1.5 text-teal-400 font-medium">
                      <Eraser className="w-3.5 h-3.5" />
                      <span>Watermark Dihapus ({clip.watermarkRemoverSettings.presetArea.replace(/_/g, ' ')})</span>
                    </p>
                  )}
                  {clip.textOverlays && clip.textOverlays.length > 0 && (
                    <p className="flex items-center space-x-1.5 text-amber-400">
                      <Type className="w-3.5 h-3.5" />
                      <span>{clip.textOverlays.length} Teks Overlay</span>
                    </p>
                  )}
                  {clip.audioSettings?.customAudioName && (
                    <p className="flex items-center space-x-1.5 text-cyan-400 truncate">
                      <Music className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{clip.audioSettings.customAudioName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80 text-xs">
                <button
                  onClick={() => onLoadClip(clip)}
                  className="flex items-center space-x-1.5 font-bold text-violet-400 hover:text-violet-300"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Buka di Studio</span>
                </button>

                <button
                  onClick={() => onDeleteClip(clip.id)}
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-950/40 transition-all"
                  title="Hapus dari database"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-center space-y-3">
          <FolderHeart className="w-12 h-12 text-zinc-600 mx-auto" />
          <p className="text-sm font-bold text-zinc-300">Belum Ada Klip yang Tersimpan</p>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            Gunakan tab Import untuk memuat video, potong dengan Auto-Clip, sesuaikan teks & audio, lalu klik &quot;Simpan Klip ke Koleksi Proyek&quot;.
          </p>
        </div>
      )}
    </div>
  );
};
