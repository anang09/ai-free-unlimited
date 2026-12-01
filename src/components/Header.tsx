'use client';

import React from 'react';
import {
  Scissors,
  Sparkles,
  Gamepad2,
  Mic2,
  ShieldCheck,
  Video,
  Share2,
  FolderHeart,
  Crown,
  Zap,
  Eraser,
  Sun,
  Moon,
  Smartphone,
} from 'lucide-react';

interface HeaderProps {
  activeTab: 'import' | 'clipper' | 'studio' | 'splitcam' | 'karaoke' | 'watermark' | 'shield' | 'scheduler' | 'saved';
  setActiveTab: (
    tab: 'import' | 'clipper' | 'studio' | 'splitcam' | 'karaoke' | 'watermark' | 'shield' | 'scheduler' | 'saved'
  ) => void;
  hasVideo: boolean;
  savedCount: number;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  hasVideo,
  savedCount,
  theme,
  toggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl transition-colors shadow-sm dark:shadow-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo & Brand Auto Klipper */}
          <div
            className="flex items-center space-x-3 cursor-pointer shrink-0"
            onClick={() => setActiveTab('import')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-violet-600 p-[2px] shadow-lg shadow-amber-500/25">
              <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
                <Scissors className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-xl tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-amber-600 dark:from-white dark:via-zinc-100 dark:to-amber-300 bg-clip-text text-transparent">
                  Auto<span className="text-amber-500 dark:text-amber-400"> Klipper</span>
                </span>
                <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-yellow-400 text-zinc-950 shadow-sm">
                  <Crown className="w-3 h-3 fill-current" />
                  <span>VIP PRO UNLOCKED</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 hidden lg:block">
                #1 AI Video Clipping di Indonesia • Potong Cepat YouTube/FB/IG & Hapus Watermark
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto py-1">
            <button
              onClick={() => setActiveTab('import')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'import'
                  ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Import Link</span>
            </button>

            <button
              onClick={() => setActiveTab('clipper')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'clipper'
                  ? 'bg-amber-600/20 text-amber-600 dark:text-amber-300 border border-amber-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span>Auto-Clip</span>
            </button>

            <button
              onClick={() => setActiveTab('studio')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'studio'
                  ? 'bg-amber-500 text-zinc-950 font-black shadow-md shadow-amber-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('watermark')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'watermark'
                  ? 'bg-emerald-600/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Eraser className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span>Hapus Watermark</span>
            </button>

            <button
              onClick={() => setActiveTab('splitcam')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'splitcam'
                  ? 'bg-indigo-600/20 text-indigo-600 dark:text-indigo-300 border border-indigo-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
              <span className="hidden md:inline">Split Cam</span>
              <span>Gaming</span>
            </button>

            <button
              onClick={() => setActiveTab('karaoke')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'karaoke'
                  ? 'bg-amber-600/20 text-amber-600 dark:text-amber-300 border border-amber-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Mic2 className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              <span>Karaoke</span>
            </button>

            <button
              onClick={() => setActiveTab('shield')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'shield'
                  ? 'bg-emerald-600/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span className="hidden lg:inline">Perisai</span>
              <span>Anti-Deteksi</span>
            </button>

            <button
              onClick={() => setActiveTab('scheduler')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'scheduler'
                  ? 'bg-pink-600/20 text-pink-600 dark:text-pink-300 border border-pink-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Share2 className="w-3.5 h-3.5 text-pink-500 dark:text-pink-400" />
              <span>FYP 2026</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'saved'
                  ? 'bg-cyan-600/20 text-cyan-600 dark:text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <FolderHeart className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
              <span>Koleksi</span>
              {savedCount > 0 && (
                <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-cyan-500 text-zinc-950 font-black">
                  {savedCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Controls: Theme Toggle & Turbo status */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-zinc-800 shrink-0">
            {/* Theme Toggle Button (Dark & Light) */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-amber-500 dark:hover:text-amber-400 transition-all border border-slate-300 dark:border-zinc-800 shadow-sm"
              title={theme === 'dark' ? 'Ganti ke Tema Terang' : 'Ganti ke Tema Gelap'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            <div className="hidden xl:flex items-center space-x-2">
              <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700/50 text-amber-800 dark:text-amber-300 text-xs font-black">
                <Zap className="w-3.5 h-3.5 fill-current text-amber-500 dark:text-amber-400" />
                <span>Turbo 3X</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
