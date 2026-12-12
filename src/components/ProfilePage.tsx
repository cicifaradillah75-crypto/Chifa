import React from 'react';
import { ArrowLeft, BookOpen, GraduationCap, HeartHandshake, Layers, UserCheck } from 'lucide-react';
import { ClassIdentity } from '../types/learning';
import { SilaEmblem } from './PancasilaEmblems';

interface ProfilePageProps {
  identity: ClassIdentity;
  onBackToMenu: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ identity, onBackToMenu }) => {
  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kartu Identitas Pengembang */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center space-y-4">
            <div className="w-24 h-24 rounded-2xl bg-red-600 text-white flex items-center justify-center mx-auto shadow-sm">
              <UserCheck className="w-12 h-12" />
            </div>
            <div>
              <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1">
                Pengembang Media Pembelajaran
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {identity.developerName}
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Pendidik & Pengembang Media Interaktif SD/MI
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 text-left space-y-2.5 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Mata Pelajaran</span>
                <span className="font-semibold text-slate-900 text-right">{identity.subject}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Jenjang / Fase</span>
                <span className="font-semibold text-slate-900 text-right">{identity.level}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Kelas & Semester</span>
                <span className="font-semibold text-slate-900 text-right">
                  {identity.grade} · {identity.semester}
                </span>
              </div>
            </div>
          </div>

          {/* Visi & Keunggulan Pedagogis Media */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <SilaEmblem silaNumber={0} className="w-11 h-11 shrink-0" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Tentang Media Pembelajaran Ini
              </h2>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">
              Media pembelajaran interaktif <strong>Petualangan Pancasila</strong> dikembangkan oleh{' '}
              <strong>{identity.developerName}</strong> untuk membantu guru dan siswa SD/MI
              mempelajari Pendidikan Pancasila secara aktif, visual, dan menggembirakan.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-red-700">
                  <Layers className="w-4 h-4" />
                  <span>Berbasis CP, ATP, & TP</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Seluruh materi, permainan edukatif, dan soal kuis diselaraskan langsung dengan
                  Capaian Pembelajaran dan Alur Tujuan Pembelajaran Kurikulum Merdeka.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-blue-700">
                  <BookOpen className="w-4 h-4" />
                  <span>Pendekatan Cerita & Visual</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Dilengkapi ilustrasi anak Indonesia, cerita pendek mendidik dengan fitur baca
                  suara, dan contoh nyata di rumah, sekolah, serta masyarakat.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <GraduationCap className="w-4 h-4" />
                  <span>Siap Dipakai di Kelas & Rumah</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Tampilan responsif untuk proyektor papan tulis, laptop, tablet, maupun HP, lengkap
                  dengan slot penyisipan video guru.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-700">
                  <HeartHandshake className="w-4 h-4" />
                  <span>Menanamkan Karakter Pancasila</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Mendorong siswa merefleksikan perilaku baik sehari-hari dan memperoleh sertifikat
                  penghargaan atas usahanya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-start">
        <button
          type="button"
          onClick={onBackToMenu}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu Utama</span>
        </button>
      </div>
    </div>
  );
};
