'use client';

import React, { useRef, useState } from 'react';
import {
  Music,
  UploadCloud,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Repeat,
  Sparkles,
  CheckCircle2,
  Trash2,
  Disc,
} from 'lucide-react';
import { AudioConfig } from '@/lib/types';
import { SAMPLE_AUDIO_TRACKS } from '@/lib/audio-presets';

interface AudioEnginePanelProps {
  audioConfig: AudioConfig;
  onChange: (newConfig: AudioConfig) => void;
}

export const AudioEnginePanel: React.FC<AudioEnginePanelProps> = ({ audioConfig, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioPreviewRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('audio/')) {
      alert('Harap unggah file audio yang valid (MP3, WAV, AAC, M4A, OGG)');
      return;
    }

    const objectUrl = URL.createObjectURL(file);

    onChange({
      ...audioConfig,
      customAudioFile: file,
      customAudioUrl: objectUrl,
      customAudioName: file.name,
    });

    if (audioPreviewRef.current) {
      audioPreviewRef.current.src = objectUrl;
    }
  };

  const selectSampleTrack = (track: typeof SAMPLE_AUDIO_TRACKS[0]) => {
    onChange({
      ...audioConfig,
      customAudioUrl: track.url,
      customAudioName: track.name,
      customAudioFile: null,
    });

    if (audioPreviewRef.current) {
      audioPreviewRef.current.src = track.url;
    }
  };

  const removeAudio = () => {
    if (audioPreviewRef.current) {
      audioPreviewRef.current.pause();
      setIsPlayingPreview(false);
    }
    onChange({
      ...audioConfig,
      customAudioFile: null,
      customAudioUrl: undefined,
      customAudioName: undefined,
    });
  };

  const togglePreview = () => {
    if (!audioConfig.customAudioUrl) return;

    if (!audioPreviewRef.current) {
      audioPreviewRef.current = new Audio(audioConfig.customAudioUrl);
      audioPreviewRef.current.onended = () => setIsPlayingPreview(false);
    } else {
      audioPreviewRef.current.src = audioConfig.customAudioUrl;
    }

    if (isPlayingPreview) {
      audioPreviewRef.current.pause();
      setIsPlayingPreview(false);
    } else {
      audioPreviewRef.current.volume = (audioConfig.bgmVolume || 35) / 100;
      audioPreviewRef.current
        .play()
        .then(() => setIsPlayingPreview(true))
        .catch(() => setIsPlayingPreview(false));
    }
  };

  return (
    <div className="bg-zinc-900/80 rounded-2xl border border-zinc-800 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <div className="flex items-center space-x-2">
          <span className="p-1.5 rounded-lg bg-cyan-600/20 text-cyan-400">
            <Music className="w-4 h-4" />
          </span>
          <h3 className="text-sm font-bold text-white">Audio & Musik Latar (BGM)</h3>
        </div>
        <span className="text-[11px] text-zinc-400">
          Campur audio asli dengan BGM baru untuk merusak Content ID hash
        </span>
      </div>

      {/* Upload Zone */}
      <div className="space-y-4">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleAudioUpload}
          accept="audio/mp3,audio/wav,audio/aac,audio/m4a,audio/ogg"
          className="hidden"
        />

        {audioConfig.customAudioUrl ? (
          /* Active Audio Track Banner */
          <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/80 flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3 overflow-hidden">
              <button
                onClick={togglePreview}
                className="w-10 h-10 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-cyan-600/20 transition-all"
              >
                {isPlayingPreview ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
              <div className="overflow-hidden">
                <div className="flex items-center space-x-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-900/80 text-cyan-300">
                    Audio Terpasang
                  </span>
                  <p className="text-xs font-bold text-white truncate max-w-[200px] sm:max-w-xs">
                    {audioConfig.customAudioName || 'Audio Kustom'}
                  </p>
                </div>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Klik tombol play untuk mendengarkan tes suara
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold transition-all"
              >
                Ganti
              </button>
              <button
                onClick={removeAudio}
                className="p-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/60 text-red-400 transition-all"
                title="Hapus Audio"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Upload Button Dropzone */
          <div
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer p-6 rounded-xl bg-zinc-950/60 border border-dashed border-zinc-700 hover:border-cyan-500/60 transition-all text-center space-y-2 group"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-600/10 border border-cyan-500/20 text-cyan-400 mx-auto flex items-center justify-center group-hover:scale-110 transition-all">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold text-zinc-200">
              Pilih / Unggah Audio dari Perangkat Anda (MP3, WAV, M4A, AAC)
            </p>
            <p className="text-[11px] text-zinc-500">
              Bisa lagu viral, efek suara, atau narasi voiceover tambahan
            </p>
          </div>
        )}
      </div>

      {/* Dual Volume Mixer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-zinc-950/60 border border-zinc-800">
        {/* Original Video Volume */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
              <Volume2 className="w-3.5 h-3.5 text-violet-400" />
              <span>Volume Video Asli</span>
            </label>
            <span className="text-xs font-extrabold text-violet-400">{audioConfig.originalVolume}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="150"
            value={audioConfig.originalVolume}
            onChange={(e) => onChange({ ...audioConfig, originalVolume: parseInt(e.target.value, 10) })}
            className="w-full accent-violet-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-500">
            <span>Bisu (0%)</span>
            <span>Standar (100%)</span>
            <span>Boost (150%)</span>
          </div>
        </div>

        {/* Custom BGM Volume */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
              <Disc className="w-3.5 h-3.5 text-cyan-400" />
              <span>Volume Musik Latar (BGM)</span>
            </label>
            <span className="text-xs font-extrabold text-cyan-400">{audioConfig.bgmVolume}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="150"
            value={audioConfig.bgmVolume}
            onChange={(e) => onChange({ ...audioConfig, bgmVolume: parseInt(e.target.value, 10) })}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-500">
            <span>Halus (20%)</span>
            <span>Seimbang (40%)</span>
            <span>Dominan (100%)</span>
          </div>
        </div>
      </div>

      {/* Preset Copyright-Free Viral Sounds */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-zinc-300 flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Atau Pilih Musik Bebas Hak Cipta Siap Pakai:</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SAMPLE_AUDIO_TRACKS.map((track) => {
            const isSelected = audioConfig.customAudioName === track.name;
            return (
              <div
                key={track.id}
                onClick={() => selectSampleTrack(track)}
                className={`cursor-pointer p-3 rounded-xl border flex items-center justify-between transition-all ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-500 ring-1 ring-cyan-500'
                    : 'bg-zinc-950/40 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="overflow-hidden pr-2">
                  <p className="text-xs font-bold text-white truncate">{track.name}</p>
                  <p className="text-[10px] text-zinc-400">{track.bpm} BPM • {track.duration}</p>
                </div>

                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    isSelected ? 'bg-cyan-500 text-zinc-950' : 'bg-zinc-800 text-zinc-300'
                  }`}
                >
                  {isSelected ? 'Aktif' : 'Pilih'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
