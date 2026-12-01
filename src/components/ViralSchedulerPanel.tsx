'use client';

import React, { useState } from 'react';
import {
  Share2,
  Calendar,
  Clock,
  Copy,
  Check,
  Flame,
  Sparkles,
  Send,
  Zap,
} from 'lucide-react';
import { ClipItem } from '@/lib/types';

interface ViralSchedulerPanelProps {
  clip: ClipItem;
}

export const ViralSchedulerPanel: React.FC<ViralSchedulerPanelProps> = ({ clip }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState<string | null>(null);
  const [publishedSuccess, setPublishedSuccess] = useState<string | null>(null);

  // Generate intelligent platform-specific captions based on clip title
  const ytTitle = `${clip.title} #Shorts #Viral`;
  const tiktokCaption = `Gak nyangka ternyata begini faktanya! 😱 Simak sampai akhir biar paham! 🔥\n\n${clip.hookType}\n\n#fyp #foryou #viral #trending #edukasi #tips`;
  const reelsCaption = `Simpan & share video ini ke teman kamu! 📌 Rahasia yang jarang dibahas.\n\n#reelsindonesia #kontenviral #shorts #creator`;
  const hashtags = '#fyp #trending #viral #shorts #reels #autoklipper #kontenkreator #algoritma #foryou';

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const simulateAutoUpload = (platform: string) => {
    setIsPublishing(platform);
    setTimeout(() => {
      setIsPublishing(null);
      setPublishedSuccess(`Klip berhasil dijadwalkan ke ${platform} untuk jam FYP berikutnya!`);
      setTimeout(() => setPublishedSuccess(null), 4000);
    }, 1200);
  };

  return (
    <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-pink-600/20 text-pink-400">
              <Share2 className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-white">
              Auto Klipper Auto Upload & Jadwal FYP Terbaik 2026
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-yellow-400 text-zinc-950">
              VIP LIFETIME TERBUKA
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Generate judul, deskripsi, & hashtag siap salin serta simulasi auto-upload langsung ke 5 platform.
          </p>
        </div>
      </div>

      {publishedSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center space-x-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span>{publishedSuccess}</span>
        </div>
      )}

      {/* Best Hours WIB Recommendation Widget */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/40 to-pink-950/40 border border-indigo-800/50 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-bold text-indigo-300">
            <Clock className="w-4 h-4" />
            <span>Rekomendasi Jam FYP Indonesia (WIB) Hari Ini:</span>
          </div>
          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
            Algoritma 2026
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800 text-center">
            <p className="text-[10px] text-zinc-400">Siang (Istirahat)</p>
            <p className="text-xs font-extrabold text-amber-300">11:45 - 13:15 WIB</p>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800 text-center">
            <p className="text-[10px] text-zinc-400">Sore (Pulang Kerja)</p>
            <p className="text-xs font-extrabold text-amber-300">16:30 - 18:00 WIB</p>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800 text-center border-amber-500/40 bg-amber-950/10">
            <p className="text-[10px] text-amber-400 font-bold">Malam (Peak Traffic 🔥)</p>
            <p className="text-xs font-extrabold text-emerald-300">19:30 - 21:45 WIB</p>
          </div>
        </div>
      </div>

      {/* 1-Click Platform Auto Upload Simulator */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-zinc-300">Simulasi Auto-Upload 1-Klik Auto Klipper Pro:</label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(['TikTok', 'YouTube Shorts', 'Instagram Reels', 'Facebook', 'Threads'] as const).map((p) => (
            <button
              key={p}
              onClick={() => simulateAutoUpload(p)}
              disabled={isPublishing === p}
              className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 hover:border-violet-500 hover:bg-zinc-900 transition-all text-center space-y-1.5"
            >
              <Send className="w-4 h-4 mx-auto text-violet-400" />
              <p className="text-xs font-bold text-white truncate">{p}</p>
              <span className="block text-[10px] text-emerald-400 font-bold">
                {isPublishing === p ? 'Menjadwalkan...' : 'Jadwalkan'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Metadata Generator Box */}
      <div className="space-y-4 pt-2">
        {/* YouTube Title */}
        <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-300">Judul Rekomendasi (YouTube Shorts / FB):</span>
            <button
              onClick={() => copyToClipboard(ytTitle, 'yt')}
              className="text-[11px] font-bold text-violet-400 hover:text-violet-300 flex items-center space-x-1"
            >
              {copiedField === 'yt' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedField === 'yt' ? 'Tersalin!' : 'Salin'}</span>
            </button>
          </div>
          <p className="text-xs text-white font-mono bg-zinc-900 p-2 rounded-lg">{ytTitle}</p>
        </div>

        {/* TikTok Caption */}
        <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-300">Caption Viral TikTok / Instagram Reels:</span>
            <button
              onClick={() => copyToClipboard(tiktokCaption, 'tt')}
              className="text-[11px] font-bold text-violet-400 hover:text-violet-300 flex items-center space-x-1"
            >
              {copiedField === 'tt' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedField === 'tt' ? 'Tersalin!' : 'Salin'}</span>
            </button>
          </div>
          <p className="text-xs text-white whitespace-pre-line font-mono bg-zinc-900 p-2 rounded-lg">{tiktokCaption}</p>
        </div>

        {/* Viral Hashtags */}
        <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-300">Hashtags Viral Siap Salin:</span>
            <button
              onClick={() => copyToClipboard(hashtags, 'tags')}
              className="text-[11px] font-bold text-violet-400 hover:text-violet-300 flex items-center space-x-1"
            >
              {copiedField === 'tags' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedField === 'tags' ? 'Tersalin!' : 'Salin'}</span>
            </button>
          </div>
          <p className="text-xs text-amber-300 font-mono bg-zinc-900 p-2 rounded-lg">{hashtags}</p>
        </div>
      </div>
    </div>
  );
};
