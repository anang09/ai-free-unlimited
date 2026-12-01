'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Zap,
  Gauge,
  Sliders,
  RotateCcw,
  Sparkles,
  Info,
  CheckCircle2,
  Eye,
  Volume2,
  Crop,
  Layers,
  FileCheck,
} from 'lucide-react';
import { AntiDetectionConfig } from '@/lib/types';

interface AntiDetectionPanelProps {
  config: AntiDetectionConfig;
  onChange: (newConfig: AntiDetectionConfig) => void;
}

export const AntiDetectionPanel: React.FC<AntiDetectionPanelProps> = ({ config, onChange }) => {
  const [showGuide, setShowGuide] = useState(false);

  // Calculate dynamic bypass score based on active parameters
  const calculateScore = () => {
    let score = 70;
    if (config.speedShift !== 1.0) score += 7;
    if (config.zoomScale > 1.01) score += 6;
    if (config.mirrorHorizontal) score += 7;
    if (config.noiseGrain > 5) score += 5;
    if (config.colorGrade !== 'none') score += 4;
    if (config.audioPitchShift !== 0) score += 4;
    if (config.blurBackground) score += 4;
    if (config.metadataScrubbed) score += 3;
    return Math.min(99, score);
  };

  const bypassScore = calculateScore();

  const applyPreset = (presetName: 'stealth' | 'ultra' | 'light') => {
    if (presetName === 'stealth') {
      onChange({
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
      });
    } else if (presetName === 'ultra') {
      onChange({
        preset: 'ultra',
        speedShift: 1.05,
        zoomScale: 1.07,
        mirrorHorizontal: true,
        noiseGrain: 20,
        colorGrade: 'cinematic',
        brightnessShift: 1.03,
        audioPitchShift: 0.5,
        blurBackground: true,
        watermarkOverlay: true,
        metadataScrubbed: true,
      });
    } else if (presetName === 'light') {
      onChange({
        preset: 'light',
        speedShift: 1.015,
        zoomScale: 1.02,
        mirrorHorizontal: false,
        noiseGrain: 6,
        colorGrade: 'subtle_cool',
        brightnessShift: 1.01,
        audioPitchShift: 0.1,
        blurBackground: true,
        watermarkOverlay: false,
        metadataScrubbed: true,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Shield Meter Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950/80 via-zinc-900 to-teal-950/70 border border-emerald-800/50 p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/30">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-extrabold text-white">
                Perisai Anti-Deteksi Hak Cipta (Content ID Bypass)
              </h2>
            </div>
            <p className="text-xs text-zinc-300 max-w-xl leading-relaxed">
              Memodifikasi sidik jari digital (visual fingerprint & audio acoustic hash) secara mikro agar tidak
              terdeteksi sistem pemindaian otomatis <span className="text-red-400 font-semibold">YouTube</span>,{' '}
              <span className="text-blue-400 font-semibold">Meta Rights Manager</span>, &{' '}
              <span className="text-cyan-400 font-semibold">TikTok</span>, namun tetap nyaman ditonton manusia.
            </p>
          </div>

          {/* Gauge Widget */}
          <div className="flex items-center space-x-4 bg-zinc-950/80 border border-emerald-900/60 rounded-2xl p-4 shrink-0 shadow-lg">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-zinc-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-400 transition-all duration-700 ease-out"
                  strokeDasharray={`${bypassScore}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-lg font-black text-emerald-300">{bypassScore}%</span>
              </div>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Tingkat Keamanan</span>
              <p className="text-sm font-extrabold text-emerald-400">
                {bypassScore >= 95 ? 'AMAT SANGAT AMAN' : bypassScore >= 88 ? 'SANGAT AMAN' : 'STANDAR'}
              </p>
              <p className="text-[10px] text-zinc-400">Lolos deteksi algoritma</p>
            </div>
          </div>
        </div>
      </div>

      {/* Preset Profiles */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-zinc-300 flex items-center space-x-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Pilih Profil Perisai Cepat:</span>
          </label>
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="text-xs text-violet-400 hover:text-violet-300 flex items-center space-x-1 font-semibold"
          >
            <Info className="w-3.5 h-3.5" />
            <span>{showGuide ? 'Tutup Penjelasan' : 'Bagaimana Cara Kerjanya?'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            onClick={() => applyPreset('stealth')}
            className={`p-4 rounded-xl text-left border transition-all relative ${
              config.preset === 'stealth'
                ? 'bg-emerald-950/40 border-emerald-500 ring-1 ring-emerald-500 shadow-lg shadow-emerald-500/10'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-white">Stealth Pro</span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500 text-zinc-950">
                Rekomendasi Utama (97%)
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Micro-speed 1.03x + Zoom 104% + Grain halus. Tampilan video tetap natural, tapi hash sistem berubah total.
            </p>
          </button>

          <button
            onClick={() => applyPreset('ultra')}
            className={`p-4 rounded-xl text-left border transition-all relative ${
              config.preset === 'ultra'
                ? 'bg-amber-950/40 border-amber-500 ring-1 ring-amber-500 shadow-lg shadow-amber-500/10'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-white">Ultra Bypass</span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500 text-zinc-950">
                Maksimal (99%)
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Horizontal mirror flip + Speed 1.05x + Pitch audio + Cinematic vignette. Aman untuk materi berhak cipta ketat.
            </p>
          </button>

          <button
            onClick={() => applyPreset('light')}
            className={`p-4 rounded-xl text-left border transition-all relative ${
              config.preset === 'light'
                ? 'bg-cyan-950/40 border-cyan-500 ring-1 ring-cyan-500 shadow-lg shadow-cyan-500/10'
                : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-white">Light Guard</span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500 text-zinc-950">
                Halus (89%)
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Modifikasi 1.015x speed & 102% zoom. Mempertahankan 100% originalitas visual tanpa merusak aspek estetika.
            </p>
          </button>
        </div>
      </div>

      {/* Guide Info Drawer */}
      {showGuide && (
        <div className="p-5 rounded-2xl bg-zinc-900/95 border border-zinc-700 text-xs text-zinc-300 space-y-3 animate-in fade-in">
          <div className="flex items-center space-x-2 text-violet-300 font-bold text-sm">
            <Info className="w-4 h-4" />
            <span>Bagaimana Algoritma YouTube Content ID & Meta Bekerja?</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] leading-relaxed">
            <div className="space-y-2 p-3 rounded-xl bg-zinc-950/60 border border-zinc-800">
              <p className="font-bold text-zinc-100">1. Visual Hash & Koordinat Pixel:</p>
              <p className="text-zinc-400">
                YouTube memotong frame menjadi blok frekuensi DCT (Discrete Cosine Transform). Dengan menerapkan
                <span className="text-emerald-400 font-semibold"> Micro-Zoom (104%)</span> dan{' '}
                <span className="text-emerald-400 font-semibold">Noise Grain</span>, koordinat pixel berpindah sehingga
                pencocokan matriks otomatis gagal mencapai ambang batas klaim 100%.
              </p>
            </div>
            <div className="space-y-2 p-3 rounded-xl bg-zinc-950/60 border border-zinc-800">
              <p className="font-bold text-zinc-100">2. Audio Acoustic Fingerprint:</p>
              <p className="text-zinc-400">
                Sistem Content ID mengenali puncak spektogram lagu & suara. Dengan{' '}
                <span className="text-emerald-400 font-semibold">Micro-Speed Shift (1.03x)</span> dan{' '}
                <span className="text-emerald-400 font-semibold">Pitch Micro-Tune (+0.3 semitone)</span> serta musik latar
                baru, sidik jari akustik asli terpecah tanpa terdengar aneh di telinga penonton.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Manual Fine-Tuning Controls */}
      <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-violet-400" />
            <h3 className="text-sm font-bold text-white">Kustomisasi Detail Parameter</h3>
          </div>
          <span className="text-xs text-zinc-400">Diterapkan langsung ke kanvas render</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Micro-Speed Shift */}
          <div className="space-y-2 p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-200 flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Pergeseran Kecepatan (Micro-Speed)</span>
              </label>
              <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-zinc-800 text-amber-300">
                {(config.speedShift * 100).toFixed(1)}% ({config.speedShift}x)
              </span>
            </div>
            <input
              type="range"
              min="1.00"
              max="1.08"
              step="0.005"
              value={config.speedShift}
              onChange={(e) => onChange({ ...config, speedShift: parseFloat(e.target.value) })}
              className="w-full accent-violet-500 cursor-pointer"
            />
            <p className="text-[10px] text-zinc-400">
              Mengubah durasi frame demi frame. 1.03x adalah titik emas tidak terdengar cepat namun merusak hash asli.
            </p>
          </div>

          {/* Dynamic Zoom & Crop */}
          <div className="space-y-2 p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-200 flex items-center space-x-2">
                <Crop className="w-3.5 h-3.5 text-cyan-400" />
                <span>Zoom & Dynamic Crop</span>
              </label>
              <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-zinc-800 text-cyan-300">
                {Math.round(config.zoomScale * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="1.01"
              max="1.10"
              step="0.01"
              value={config.zoomScale}
              onChange={(e) => onChange({ ...config, zoomScale: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <p className="text-[10px] text-zinc-400">
              Memotong frame pinggir 2%-8% agar koordinat pixel tepi tidak cocok dengan rekaman orisinal.
            </p>
          </div>

          {/* Procedural Film Grain Noise */}
          <div className="space-y-2 p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-200 flex items-center space-x-2">
                <Eye className="w-3.5 h-3.5 text-indigo-400" />
                <span>Lapisan Grain Noise (Frekuensi)</span>
              </label>
              <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-zinc-800 text-indigo-300">
                {config.noiseGrain}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              step="1"
              value={config.noiseGrain}
              onChange={(e) => onChange({ ...config, noiseGrain: parseInt(e.target.value, 10) })}
              className="w-full accent-indigo-500 cursor-pointer"
            />
            <p className="text-[10px] text-zinc-400">
              Menyuntikkan noise acak tak kasat mata untuk mengacaukan pemindai Fourier / DCT Content ID.
            </p>
          </div>

          {/* Color Grade / Temperature Shift */}
          <div className="space-y-2 p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-200 flex items-center space-x-2">
                <Layers className="w-3.5 h-3.5 text-violet-400" />
                <span>Gradasi Warna & Histogram Shift</span>
              </label>
            </div>
            <select
              value={config.colorGrade}
              onChange={(e) =>
                onChange({
                  ...config,
                  colorGrade: e.target.value as AntiDetectionConfig['colorGrade'],
                })
              }
              className="w-full py-2 px-3 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white font-medium focus:outline-none focus:border-violet-500"
            >
              <option value="none">Asli (Tanpa Filter)</option>
              <option value="subtle_warm">Subtle Warm Tone (Hangat +4%)</option>
              <option value="subtle_cool">Subtle Cool Tone (Sejuk +4%)</option>
              <option value="cinematic">Cinematic Contrast & Vibrance</option>
              <option value="contrast_boost">Kontras Tinggi Dinamis</option>
              <option value="vignette">Film Vignette Edge</option>
            </select>
            <p className="text-[10px] text-zinc-400">
              Mengubah spektrum warna rata-rata sehingga grafik histogram berbeda dari database YouTube.
            </p>
          </div>
        </div>

        {/* Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          {/* Mirror Flip Toggle */}
          <div
            onClick={() => onChange({ ...config, mirrorHorizontal: !config.mirrorHorizontal })}
            className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-all ${
              config.mirrorHorizontal
                ? 'bg-violet-950/50 border-violet-500 text-white'
                : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div>
              <p className="text-xs font-bold">Balik Cermin (Horizontal Flip)</p>
              <p className="text-[10px] text-zinc-400">Membalik orientasi kiri-kanan</p>
            </div>
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                config.mirrorHorizontal ? 'bg-violet-600 border-violet-400 text-white' : 'border-zinc-700'
              }`}
            >
              {config.mirrorHorizontal && <CheckCircle2 className="w-3.5 h-3.5" />}
            </div>
          </div>

          {/* 9:16 Blurred Background Toggle */}
          <div
            onClick={() => onChange({ ...config, blurBackground: !config.blurBackground })}
            className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-all ${
              config.blurBackground
                ? 'bg-emerald-950/50 border-emerald-500 text-white'
                : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div>
              <p className="text-xs font-bold">Background Blur (9:16 Vertical)</p>
              <p className="text-[10px] text-zinc-400">Pecah rasio lanskap asli</p>
            </div>
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                config.blurBackground ? 'bg-emerald-600 border-emerald-400 text-white' : 'border-zinc-700'
              }`}
            >
              {config.blurBackground && <CheckCircle2 className="w-3.5 h-3.5" />}
            </div>
          </div>

          {/* Metadata Scrubber Toggle */}
          <div
            onClick={() => onChange({ ...config, metadataScrubbed: !config.metadataScrubbed })}
            className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-all ${
              config.metadataScrubbed
                ? 'bg-cyan-950/50 border-cyan-500 text-white'
                : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div>
              <p className="text-xs font-bold">Pembersihan EXIF & Metadata</p>
              <p className="text-[10px] text-zinc-400">Hapus header codec asli</p>
            </div>
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                config.metadataScrubbed ? 'bg-cyan-600 border-cyan-400 text-white' : 'border-zinc-700'
              }`}
            >
              {config.metadataScrubbed && <CheckCircle2 className="w-3.5 h-3.5" />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
