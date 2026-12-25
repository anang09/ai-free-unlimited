import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auto Klipper - #1 AI Video Clipping Terbaik di Indonesia | VIP Pro Unlocked",
  description:
    "Platform AI nomor 1 di Indonesia untuk memotong video YouTube, Facebook, Instagram, TikTok & upload jadi Shorts/Reels viral otomatis. Fitur Gaming Split Cam, Auto Face Tracking, Subtitle Animasi Karaoke & Perisai Anti-Deteksi Hak Cipta.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Auto Klipper",
  },
  icons: {
    icon: "/icons/icon-192x192.png",
    shortcut: "/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
  // ✅ Google AdSense Verification
  other: {
    "google-adsense-account": "ca-pub-8253993926061966",
  },
};

export const viewport: Viewport = {
  themeColor: "#f59e0b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="dark" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Auto Klipper" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />

        {/* Monetag vignette ad tag */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(s){s.dataset.zone='12517732',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`,
          }}
        />
      </head>

      <body className="bg-zinc-950 text-zinc-100 antialiased min-h-screen selection:bg-amber-500 selection:text-zinc-950">
        {children}

        {/* ✅ Google AdSense Script */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1195464297538058"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {/* Service Worker (tetap dipertahankan) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(
                    function(reg) { console.log('Auto Klipper SW registered: ', reg.scope); },
                    function(err) { console.warn('Auto Klipper SW registration failed: ', err); }
                  );
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
