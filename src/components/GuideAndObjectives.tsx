import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Edit3,
  Gamepad2,
  HelpCircle,
  Award,
  Target,
  Layers,
  Save,
} from 'lucide-react';
import {
  ALUR_TUJUAN_PEMBELAJARAN,
  CAPAIAN_PEMBELAJARAN,
  TUJUAN_PEMBELAJARAN,
} from '../data/pancasilaData';
import { AppView, ClassIdentity } from '../types/learning';
import { SilaEmblem } from './PancasilaEmblems';

interface GuidePageProps {
  onBack: () => void;
  onNext: () => void;
}

export const GuidePage: React.FC<GuidePageProps> = ({ onBack, onNext }) => {
  const steps = [
    {
      icon: <Target className="w-5 h-5 text-red-600" />,
      title: '1. Pahami Tujuan Belajar (CP, ATP, TP)',
      text: 'Baca Capaian Pembelajaran dan Tujuan Pembelajaran agar kamu tahu kemampuan hebat apa yang akan dicapai hari ini.',
    },
    {
      icon: <BookOpen className="w-5 h-5 text-emerald-700" />,
      title: '2. Pelajari Materi Bertahap & Dengarkan Cerita',
      text: 'Ikuti 6 tahap materi mulai dari lambang Garuda hingga Sila ke-5. Klik tombol suara untuk mendengarkan cerita pendek dan jawab aktivitas ringannya.',
    },
    {
      icon: <Gamepad2 className="w-5 h-5 text-blue-700" />,
      title: '3. Asah Kemampuan Lewat 5 Permainan Edukatif',
      text: 'Mainkan Cocokkan Gambar, Tebak Gambar, Benar/Salah, Susun Kata, dan Seret-Lepas untuk melatih ingatanmu sambil bersenang-senang.',
    },
    {
      icon: <HelpCircle className="w-5 h-5 text-amber-700" />,
      title: '4. Kerjakan Kuis Interaktif & Cetak Sertifikat',
      text: 'Jawab 12 soal kuis (satu soal setiap halaman), isi refleksi sikap harian di menu Evaluasi, lalu simpan Sertifikat Penghargaanmu!',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-blue-700">Panduan Media Pembelajaran</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Petunjuk Penggunaan
            </h1>
          </div>
        </div>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed mb-6">
          Ikuti langkah-langkah berikut agar kegiatan belajar Pendidikan Pancasila di kelas maupun di
          rumah berjalan lancar dan menyenangkan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {steps.map((step) => (
            <div
              key={step.title}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex gap-4 items-start"
            >
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                {step.icon}
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 mb-1">{step.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200">
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-800 leading-relaxed">
              <p className="font-bold text-slate-900 mb-1">Tips untuk Bapak/Ibu Guru di Kelas:</p>
              <p>
                Media ini dirancang responsif untuk proyektor kelas, laptop, tablet, maupun HP.
                Gunakan tombol suara di pojok kanan atas untuk mengaktifkan atau mematikan efek suara
                saat diskusi kelas berlangsung.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer"
        >
          <span>Lanjut: Tujuan Pembelajaran (CP, ATP, TP)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

interface ObjectivesPageProps {
  identity: ClassIdentity;
  onUpdateIdentity: (next: ClassIdentity) => void;
  onBack: () => void;
  onNext: () => void;
  onNavigate: (view: AppView) => void;
}

export const ObjectivesPage: React.FC<ObjectivesPageProps> = ({
  identity,
  onUpdateIdentity,
  onBack,
  onNext,
  onNavigate,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ClassIdentity>(identity);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveIdentity = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateIdentity(draft);
    setEditing(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Identitas Mata Pelajaran & Panel Penyesuaian Guru */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-red-700 mb-1">
              Kurikulum Merdeka · {identity.level}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Tujuan Pembelajaran (CP, ATP, & TP)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              {identity.subject} · {identity.grade} · {identity.semester} · Topik: {identity.topic}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraft(identity);
              setEditing(!editing);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors shrink-0 cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>{editing ? 'Tutup Pengaturan Guru' : 'Sesuaikan Kelas & Topik'}</span>
          </button>
        </div>

        {savedNotice && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Identitas kelas dan topik berhasil diperbarui untuk tampilan kelas & sertifikat.</span>
          </div>
        )}

        {editing && (
          <form
            onSubmit={handleSaveIdentity}
            className="mb-6 p-5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Topik Materi</label>
              <input
                type="text"
                value={draft.topic}
                onChange={(e) => setDraft({ ...draft, topic: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kelas</label>
              <input
                type="text"
                value={draft.grade}
                onChange={(e) => setDraft({ ...draft, grade: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Semester</label>
              <input
                type="text"
                value={draft.semester}
                onChange={(e) => setDraft({ ...draft, semester: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Sekolah / MI</label>
              <input
                type="text"
                value={draft.schoolName}
                onChange={(e) => setDraft({ ...draft, schoolName: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div className="sm:col-span-2 flex items-end justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Identitas</span>
              </button>
            </div>
          </form>
        )}

        {/* 1. Capaian Pembelajaran (CP) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-red-50/70 border border-red-200 mb-6">
          <div className="flex items-center gap-2.5 text-sm font-bold text-red-800 mb-2">
            <Layers className="w-4 h-4" />
            <span>Capaian Pembelajaran (CP) · {CAPAIAN_PEMBELAJARAN.fase} · Elemen {CAPAIAN_PEMBELAJARAN.elemen}</span>
          </div>
          <p className="text-base text-slate-800 leading-relaxed font-medium">
            {CAPAIAN_PEMBELAJARAN.text}
          </p>
        </div>

        {/* 2. Alur Tujuan Pembelajaran (ATP) */}
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
            Alur Tujuan Pembelajaran (ATP)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {ALUR_TUJUAN_PEMBELAJARAN.map((item) => (
              <div
                key={item.code}
                className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-extrabold text-blue-700">{item.code}</span>
                  <span className="text-xs text-slate-500">{item.stage}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Tujuan Pembelajaran (TP) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Tujuan Pembelajaran (TP)
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="text-sm font-semibold text-blue-700 hover:underline text-left cursor-pointer"
            >
              Lihat penerapan CP, ATP, TP di Permainan Edukatif →
            </button>
          </div>
          <div className="space-y-3">
            {TUJUAN_PEMBELAJARAN.map((tp) => (
              <div
                key={tp.id}
                className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <SilaEmblem silaNumber={tp.silaNumber ?? 0} className="w-12 h-12 shrink-0" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
                    <span className="text-emerald-700">{tp.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tp.atpRef}</span>
                    <span aria-hidden="true">·</span>
                    <span>Terhubung ke: {tp.linkedModule}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{tp.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Petunjuk</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors cursor-pointer"
        >
          <span>Lanjut: Materi Pembelajaran</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
