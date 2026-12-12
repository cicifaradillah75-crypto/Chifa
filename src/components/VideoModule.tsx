import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Film,
  Link2,
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  HERO_IMAGE,
  IMG_BERBAGI,
  IMG_GOTONG_ROYONG,
  IMG_MUSYAWARAH,
  IMG_TOLERANSI,
} from '../data/pancasilaData';
import { SilaEmblem } from './PancasilaEmblems';
import { speakIndonesianText, stopIndonesianSpeech } from '../utils/sound';

interface VideoModuleProps {
  videoWatched: boolean;
  onMarkWatched: () => void;
  onBack: () => void;
  onNext: () => void;
}

interface StoryScene {
  id: number;
  silaNumber: number;
  title: string;
  subtitle: string;
  imagePath: string;
  narration: string;
  durationSec: number;
}

const BUILTIN_VIDEO_SCENES: StoryScene[] = [
  {
    id: 1,
    silaNumber: 0,
    title: 'Pembukaan: Garuda Pancasila di Sekolah Kita',
    subtitle: 'Pendidikan Pancasila SD/MI · Pengantar Video',
    imagePath: HERO_IMAGE,
    narration:
      'Halo anak-anak hebat Indonesia! Hari ini kita belajar mengamalkan lima sila Pancasila agar hidup rukun di rumah, di sekolah, dan di masyarakat.',
    durationSec: 6,
  },
  {
    id: 2,
    silaNumber: 1,
    title: 'Adegan 1: Sila Pertama · Ketuhanan Yang Maha Esa',
    subtitle: 'Rajin Berdoa dan Menghormati Ibadah Teman',
    imagePath: IMG_TOLERANSI,
    narration:
      'Kita selalu bersyukur kepada Tuhan dengan rajin berdoa, berkata jujur, dan menghormati teman yang berbeda agama saat mereka beribadah.',
    durationSec: 6,
  },
  {
    id: 3,
    silaNumber: 2,
    title: 'Adegan 2: Sila Kedua · Kemanusiaan yang Adil dan Beradab',
    subtitle: 'Saling Menolong dan Berbagi dengan Tulus',
    imagePath: IMG_BERBAGI,
    narration:
      'Jika ada teman yang bukunya jatuh atau lupa membawa bekal, anak Pancasila sigap menolong dan berbagi dengan sopan santun.',
    durationSec: 6,
  },
  {
    id: 4,
    silaNumber: 3,
    title: 'Adegan 3: Sila Ketiga · Persatuan Indonesia',
    subtitle: 'Gotong Royong Mempererat Persatuan',
    imagePath: IMG_GOTONG_ROYONG,
    narration:
      'Pekerjaan membersihkan taman kelas terasa ringan dan menyenangkan jika kita kerjakan bersama-sama dengan semangat gotong royong.',
    durationSec: 6,
  },
  {
    id: 5,
    silaNumber: 4,
    title: 'Adegan 4: Sila Keempat · Musyawarah untuk Mufakat',
    subtitle: 'Menghargai Pendapat Saat Memilih Ketua Kelas',
    imagePath: IMG_MUSYAWARAH,
    narration:
      'Saat memilih ketua kelas atau tujuan wisata, kita bermusyawarah dengan tertib, mendengarkan usul teman, dan menerima hasil bersama.',
    durationSec: 6,
  },
  {
    id: 6,
    silaNumber: 5,
    title: 'Adegan 5: Sila Kelima · Keadilan Sosial',
    subtitle: 'Adil, Tertib Mengantre, dan Gemar Menabung',
    imagePath: IMG_BERBAGI,
    narration:
      'Anak Indonesia bersikap adil kepada semua teman, tertib mengantre di kantin, dan menyisihkan uang jajan untuk ditabung.',
    durationSec: 6,
  },
];

function extractYouTubeEmbedUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (url.hostname.includes('youtube.com')) {
      if (url.pathname.startsWith('/embed/')) {
        return trimmed;
      }
      if (url.pathname.startsWith('/shorts/')) {
        const id = url.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      const v = url.searchParams.get('v');
      return v ? `https://www.youtube.com/embed/${v}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

export const VideoModule: React.FC<VideoModuleProps> = ({
  videoWatched,
  onMarkWatched,
  onBack,
  onNext,
}) => {
  const [mode, setMode] = useState<'builtin' | 'teacher'>('builtin');
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [narrateVoice, setNarrateVoice] = useState(true);

  // Teacher embed / local video state
  const [youtubeInput, setYoutubeInput] = useState('');
  const [embedUrl, setEmbedUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem('pkn_teacher_youtube_url');
    } catch {
      return null;
    }
  });
  const [embedError, setEmbedError] = useState('');
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localVideoName, setLocalVideoName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeScene = BUILTIN_VIDEO_SCENES[sceneIdx];

  useEffect(() => {
    if (!isPlaying || mode !== 'builtin') return;

    if (narrateVoice) {
      speakIndonesianText(activeScene.narration);
    }

    const timer = window.setTimeout(() => {
      if (sceneIdx < BUILTIN_VIDEO_SCENES.length - 1) {
        setSceneIdx((prev) => prev + 1);
      } else {
        setIsPlaying(false);
        onMarkWatched();
      }
    }, activeScene.durationSec * 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isPlaying, sceneIdx, mode, narrateVoice, activeScene, onMarkWatched]);

  useEffect(() => {
    return () => {
      stopIndonesianSpeech();
    };
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopIndonesianSpeech();
    } else {
      if (sceneIdx === BUILTIN_VIDEO_SCENES.length - 1) {
        setSceneIdx(0);
      }
      setIsPlaying(true);
      onMarkWatched();
    }
  };

  const handleRestartBuiltin = () => {
    stopIndonesianSpeech();
    setSceneIdx(0);
    setIsPlaying(true);
    onMarkWatched();
  };

  const handleApplyYoutube = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = extractYouTubeEmbedUrl(youtubeInput);
    if (!parsed) {
      setEmbedError('Masukkan tautan YouTube yang valid (contoh: https://www.youtube.com/watch?v=...).');
      return;
    }
    setEmbedError('');
    setLocalVideoUrl(null);
    setEmbedUrl(parsed);
    onMarkWatched();
    try {
      localStorage.setItem('pkn_teacher_youtube_url', parsed);
    } catch {
      // ignore storage errors
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setEmbedUrl(null);
    setLocalVideoUrl(objectUrl);
    setLocalVideoName(file.name);
    onMarkWatched();
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-amber-700 mb-1">
              Audio-Visual Pembelajaran · {videoWatched ? 'Sudah Ditonton' : 'Siap Diputar'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Video Pembelajaran Pancasila
            </h1>
          </div>

          {/* Pilihan Mode Pemutar */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 self-start">
            <button
              type="button"
              onClick={() => {
                setMode('builtin');
                setIsPlaying(false);
                stopIndonesianSpeech();
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'builtin'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Video Cerita Bawaan
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('teacher');
                setIsPlaying(false);
                stopIndonesianSpeech();
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'teacher'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sisipkan Video Guru
            </button>
          </div>
        </div>

        {mode === 'builtin' ? (
          <div className="space-y-5">
            {/* Layar Video Cerita Animasi */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 aspect-video max-h-[480px] w-full">
              <img
                src={activeScene.imagePath}
                alt={activeScene.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-1000 ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-slate-950/20" />

              {/* Header di dalam frame video */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-white/50 shadow-sm">
                  <SilaEmblem silaNumber={activeScene.silaNumber} className="w-8 h-8 shrink-0" />
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">{activeScene.title}</p>
                    <p className="text-[11px] text-slate-600">{activeScene.subtitle}</p>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-slate-900/80 text-white text-xs font-bold tabular-nums">
                  Adegan {sceneIdx + 1}/{BUILTIN_VIDEO_SCENES.length}
                </span>
              </div>

              {/* Subtitle Narasi */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-slate-950/85 border border-white/15 rounded-xl p-4 text-white">
                  <p className="text-sm sm:text-base font-medium leading-relaxed text-center">
                    “{activeScene.narration}”
                  </p>
                </div>
              </div>
            </div>

            {/* Kontrol Pemutar Video */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Jeda Video' : 'Putar Video'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestartBuiltin}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ulangi</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !narrateVoice;
                  setNarrateVoice(next);
                  if (!next) stopIndonesianSpeech();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                {narrateVoice ? (
                  <>
                    <Volume2 className="w-4 h-4 text-emerald-700" />
                    <span>Narasi Suara: Aktif</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-slate-500" />
                    <span>Narasi Suara: Mati</span>
                  </>
                )}
              </button>
            </div>

            {/* Pemilih Adegan */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {BUILTIN_VIDEO_SCENES.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    stopIndonesianSpeech();
                    setSceneIdx(idx);
                    onMarkWatched();
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    idx === sceneIdx
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-bold">Adegan {idx + 1}</p>
                  <p className={`text-[11px] truncate ${idx === sceneIdx ? 'text-blue-100' : 'text-slate-500'}`}>
                    {sc.silaNumber === 0 ? 'Pembuka' : `Sila ke-${sc.silaNumber}`}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Slot Tempat Menyisipkan Video Guru */
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Opsi 1: Tautan YouTube */}
              <form
                onSubmit={handleApplyYoutube}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Link2 className="w-4 h-4 text-red-600" />
                  <span>Sisipkan Tautan Video YouTube</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  Tempelkan link video pembelajaran PKN dari YouTube agar tampil langsung di layar kelas.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={youtubeInput}
                    onChange={(e) => setYoutubeInput(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer whitespace-nowrap"
                  >
                    Tampilkan Video
                  </button>
                </div>
                {embedError && <p className="text-xs font-semibold text-red-700">{embedError}</p>}
              </form>

              {/* Opsi 2: Unggah File Video Lokal (MP4/WebM) */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-1.5">
                    <Upload className="w-4 h-4 text-emerald-700" />
                    <span>Pilih Berkas Video dari Laptop/HP (Offline)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Cocok saat mengajar di kelas tanpa koneksi internet. Pilih file MP4 atau WebM dari
                    perangkat Anda.
                  </p>
                </div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl cursor-pointer"
                  >
                    <Film className="w-4 h-4 text-emerald-700" />
                    <span>{localVideoName ? `Ganti Berkas (${localVideoName})` : 'Pilih File Video MP4'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Area Tampil Video Sisipan */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 aspect-video max-h-[480px] w-full flex items-center justify-center">
              {localVideoUrl ? (
                <video
                  src={localVideoUrl}
                  controls
                  className="w-full h-full bg-black"
                  onPlay={onMarkWatched}
                />
              ) : embedUrl ? (
                <iframe
                  src={embedUrl}
                  title="Video Pembelajaran Pendidikan Pancasila"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="text-center p-8 max-w-md text-slate-300 space-y-2">
                  <Film className="w-12 h-12 mx-auto text-amber-400" />
                  <p className="text-base font-bold text-white">
                    Tempat Menyisipkan Video Pembelajaran Guru
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Masukkan tautan YouTube atau pilih file video MP4 dari perangkat di atas untuk
                    memutarnya di sini, atau kembali ke tab Video Cerita Bawaan.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {videoWatched && (
          <div className="mt-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Hebat! Tahap Video Pembelajaran sudah tercatat selesai dalam perkembangan belajarmu.</span>
          </div>
        )}
      </section>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Materi</span>
        </button>
        <button
          type="button"
          onClick={() => {
            onMarkWatched();
            onNext();
          }}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer"
        >
          <span>Lanjut: Permainan Edukatif</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
