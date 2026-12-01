'use client';

import React, { useState } from 'react';
import {
  Type,
  Plus,
  Trash2,
  Sparkles,
  AlignVerticalJustifyCenter,
  Palette,
  Flame,
  Image as ImageIcon,
  Check,
  Camera,
  Layers,
} from 'lucide-react';
import { TextOverlay, TextStyleModel } from '@/lib/types';

interface TextOverlayPanelProps {
  overlays: TextOverlay[];
  onChange: (newOverlays: TextOverlay[]) => void;
  onCaptureThumbnail?: () => void;
}

export const TextOverlayPanel: React.FC<TextOverlayPanelProps> = ({
  overlays,
  onChange,
  onCaptureThumbnail,
}) => {
  const [activeEditingId, setActiveEditingId] = useState<string | null>(
    overlays.length > 0 ? overlays[0].id : null
  );

  const quickHooks = [
    'TONTON SAMPAI HABIS! 🔥',
    'PART 1: RAHASIA TERBONGKAR ⚡',
    'JANGAN SKIP INI PENTING! 😱',
    'FAKTA INI JARANG DIKETAHUI 👀',
    'POV: KETIKA KAMU SADAR... 💭',
    'PLOT TWIST DI DETIK KE-15 🤯',
    '99% ORANG SALAH DISINI ❌',
    'CARA CEPAT HASIL MAKSIMAL 🚀',
  ];

  const viralColorPresets = [
    { name: 'Kuning Hormozi', hex: '#FACC15' },
    { name: 'Hijau MrBeast', hex: '#22C55E' },
    { name: 'Putih Terang', hex: '#FFFFFF' },
    { name: 'Biru Neon Cyber', hex: '#22D3EE' },
    { name: 'Oranye Api', hex: '#FB923C' },
    { name: 'Merah Breaking', hex: '#EF4444' },
    { name: 'Pink Magenta', hex: '#F43F5E' },
  ];

  const viralBgPresets = [
    { name: 'Gelap Pekat (88%)', hex: 'rgba(0, 0, 0, 0.88)' },
    { name: 'Merah Breaking', hex: '#DC2626' },
    { name: 'Hijau Gelap', hex: 'rgba(5, 46, 22, 0.85)' },
    { name: 'Biru Navy', hex: 'rgba(15, 23, 42, 0.88)' },
    { name: 'Putih Bersih', hex: '#FFFFFF' },
    { name: 'Transparan', hex: 'transparent' },
  ];

  const textModels: Array<{
    id: TextStyleModel;
    name: string;
    desc: string;
    badge: string;
    defaultColor: string;
    defaultBg: string;
  }> = [
    {
      id: 'hormozi',
      name: '🔥 Alex Hormozi',
      desc: 'Teks kuning tebal dengan outline hitam kontras tinggi & pill gelap',
      badge: 'Paling Populer',
      defaultColor: '#FACC15',
      defaultBg: 'rgba(0,0,0,0.88)',
    },
    {
      id: 'mrbeast',
      name: '⚡ MrBeast Viral',
      desc: 'Pendaran hijau emerald menyala, teks putih-hijau kontras tinggi',
      badge: 'High Energy',
      defaultColor: '#4ADE80',
      defaultBg: 'rgba(5, 46, 22, 0.85)',
    },
    {
      id: 'breaking',
      name: '🚨 Breaking News',
      desc: 'Pita berita merah tebal dengan label BREAKING NEWS di atasnya',
      badge: 'Urgent Alert',
      defaultColor: '#FFFFFF',
      defaultBg: '#DC2626',
    },
    {
      id: 'pop3d',
      name: '💥 3D Pop Shadow',
      desc: 'Efek bayangan 3D timbul dengan gradasi oranye menyala',
      badge: '3D Style',
      defaultColor: '#FB923C',
      defaultBg: 'transparent',
    },
    {
      id: 'neon',
      name: '💡 Cyber Neon Glow',
      desc: 'Pendaran cahaya biru neon terang menarik mata penonton',
      badge: 'Tech & Game',
      defaultColor: '#22D3EE',
      defaultBg: 'transparent',
    },
    {
      id: 'minimal',
      name: '✨ Minimalist Clean',
      desc: 'Kapsul frosted glass gelap elegan dengan font putih kontemporer',
      badge: 'Elegan',
      defaultColor: '#FFFFFF',
      defaultBg: 'rgba(15, 23, 42, 0.82)',
    },
    {
      id: 'meme',
      name: '💬 Header Meme',
      desc: 'Kotak putih klasik di bagian paling atas layar gaya meme viral',
      badge: 'Komedi',
      defaultColor: '#000000',
      defaultBg: '#FFFFFF',
    },
  ];

  const addOverlay = (
    presetText = 'JUDUL THUMBNAIL VIRAL 🔥',
    style: TextStyleModel = 'hormozi',
    position: TextOverlay['position'] = 'top'
  ) => {
    const newId = `txt-${Date.now()}`;
    const model = textModels.find((m) => m.id === style) || textModels[0];

    const newOverlay: TextOverlay = {
      id: newId,
      text: presetText,
      style,
      position,
      posY: position === 'top' ? 16 : position === 'middle' ? 50 : 82,
      fontSize: position === 'top' ? 32 : 28,
      color: model.defaultColor,
      bgColor: model.defaultBg,
      outlineColor: '#000000',
      isThumbnailTitle: position === 'top',
    };

    const updated = [...overlays, newOverlay];
    onChange(updated);
    setActiveEditingId(newId);
  };

  const removeOverlay = (id: string) => {
    const updated = overlays.filter((o) => o.id !== id);
    onChange(updated);
    if (activeEditingId === id) {
      setActiveEditingId(updated.length > 0 ? updated[0].id : null);
    }
  };

  const updateActive = (patch: Partial<TextOverlay>) => {
    if (!activeEditingId) return;
    const updated = overlays.map((o) => (o.id === activeEditingId ? { ...o, ...patch } : o));
    onChange(updated);
  };

  const activeOverlay = overlays.find((o) => o.id === activeEditingId) || overlays[0];

  return (
    <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-amber-600/20 text-amber-400">
              <Type className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-white">
              Teks, Subtitle & Judul Thumbnail Video
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500 text-zinc-950">
              Viral Styler
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Tambahkan judul tebal untuk thumbnail atau caption animasi di posisi atas, tengah, maupun bawah.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {onCaptureThumbnail && (
            <button
              onClick={onCaptureThumbnail}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/40 text-xs font-bold transition-all flex items-center space-x-1.5 shadow-sm"
              title="Download gambar thumbnail saat ini"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Ambil Gambar Thumbnail</span>
            </button>
          )}

          <button
            onClick={() => addOverlay('JUDUL THUMBNAIL VIRAL 🔥', 'hormozi', 'top')}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black transition-all shadow-md shadow-amber-500/20"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Tambah Teks Baru</span>
          </button>
        </div>
      </div>

      {/* Quick Hook Presets Bar */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          <span>Preset Hook Cepat (Klik untuk Tambahkan):</span>
        </label>
        <div className="flex flex-wrap gap-1.5">
          {quickHooks.map((hook, idx) => (
            <button
              key={idx}
              onClick={() =>
                addOverlay(hook, idx % 2 === 0 ? 'hormozi' : 'breaking', idx === 0 ? 'top' : 'bottom')
              }
              className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-amber-500/60 text-[11px] text-zinc-300 hover:text-white transition-all"
            >
              {hook}
            </button>
          ))}
        </div>
      </div>

      {/* List of active overlays tabs */}
      {overlays.length > 0 ? (
        <div className="space-y-4 pt-1">
          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            {overlays.map((o, idx) => (
              <button
                key={o.id}
                onClick={() => setActiveEditingId(o.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  activeEditingId === o.id
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                }`}
              >
                <span>{o.isThumbnailTitle ? '🖼️ Judul Thumbnail' : `Teks #${idx + 1}`}</span>
                <span className="max-w-[120px] truncate text-[10px] text-zinc-500 font-mono">({o.text})</span>
              </button>
            ))}
          </div>

          {activeOverlay && (
            <div className="p-5 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-5">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-white">Edit Konten Teks</span>
                  {activeOverlay.isThumbnailTitle && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-900/60 text-indigo-300 border border-indigo-700/50">
                      Judul Thumbnail Aktif
                    </span>
                  )}
                </div>

                <button
                  onClick={() => removeOverlay(activeOverlay.id)}
                  className="flex items-center space-x-1 text-xs text-red-400 hover:text-red-300 font-bold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Teks Ini</span>
                </button>
              </div>

              {/* Text Input Box */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-400">Teks Headline / Subtitle:</label>
                <input
                  type="text"
                  value={activeOverlay.text}
                  onChange={(e) => updateActive({ text: e.target.value })}
                  placeholder="Tuliskan teks headline atau subtitle..."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-sm font-extrabold placeholder-zinc-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Model Text Selector */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Pilih Model Gaya Teks (Viral Models):</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {textModels.map((m) => {
                    const isSelected = activeOverlay.style === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() =>
                          updateActive({
                            style: m.id,
                            color: m.defaultColor,
                            bgColor: m.defaultBg,
                          })
                        }
                        className={`p-3 rounded-xl border text-left transition-all space-y-1 ${
                          isSelected
                            ? 'bg-amber-950/40 border-amber-500 ring-1 ring-amber-500 text-white shadow-md'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-white">{m.name}</span>
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                            {m.badge}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-400 leading-tight">{m.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Palette Choices */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                {/* Text Color */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
                      <Palette className="w-3.5 h-3.5 text-amber-400" />
                      <span>Warna Teks Utama:</span>
                    </label>
                    <div className="flex items-center space-x-1.5">
                      <span
                        className="w-4 h-4 rounded-full border border-zinc-600"
                        style={{ backgroundColor: activeOverlay.color }}
                      />
                      <input
                        type="color"
                        value={activeOverlay.color.startsWith('#') ? activeOverlay.color : '#FACC15'}
                        onChange={(e) => updateActive({ color: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {viralColorPresets.map((c) => (
                      <button
                        key={c.hex}
                        onClick={() => updateActive({ color: c.hex })}
                        className={`w-6 h-6 rounded-full border transition-all ${
                          activeOverlay.color.toLowerCase() === c.hex.toLowerCase()
                            ? 'ring-2 ring-amber-400 scale-110 border-white'
                            : 'border-zinc-700 opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Background Box Color */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Warna Background Kapsul:</span>
                    </label>
                    <div className="flex items-center space-x-1.5">
                      <span
                        className="w-4 h-4 rounded-full border border-zinc-600"
                        style={{ backgroundColor: activeOverlay.bgColor }}
                      />
                      <input
                        type="color"
                        value={activeOverlay.bgColor.startsWith('#') ? activeOverlay.bgColor : '#000000'}
                        onChange={(e) => updateActive({ bgColor: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-0"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {viralBgPresets.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => updateActive({ bgColor: c.hex })}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${
                          activeOverlay.bgColor === c.hex
                            ? 'bg-zinc-700 text-white border-amber-400'
                            : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Position & Size Adjusters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-300">Posisi Teks di Layar:</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['top', 'middle', 'bottom'] as const).map((pos) => (
                      <button
                        key={pos}
                        onClick={() =>
                          updateActive({
                            position: pos,
                            posY: pos === 'top' ? 16 : pos === 'middle' ? 50 : 82,
                            isThumbnailTitle: pos === 'top',
                          })
                        }
                        className={`py-2 text-xs font-black rounded-lg border transition-all ${
                          activeOverlay.position === pos
                            ? 'bg-amber-500 text-zinc-950 border-amber-400'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                        }`}
                      >
                        {pos === 'top' ? 'Atas (Thumbnail)' : pos === 'middle' ? 'Tengah' : 'Bawah (Sub)'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-zinc-300">Ukuran Teks:</label>
                    <span className="text-xs font-black text-amber-400">{activeOverlay.fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="56"
                    value={activeOverlay.fontSize}
                    onChange={(e) => updateActive({ fontSize: parseInt(e.target.value, 10) })}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-500">
                    <span>Kecil (18px)</span>
                    <span>Standar (32px)</span>
                    <span>Judul Jumbo (56px)</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 rounded-2xl bg-zinc-950/40 border border-zinc-800 text-center space-y-3">
          <Type className="w-10 h-10 text-zinc-600 mx-auto" />
          <p className="text-xs text-zinc-400">Belum ada teks atau caption yang ditambahkan ke klip ini.</p>
          <button
            onClick={() => addOverlay('JUDUL THUMBNAIL VIRAL 🔥', 'hormozi', 'top')}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black transition-all shadow-md shadow-amber-500/20"
          >
            + Buat Judul Thumbnail & Teks Pertama
          </button>
        </div>
      )}
    </div>
  );
};
