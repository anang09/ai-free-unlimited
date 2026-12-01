'use client';

import React from 'react';
import {
  Eraser,
  Sparkles,
  Sliders,
  Eye,
  CheckCircle2,
  Box,
  Layers,
  Wand2,
} from 'lucide-react';
import { WatermarkRemoverConfig } from '@/lib/types';

interface WatermarkRemoverPanelProps {
  config: WatermarkRemoverConfig;
  onChange: (newConfig: WatermarkRemoverConfig) => void;
  showGuide: boolean;
  setShowGuide: (show: boolean) => void;
}

export const WatermarkRemoverPanel: React.FC<WatermarkRemoverPanelProps> = ({
  config,
  onChange,
  showGuide,
  setShowGuide,
}) => {
  const presets: Array<{
    id: WatermarkRemoverConfig['presetArea'];
    title: string;
    subtitle: string;
    badge: string;
  }> = [
    {
      id: 'tiktok_top_left',
      title: 'TikTok / IG Kiri Atas',
      subtitle: 'Menghapus logo TikTok / username di pojok kiri atas',
      badge: 'Paling Populer',
    },
    {
      id: 'tiktok_bottom_right',
      title: 'TikTok Kanan Bawah',
      subtitle: 'Menghapus logo TikTok di bagian kanan bawah',
      badge: 'Paling Populer',
    },
    {
      id: 'corner_top_right',
      title: 'Sudut Kanan Atas',
      subtitle: 'Menghapus watermark channel / logo TV di kanan atas',
      badge: 'YouTube / TV',
    },
    {
      id: 'corner_bottom_left',
      title: 'Sudut Kiri Bawah',
      subtitle: 'Menghapus subtitle / watermark di pojok kiri bawah',
      badge: 'Subtitle Lama',
    },
    {
      id: 'custom',
      title: 'Area Kustom Manual',
      subtitle: 'Atur koordinat X, Y, lebar & tinggi secara manual',
      badge: 'Presisi',
    },
  ];

  return (
    <div className="bg-zinc-900/80 dark:bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-6">
      {/* Header & Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-emerald-600/20 text-emerald-400">
              <Eraser className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-white">
              Penghapus Watermark Video (AI Inpaint & Smart Delogo)
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-emerald-500 to-teal-400 text-zinc-950">
              FITUR PRO AKTIF
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Hilangkan logo TikTok, Instagram Reels, CapCut, atau watermark pengganggu secara mulus tanpa merusak estetika video.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Guide preview toggle */}
          <button
            onClick={() => setShowGuide(!showGuide)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 border ${
              showGuide
                ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                : 'bg-zinc-800/80 border-zinc-700 text-zinc-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showGuide ? 'Sembunyikan Kotak' : 'Tampilkan Kotak'}</span>
          </button>

          {/* Master Switch */}
          <button
            onClick={() => onChange({ ...config, enabled: !config.enabled })}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-2 ${
              config.enabled
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            <span>{config.enabled ? '✓ Hapus Watermark: Aktif' : 'Aktifkan Penghapus'}</span>
          </button>
        </div>
      </div>

      {config.enabled ? (
        <div className="space-y-6">
          {/* Preset Selection */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
              <Wand2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Pilih Posisi Watermark yang Ingin Dihapus:</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {presets.map((p) => {
                const isSelected = config.presetArea === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => onChange({ ...config, presetArea: p.id })}
                    className={`cursor-pointer p-4 rounded-xl border transition-all flex flex-col justify-between space-y-2 ${
                      isSelected
                        ? 'bg-emerald-950/40 border-emerald-500 ring-1 ring-emerald-500 shadow-md shadow-emerald-500/10'
                        : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">{p.title}</span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300">
                        {p.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug">{p.subtitle}</p>
                    <span className="text-[10px] font-extrabold text-emerald-400">
                      {isSelected ? '✓ Terpilih' : 'Pilih Posisi Ini'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Removal Method */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Metode Penghapusan (Inpaint Technique):</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              {[
                {
                  id: 'smart_blur',
                  name: 'Smart Inpaint Blur',
                  desc: 'Mencairkan logo dengan warna latar belakang sekitar secara alami (Sangat Halus)',
                },
                {
                  id: 'inpaint_patch',
                  name: 'Content Patch',
                  desc: 'Menutupi logo dengan sampling tekstur piksel terdekat',
                },
                {
                  id: 'mosaic',
                  name: 'Mosaic Delogo',
                  desc: 'Efek piksel mikro untuk mengaburkan tanda air',
                },
                {
                  id: 'edge_crop',
                  name: 'Soft Vignette',
                  desc: 'Peredupan sudut halus untuk logo pojok gelap',
                },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => onChange({ ...config, method: m.id as any })}
                  className={`p-3 rounded-xl border text-left text-xs transition-all space-y-1 ${
                    config.method === m.id
                      ? 'bg-cyan-950/40 border-cyan-500 text-white ring-1 ring-cyan-500'
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <p className="font-bold text-white">{m.name}</p>
                  <p className="text-[10px] text-zinc-400 leading-tight">{m.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Sliders for Adjusting Box Position & Intensity */}
          <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-200 flex items-center space-x-2">
                <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                <span>Pengaturan Intensitas & Bounding Box</span>
              </label>
              <span className="text-[11px] text-zinc-400 font-mono">
                Radius Blur: {config.blurRadius || 18}px
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Kekuatan Blur (Intensitas)</span>
                  <span className="font-bold text-emerald-400">{config.blurRadius || 18}px</span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="40"
                  value={config.blurRadius || 18}
                  onChange={(e) => onChange({ ...config, blurRadius: parseInt(e.target.value, 10) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Kelembutan Tepi (Feather)</span>
                  <span className="font-bold text-emerald-400">{config.feather || 6}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={config.feather || 6}
                  onChange={(e) => onChange({ ...config, feather: parseInt(e.target.value, 10) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            {config.presetArea === 'custom' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-zinc-800">
                <div className="space-y-1">
                  <span className="text-[11px] text-zinc-400">Posisi X: {config.x}%</span>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={config.x}
                    onChange={(e) => onChange({ ...config, x: parseInt(e.target.value, 10) })}
                    className="w-full accent-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-zinc-400">Posisi Y: {config.y}%</span>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={config.y}
                    onChange={(e) => onChange({ ...config, y: parseInt(e.target.value, 10) })}
                    className="w-full accent-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-zinc-400">Lebar: {config.width}%</span>
                  <input
                    type="range"
                    min="8"
                    max="50"
                    value={config.width}
                    onChange={(e) => onChange({ ...config, width: parseInt(e.target.value, 10) })}
                    className="w-full accent-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-zinc-400">Tinggi: {config.height}%</span>
                  <input
                    type="range"
                    min="4"
                    max="30"
                    value={config.height}
                    onChange={(e) => onChange({ ...config, height: parseInt(e.target.value, 10) })}
                    className="w-full accent-emerald-500"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center rounded-xl bg-zinc-950/40 border border-zinc-800 space-y-2">
          <p className="text-xs text-zinc-400">
            Penghapus watermark sedang nonaktif. Aktifkan untuk menghapus logo TikTok, Instagram, atau watermark video.
          </p>
          <button
            onClick={() => onChange({ ...config, enabled: true })}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md"
          >
            Aktifkan Sekarang
          </button>
        </div>
      )}
    </div>
  );
};
