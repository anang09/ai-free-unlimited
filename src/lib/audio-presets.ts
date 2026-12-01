export interface PresetAudioTrack {
  id: string;
  name: string;
  category: 'viral' | 'suspense' | 'lofi' | 'cinematic';
  url: string;
  duration: string;
  bpm: number;
}

export const SAMPLE_AUDIO_TRACKS: PresetAudioTrack[] = [
  {
    id: 'viral-beat',
    name: '🔥 TikTok Trending Beat (Deep Bass)',
    category: 'viral',
    url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=trap-future-bass-112217.mp3',
    duration: '2:15',
    bpm: 128,
  },
  {
    id: 'suspense-hook',
    name: '😱 Dark Suspense Mystery (Tension Build)',
    category: 'suspense',
    url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=cinematic-time-lapse-115672.mp3',
    duration: '1:45',
    bpm: 95,
  },
  {
    id: 'lofi-relax',
    name: '☕ Lo-Fi Chill Storytelling (Focus Vibe)',
    category: 'lofi',
    url: 'https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f772dd.mp3?filename=lofi-study-112191.mp3',
    duration: '2:30',
    bpm: 85,
  },
  {
    id: 'cinematic-hype',
    name: '🚀 Cinematic Inspiration (Podcast Winner)',
    category: 'cinematic',
    url: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_12b0c7443c.mp3?filename=epic-cinematic-trailer-111082.mp3',
    duration: '1:58',
    bpm: 120,
  },
];
