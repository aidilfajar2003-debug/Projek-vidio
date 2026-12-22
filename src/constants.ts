export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

// Fallback duration measured from public/Narasi.mp3 via ffprobe
export const FALLBACK_AUDIO_DURATION_SEC = 151.823673;

export const CHAPTER_TIMES = {
  intro: { start: 0, end: 9 },
  chapter1: { start: 9, end: 38 },
  chapter2: { start: 38, end: 88 }, // 00:38 - 01:28
  chapter3: { start: 88, end: 112 }, // 01:28 - 01:52
  outro: { start: 112, end: FALLBACK_AUDIO_DURATION_SEC }, // 01:52 - selesai
} as const;

export const PALETTE = {
  // Intro (warm dark brown)
  introBg: '#241612',
  introGlow: '#4d3221',
  introCream: '#faf3e4',
  introGold: '#f2c75c',

  // Chapter 1 (soft dusty pink)
  ch1Bg: '#c98da7',
  ch1Dark: '#23232e',
  ch1Crimson: '#8c1d30',
  ch1Cream: '#f3ede1',

  // Chapter 2 (deep navy + cream paper table)
  ch2Navy: '#1a2340',
  ch2NavyDark: '#12182d',
  ch2Paper: '#f5eee4',
  ch2Coral: '#e07a94',
  ch2Green: '#267847',
  ch2Red: '#b52831',
  ch2Cyan: '#4cd3c2',

  // Chapter 3 (hazard yellow)
  ch3Yellow: '#f0c81d',
  ch3Ink: '#171513',
  ch3Cream: '#f7f1e3',
  ch3Red: '#c62828',

  // Outro (high-contrast dark editorial notebook)
  outroBg: '#161414',
  outroPaper: '#f6efe4',
  outroGold: '#f2b93b',
  outroAccent: '#d94848',
} as const;

export interface SubtitleCue {
  startSec: number;
  endSec: number;
  words: string[];
  theme?: 'dark' | 'light' | 'yellow';
}

export const SUBTITLE_CUES: SubtitleCue[] = [
  // Intro (00:00 - 00:09)
  {
    startSec: 0.4,
    endSec: 4.5,
    words: ['Bukan', 'sekadar', 'kebiasaan', 'biasa,', 'ini', 'soal', 'kerusakan', 'nyata.'],
    theme: 'dark',
  },
  {
    startSec: 4.6,
    endSec: 8.8,
    words: ['Saat', 'pintu', 'itu', 'terbuka,', 'rumah', 'tangga', 'mulai', 'retak.'],
    theme: 'dark',
  },

  // Babak 1 — Hubungan Intim Rusak (00:09 - 00:38)
  {
    startSec: 9.2,
    endSec: 15.0,
    words: ['Babak', 'pertama:', 'hubungan', 'intim', 'perlahan', 'kehilangan', 'maknanya.'],
    theme: 'light',
  },
  {
    startSec: 15.2,
    endSec: 21.5,
    words: ['Harusnya', 'menjadi', 'ruang', 'aman', 'dan', 'penuh', 'kasih', 'sayang.'],
    theme: 'light',
  },
  {
    startSec: 21.8,
    endSec: 29.0,
    words: ['PADAHAL', 'kecanduan', 'membuat', 'standar', 'kenyataan', 'ikut', 'berubah.'],
    theme: 'light',
  },
  {
    startSec: 29.3,
    endSec: 37.6,
    words: ['Pasangan', 'merasa', 'tidak', 'cukup,', 'dan', 'kedekatan', 'mulai', 'menjauh.'],
    theme: 'light',
  },

  // Babak 2 — Empati Mati & Abusive (00:38 - 01:28)
  {
    startSec: 38.2,
    endSec: 46.0,
    words: ['Di', 'dalam', 'otak,', 'Prefrontal', 'Cortex', 'kehilangan', 'kendali', 'logika.'],
    theme: 'dark',
  },
  {
    startSec: 46.3,
    endSec: 54.0,
    words: ['Otak', 'tengah', 'dibanjiri', 'lonjakan', 'dopamin', 'yang', 'tidak', 'wajar.'],
    theme: 'dark',
  },
  {
    startSec: 54.3,
    endSec: 63.0,
    words: ['Reseptor', 'dopamin', 'menumpul', 'dan', 'terus', 'menuntut', 'dosis', 'lebih.'],
    theme: 'dark',
  },
  {
    startSec: 63.3,
    endSec: 71.0,
    words: ['Bandingkan', 'respons', 'sehat', 'dengan', 'pola', 'yang', 'sudah', 'rusak.'],
    theme: 'light',
  },
  {
    startSec: 71.3,
    endSec: 79.5,
    words: ['Empati', 'ikut', 'mati:', 'perasaan', 'pasangan', 'tidak', 'lagi', 'dianggap.'],
    theme: 'light',
  },
  {
    startSec: 79.8,
    endSec: 87.6,
    words: ['Dari', 'sikap', 'dingin', 'perlahan', 'berubah', 'menjadi', 'perilaku', 'abusive.'],
    theme: 'light',
  },

  // Babak 3 — Sulit Diajak Bicara (01:28 - 01:52)
  {
    startSec: 88.2,
    endSec: 94.0,
    words: ['Tapi', 'hati-hati,', 'dia', 'juga', 'semakin', 'sulit', 'diajak', 'bicara.'],
    theme: 'yellow',
  },
  {
    startSec: 94.3,
    endSec: 100.5,
    words: ['Saat', 'ditegur,', 'yang', 'muncul', 'bukan', 'tenang,', 'melainkan', 'defensif.'],
    theme: 'yellow',
  },
  {
    startSec: 100.8,
    endSec: 106.5,
    words: ['Tubuh', 'dan', 'pikiran', 'memasuki', 'fase', 'gelisah', 'dan', 'sakau.'],
    theme: 'yellow',
  },
  {
    startSec: 106.8,
    endSec: 111.7,
    words: ['Emosi', 'meledak', 'karena', 'otak', 'kehilangan', 'pelarian', 'instannya.'],
    theme: 'yellow',
  },

  // Penutup — Untuk Para Istri (01:52 - selesai)
  {
    startSec: 112.2,
    endSec: 120.5,
    words: ['Untuk', 'para', 'istri,', 'ini', 'bukan', 'karena', 'kamu', 'kurang', 'baik.'],
    theme: 'dark',
  },
  {
    startSec: 120.8,
    endSec: 130.0,
    words: ['Satu', 'manusia', 'tidak', 'bisa', 'melawan', '1000', 'adegan', 'palsu.'],
    theme: 'dark',
  },
  {
    startSec: 130.3,
    endSec: 141.0,
    words: ['Kesembuhan', 'dimulai', 'dari', 'kejujuran,', 'batasan,', 'dan', 'bantuan', 'nyata.'],
    theme: 'dark',
  },
  {
    startSec: 141.3,
    endSec: 151.4,
    words: ['Kamu', 'berhak', 'dicintai', 'dengan', 'utuh,', 'sadar,', 'dan', 'manusiawi.'],
    theme: 'dark',
  },
];
