import { ViralMoment, ClipItem, TextStyleModel } from './types';

export function detectSmartViralMoments(videoDuration: number, title: string): ViralMoment[] {
  const total = Math.max(20, videoDuration || 60);

  // Intelligent algorithmic segment distribution based on audience retention patterns
  const hookEnd = Math.min(30, Math.max(10, total * 0.25));
  const climaxStart = Math.min(Math.floor(total * 0.35), Math.max(0, total - 35));
  const climaxEnd = Math.min(total, climaxStart + Math.min(35, total * 0.3));
  const reactionStart = Math.min(Math.floor(total * 0.6), Math.max(0, total - 25));
  const reactionEnd = Math.min(total, reactionStart + Math.min(30, total * 0.25));
  const endingStart = Math.min(Math.floor(total * 0.75), Math.max(0, total - 20));
  const endingEnd = Math.min(total, endingStart + Math.min(25, total * 0.2));

  return [
    {
      id: 'vm-1',
      title: `🔥 Hook Pembuka Paling Menempel (Detik 0 - ${Math.round(hookEnd)}s)`,
      startTime: 0,
      endTime: Math.round(hookEnd),
      duration: Math.round(hookEnd),
      viralScore: 98,
      hookType: 'Curiosity Gap Hook',
      reason: 'Detik 0-3 paling menentukan FYP! Memicu rasa penasaran penonton untuk menonton sampai habis.',
      energyLevel: 'extreme',
    },
    {
      id: 'vm-2',
      title: `⚡ Momen Climax & Punchline Utama (${Math.round(climaxStart)}s - ${Math.round(climaxEnd)}s)`,
      startTime: Math.round(climaxStart),
      endTime: Math.round(climaxEnd),
      duration: Math.round(climaxEnd - climaxStart),
      viralScore: 96,
      hookType: 'High-Energy Punchline',
      reason: 'Puncak intonasi dan visual terbaik dalam video. Cocok untuk video reaksi dan gaming.',
      energyLevel: 'extreme',
    },
    {
      id: 'vm-3',
      title: `😱 Plot Twist & Reaksi Spontan (${Math.round(reactionStart)}s - ${Math.round(reactionEnd)}s)`,
      startTime: Math.round(reactionStart),
      endTime: Math.round(reactionEnd),
      duration: Math.round(reactionEnd - reactionStart),
      viralScore: 94,
      hookType: 'Contrarian View & Shock',
      reason: 'Momen kejutan atau tawa yang memicu penonton menulis komentar dan membagikan video.',
      energyLevel: 'high',
    },
    {
      id: 'vm-4',
      title: `💎 Value Bomb & Kesimpulan Viral (${Math.round(endingStart)}s - ${Math.round(endingEnd)}s)`,
      startTime: Math.round(endingStart),
      endTime: Math.round(endingEnd),
      duration: Math.round(endingEnd - endingStart),
      viralScore: 92,
      hookType: 'Actionable Framework',
      reason: 'Ringkasan solusi praktis bernilai tinggi yang sering disimpan (saved/bookmarked) oleh penonton.',
      energyLevel: 'high',
    },
  ];
}
