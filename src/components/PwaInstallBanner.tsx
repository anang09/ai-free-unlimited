'use client';

import React, { useState, useEffect } from 'react';
import {
  Download,
  Smartphone,
  Monitor,
  X,
  Sparkles,
  CheckCircle2,
  Share2,
  PlusSquare,
} from 'lucide-react';

export const PwaInstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [isIos, setIsIos] = useState<boolean>(false);

  useEffect(() => {
    // Check if running in standalone PWA mode
    if (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    ) {
      setIsInstalled(true);
    }

    // Detect iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIos(isIosDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowModal(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowModal(true);
    }
  };

  if (isInstalled) {
    return null;
  }

  return (
    <>
      {/* Top / Floating Install Pill */}
      <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-violet-600/15 border-b border-amber-500/30 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <span className="p-1 rounded-lg bg-amber-500 text-zinc-950 font-black">
              <Smartphone className="w-3.5 h-3.5" />
            </span>
            <span className="font-bold text-zinc-200">
              Instal Auto Klipper sebagai Aplikasi Web (PWA):
            </span>
            <span className="text-zinc-400 hidden sm:inline">
              Akses cepat dari layar utama HP / Desktop tanpa browser URL bar.
            </span>
          </div>

          <button
            onClick={handleInstallClick}
            className="px-3.5 py-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 text-xs font-black shadow-md flex items-center space-x-1.5 transition-all"
          >
            <Download className="w-3.5 h-3.5 stroke-[3]" />
            <span>Instal Aplikasi Sekarang</span>
          </button>
        </div>
      </div>

      {/* Guide Modal if browser doesn't support automatic prompt or on iOS */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-2xl space-y-4 text-zinc-100">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                  <Smartphone className="w-5 h-5" />
                </span>
                <h3 className="text-sm font-extrabold text-white">
                  Cara Menginstal Web App Auto Klipper
                </h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-zinc-300">
              {isIos ? (
                <div className="space-y-2 p-3.5 rounded-xl bg-zinc-950 border border-zinc-800">
                  <p className="font-bold text-amber-400 flex items-center space-x-1.5">
                    <Share2 className="w-4 h-4" />
                    <span>Petunjuk untuk iPhone / iPad (Safari):</span>
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-zinc-400">
                    <li>
                      Ketuk tombol <strong className="text-white">Bagikan (Share)</strong> di bagian bawah Safari.
                    </li>
                    <li>
                      Gulir ke bawah dan pilih{' '}
                      <strong className="text-white">"Tambahkan ke Layar Utama" (Add to Home Screen)</strong>.
                    </li>
                    <li>
                      Ketuk <strong className="text-white">Tambah (Add)</strong> di pojok kanan atas.
                    </li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-2 p-3.5 rounded-xl bg-zinc-950 border border-zinc-800">
                  <p className="font-bold text-amber-400 flex items-center space-x-1.5">
                    <Monitor className="w-4 h-4" />
                    <span>Petunjuk untuk Android / Chrome / Edge Desktop:</span>
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-zinc-400">
                    <li>
                      Klik ikon menu titik tiga <strong className="text-white">(⋮)</strong> di pojok kanan atas browser.
                    </li>
                    <li>
                      Pilih <strong className="text-white">"Instal Auto Klipper"</strong> atau{' '}
                      <strong className="text-white">"Tambahkan ke Layar Utama"</strong>.
                    </li>
                    <li>Aplikasi akan langsung muncul di beranda perangkat Anda!</li>
                  </ol>
                </div>
              )}

              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Setelah diinstal, Anda dapat membuka Auto Klipper secara instan tanpa browser bar!</span>
              </div>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black transition-all"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
};
