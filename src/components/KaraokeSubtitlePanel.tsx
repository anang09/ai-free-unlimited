'use client';

import React from 'react';
import {
  Sparkles,
  Type,
  Mic2,
  CheckCircle2,
  Edit3,
  AlignVerticalJustifyCenter,
} from 'lucide-react';
import { KaraokeSubtitleConfig } from '@/lib/types';

interface KaraokeSubtitlePanelProps {
  karaoke: KaraokeSubtitleConfig;
  onChange: (updated: KaraokeSubtitleConfig) => void;
}

export const KaraokeSubtitlePanel: React.FC<KaraokeSubtitlePanelProps> = ({
  karaoke,
  onChange,
}) => {
  const styles: Array<{
    id: KaraokeSubtitleConfig['style'];
    name: string;
    badge: string;
    desc: string;
    sampleColor: string;
  }> = [
    {
      id: 'hormozi_yellow',
      name: '🔥 Alex Hormozi Viral',
      badge: 'Paling Populer',
      desc: 'Font tebal kapital, sorotan kuning menyala dengan outline hitam kontras tinggi.',
      sampleColor: '#FACC15',
    },
    {
      id: 'karaoke_bounce',
      name: '⚡ Kinetic Pop / Bounce',
      badge: 'Retensi Tinggi',
      desc: 'Kata membesar (bounce effect) sinkron dengan ritme suara pembicara.',
      sampleColor: '#F97316',
    },
    {
      id: 'neon_cyan',
      name: '💡 Cyber Neon Glow',
      badge: 'Tech & Gaming',
      desc: 'Pendaran cahaya biru neon terang menarik mata penonton di detik pertama.',
      sampleColor: '#22D3EE',
    },
    {
      id: 'beast_green',
      name: '💰 MrBeast Emerald',
      badge: 'High Energy',
      desc: 'Sorotan hijau terang khas video tantangan & edukasi viral.',
      sampleColor: '#22C55E',
    },
    {
      id: 'clean_white',
      name: '✨ Minimal Clean',
      badge: 'Elegan',
      desc: 'Teks putih kontemporer dengan kapsul latar belakang gelap halus.',
      sampleColor: '#FFFFFF',
    },
  ];

  const updateTranscriptLine = (index: number, newWords: string) => {
    const updated = [...karaoke.sampleTranscript];
    updated[index] = { ...updated[index], words: newWords };
    onChange({ ...karaoke, sampleTranscript: updated });
  };

  return (
    <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-6">
      {/* Header with Master Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-amber-600/20 text-amber-400">
              <Mic2 className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-white">
              Subtitle Animasi Karaoke Otomatis (Word-by-Word AI)
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-yellow-400 text-zinc-950">
              VIP UNLOCKED
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Meningkatkan retensi penonton hingga 85% dengan animasi kata bergerak otomatis.
          </p>
        </div>

        {/* Master Switch */}
        <button
          onClick={() => onChange({ ...karaoke, enabled: !karaoke.enabled })}
          className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-2 ${
            karaoke.enabled
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
              : 'bg-zinc-800 text-zinc-400 hover:text-white'
          }`}
        >
          <span>{karaoke.enabled ? '✓ Subtitle Aktif' : 'Aktifkan Subtitle'}</span>
        </button>
      </div>

      {karaoke.enabled ? (
        <div className="space-y-6">
          {/* Style Presets Grid */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-zinc-300">Pilih Gaya Animasi Karaoke:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {styles.map((s) => {
                const isSelected = karaoke.style === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => onChange({ ...karaoke, style: s.id })}
                    className={`cursor-pointer p-4 rounded-xl border transition-all flex flex-col justify-between space-y-2 ${
                      isSelected
                        ? 'bg-amber-950/40 border-amber-500 ring-1 ring-amber-500 shadow-md shadow-amber-500/10'
                        : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{s.name}</span>
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: s.sampleColor }}
                      />
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug">{s.desc}</p>
                    <span className="text-[10px] font-extrabold text-amber-400">
                      {isSelected ? '✓ Terpilih' : 'Pilih'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Size and Position Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-950/60 border border-zinc-800">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-300">Ukuran Font Subtitle:</label>
                <span className="text-xs font-extrabold text-amber-400">{karaoke.fontSize}px</span>
              </div>
              <input
                type="range"
                min="20"
                max="46"
                value={karaoke.fontSize}
                onChange={(e) => onChange({ ...karaoke, fontSize: parseInt(e.target.value, 10) })}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300">Posisi Subtitle di Layar:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onChange({ ...karaoke, position: 'bottom' })}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    karaoke.position === 'bottom'
                      ? 'bg-amber-500 text-zinc-950 border-amber-400 font-extrabold'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                  }`}
                >
                  Bawah (Standar Shorts)
                </button>
                <button
                  onClick={() => onChange({ ...karaoke, position: 'middle' })}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    karaoke.position === 'middle'
                      ? 'bg-amber-500 text-zinc-950 border-amber-400 font-extrabold'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                  }`}
                >
                  Tengah (Center Focus)
                </button>
              </div>
            </div>
          </div>

          {/* Transcript Editor Lines */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
                <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                <span>Editor Kata & Timing Transkrip (Dapat Diubah):</span>
              </label>
              <span className="text-[11px] text-zinc-400">Sinkron otomatis dengan video</span>
            </div>

            <div className="space-y-2">
              {karaoke.sampleTranscript.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 p-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800"
                >
                  <span className="text-[11px] font-mono font-bold text-amber-400 px-2 py-1 rounded bg-zinc-900 shrink-0">
                    {item.time}s
                  </span>
                  <input
                    type="text"
                    value={item.words}
                    onChange={(e) => updateTranscriptLine(idx, e.target.value)}
                    className="flex-1 bg-transparent text-xs font-bold text-white focus:outline-none focus:text-amber-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center rounded-xl bg-zinc-950/40 border border-zinc-800 space-y-2">
          <p className="text-xs text-zinc-400">
            Subtitle animasi karaoke sedang nonaktif. Aktifkan untuk menampilkan teks bergaya Alex Hormozi.
          </p>
          <button
            onClick={() => onChange({ ...karaoke, enabled: true })}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-all"
          >
            Aktifkan Sekarang
          </button>
        </div>
      )}
    </div>
  );
};
