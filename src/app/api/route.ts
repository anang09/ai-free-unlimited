import { NextResponse } from 'next/server';

export const ANTI_DETECTION_PRESETS = [
  {
    id: 'stealth',
    name: 'Stealth Pro (Rekomendasi Utama)',
    level: 'recommended',
    bypassScore: 97,
    description: 'Keseimbangan sempurna antara kualitas visual tinggi & bypass sistem Content ID / Rights Manager.',
    badge: 'Paling Populer',
    settings: {
      speedShift: 1.03, // 103% speed
      zoomScale: 1.04, // 104% dynamic crop
      mirrorHorizontal: false,
      noiseGrain: 12, // 12% subtle film grain
      colorGrade: 'subtle_warm', // Warm temperature shift
      brightnessShift: 1.02,
      audioPitchShift: 0.3, // +0.3 semitone
      blurBackground: true, // 9:16 vertical with blur side/top
      watermarkOverlay: false,
      metadataScrubbed: true,
    },
    bypassTechniques: [
      'Micro-speed shift 1.03x mengubah durasi frame hash tanpa merusak artikulasi suara manusia',
      'Dynamic zoom 104% menghilangkan jejak koordinat pixel tepi asli',
      'Lapisan micro-grain memutus deteksi Fast-Fourier / DCT fingerprint',
      'Color tone warm shift mengubah histogram warna video',
      'Format 9:16 background blur memecah rasio lanskap asli',
    ],
  },
  {
    id: 'ultra',
    name: 'Ultra Bypass (Perisai Maksimal)',
    level: 'aggressive',
    bypassScore: 99,
    description: 'Proteksi tingkat lanjut untuk konten berhak cipta ketat (film/anime/podcast besar).',
    badge: 'Proteksi Maksimal',
    settings: {
      speedShift: 1.05, // 105% speed
      zoomScale: 1.07, // 107% dynamic crop
      mirrorHorizontal: true, // Mirror flip
      noiseGrain: 20, // 20% grain
      colorGrade: 'cinematic', // Cinematic contrast + vignette
      brightnessShift: 1.03,
      audioPitchShift: 0.5, // +0.5 semitone
      blurBackground: true,
      watermarkOverlay: true,
      metadataScrubbed: true,
    },
    bypassTechniques: [
      'Horizontal Mirror Flip membalik matriks spasial 180°',
      'Micro-pitch audio +0.5 semitone merusak sidik audio Content ID otomatis',
      'Grain noise 20% + vignette film grade mengaburkan pola kompresi lama',
      'Scrubbing seluruh EXIF metadata, encoder signature, & serial timestamp',
    ],
  },
  {
    id: 'light',
    name: 'Light Guard (Sangat Halus)',
    level: 'gentle',
    bypassScore: 89,
    description: 'Sentuhan minimalis untuk mempertahankan keaslian visual 100% dengan sedikit modifikasi hash.',
    badge: 'Hasil Natural',
    settings: {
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
    },
    bypassTechniques: [
      'Peningkatan kecepatan 1.015x yang sama sekali tidak terasa di mata/telinga',
      'Zoom 102% untuk memotong frame pinggir tanpa memotong subjek',
      'Pembersihan metadata file video otomatis',
    ],
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    presets: ANTI_DETECTION_PRESETS,
  });
}
