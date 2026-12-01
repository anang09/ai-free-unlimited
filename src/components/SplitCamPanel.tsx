'use client';

import React from 'react';
import {
  Gamepad2,
  Users,
  UserCheck,
  Maximize2,
  Sliders,
  Sparkles,
  ShieldCheck,
  Tv,
} from 'lucide-react';
import { LayoutMode } from '@/lib/types';

interface SplitCamPanelProps {
  layoutMode: LayoutMode;
  faceTrackingX: number;
  onLayoutChange: (mode: LayoutMode) => void;
  onFaceTrackChange: (offset: number) => void;
}

export const SplitCamPanel: React.FC<SplitCamPanelProps> = ({
  layoutMode,
  faceTrackingX,
  onLayoutChange,
  onFaceTrackChange,
}) => {
  return (
    <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-400">
              <Gamepad2 className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-white">
              Mode Layout Auto Klipper: Split Cam Gaming & Face Tracking
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-yellow-400 text-zinc-950">
              VIP FITUR TERBUKA
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Fitur khusus Auto Klipper untuk memisahkan area facecam gamer dan gameplay, atau podcast 2 pembicara.
          </p>
        </div>
      </div>

      {/* Preset Layout Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Option 1: Auto Face Tracking */}
        <button
          onClick={() => onLayoutChange('auto_face')}
          className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between space-y-3 ${
            layoutMode === 'auto_face'
              ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500 shadow-lg shadow-indigo-500/10'
              : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                <UserCheck className="w-4 h-4" />
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-900 text-indigo-300">
                Podcast / Bicara
              </span>
            </div>
            <p className="text-xs font-bold text-white pt-1">Auto Face Tracking</p>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Kamera mengikuti wajah pembicara aktif & reframe otomatis ke 9:16 portrait.
            </p>
          </div>
          <span className="text-[10px] font-extrabold text-indigo-400">
            {layoutMode === 'auto_face' ? '✓ Sedang Aktif' : 'Pilih Mode Ini'}
          </span>
        </button>

        {/* Option 2: Gaming Split Cam */}
        <button
          onClick={() => onLayoutChange('split_cam_gaming')}
          className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between space-y-3 ${
            layoutMode === 'split_cam_gaming'
              ? 'bg-violet-950/40 border-violet-500 ring-1 ring-violet-500 shadow-lg shadow-violet-500/10'
              : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="p-1.5 rounded-lg bg-violet-500/10 text-violet-400">
                <Gamepad2 className="w-4 h-4" />
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-900 text-violet-300">
                Khas Auto Klipper
              </span>
            </div>
            <p className="text-xs font-bold text-white pt-1">Gaming Split Cam</p>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Atas: Reaksi / Facecam gamer, Bawah: Layar gameplay resolusi penuh.
            </p>
          </div>
          <span className="text-[10px] font-extrabold text-violet-400">
            {layoutMode === 'split_cam_gaming' ? '✓ Sedang Aktif' : 'Pilih Mode Ini'}
          </span>
        </button>

        {/* Option 3: Podcast Multi-Speaker Split */}
        <button
          onClick={() => onLayoutChange('split_podcast')}
          className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between space-y-3 ${
            layoutMode === 'split_podcast'
              ? 'bg-emerald-950/40 border-emerald-500 ring-1 ring-emerald-500 shadow-lg shadow-emerald-500/10'
              : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Users className="w-4 h-4" />
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-900 text-emerald-300">
                2 Pembicara
              </span>
            </div>
            <p className="text-xs font-bold text-white pt-1">Multi-Speaker Split</p>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Layar dibagi 2 (Atas: Host, Bawah: Narasumber / Tamu podcast).
            </p>
          </div>
          <span className="text-[10px] font-extrabold text-emerald-400">
            {layoutMode === 'split_podcast' ? '✓ Sedang Aktif' : 'Pilih Mode Ini'}
          </span>
        </button>

        {/* Option 4: Full Reframe / Blur Background */}
        <button
          onClick={() => onLayoutChange('full_reframe')}
          className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between space-y-3 ${
            layoutMode === 'full_reframe'
              ? 'bg-cyan-950/40 border-cyan-500 ring-1 ring-cyan-500 shadow-lg shadow-cyan-500/10'
              : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                <Tv className="w-4 h-4" />
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-900 text-cyan-300">
                Klasik
              </span>
            </div>
            <p className="text-xs font-bold text-white pt-1">Full 9:16 + Blur Side</p>
            <p className="text-[11px] text-zinc-400 leading-snug">
              Video orisinal di tengah dengan sisi atas/bawah efek background blur.
            </p>
          </div>
          <span className="text-[10px] font-extrabold text-cyan-400">
            {layoutMode === 'full_reframe' ? '✓ Sedang Aktif' : 'Pilih Mode Ini'}
          </span>
        </button>
      </div>

      {/* Face Tracking Center Adjustment */}
      <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-zinc-200 flex items-center space-x-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span>Penyelarasan Titik Fokus Pembicara (Center Offset)</span>
          </label>
          <span className="text-xs font-extrabold text-indigo-400 font-mono">
            {faceTrackingX > 0 ? `+${faceTrackingX}% Kanan` : faceTrackingX < 0 ? `${faceTrackingX}% Kiri` : 'Tepat di Tengah (0%)'}
          </span>
        </div>

        <input
          type="range"
          min="-50"
          max="50"
          step="1"
          value={faceTrackingX}
          onChange={(e) => onFaceTrackChange(parseInt(e.target.value, 10))}
          className="w-full accent-indigo-500 cursor-pointer"
        />

        <div className="flex items-center justify-between text-[10px] text-zinc-500">
          <span>Geser Kiri (-50%)</span>
          <button
            onClick={() => onFaceTrackChange(0)}
            className="text-indigo-400 hover:underline font-semibold"
          >
            Reset ke Tengah (0%)
          </button>
          <span>Geser Kanan (+50%)</span>
        </div>
      </div>
    </div>
  );
};
