import React, { useState } from 'react';
import { ArrowRight, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/pancasilaData';
import { ClassIdentity } from '../types/learning';
import { SilaEmblem } from './PancasilaEmblems';

interface OpeningPageProps {
  identity: ClassIdentity;
  initialName: string;
  initialClass: string;
  onStart: (studentName: string, studentClass: string) => void;
}

export const OpeningPage: React.FC<OpeningPageProps> = ({
  identity,
  initialName,
  initialClass,
  onStart,
}) => {
  const [name, setName] = useState(initialName);
  const [studentClass, setStudentClass] = useState(initialClass || identity.grade);
  const [errorMsg, setErrorMsg] = useState('');
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setErrorMsg('Tuliskan nama panggilan atau nama lengkapmu dulu, ya.');
      return;
    }
    setErrorMsg('');
    onStart(trimmed, studentClass.trim() || identity.grade);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between">
      {/* Accent Stripe Merah Putih Biru Kuning Hijau */}
      <div className="grid grid-cols-5 h-1.5 w-full" aria-hidden="true">
        <div className="bg-red-600" />
        <div className="bg-white" />
        <div className="bg-blue-700" />
        <div className="bg-amber-400" />
        <div className="bg-emerald-600" />
      </div>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
        <div className="w-full max-w-6xl bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Kolom Kiri: Identitas, Judul & Formulir Nama Siswa */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 mb-5">
                  <span className="text-red-700 font-semibold">{identity.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span>{identity.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{identity.grade}</span>
                  <span aria-hidden="true">·</span>
                  <span>{identity.semester}</span>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <SilaEmblem silaNumber={0} className="w-12 h-12 shrink-0 animate-float-slow" />
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                    Petualangan Nilai-Nilai Pancasila
                  </h1>
                </div>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
                  Media pembelajaran interaktif untuk mengenal lambang Garuda Pancasila, cerita
                  teladan sehari-hari, permainan edukatif, dan kuis seru bagi siswa SD/MI.
                </p>

                {/* Ringkasan Modul Ringkas dengan Ikon Berwarna */}
                <div className="grid grid-cols-2 gap-3 mb-7 text-sm">
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-red-50/70 border border-red-100 text-slate-800">
                    <BookOpen className="w-4 h-4 text-red-600 shrink-0" />
                    <span className="font-medium">6 Tahap Materi & Cerita</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-slate-800">
                    <Sparkles className="w-4 h-4 text-blue-700 shrink-0" />
                    <span className="font-medium">5 Permainan Edukatif</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50/70 border border-amber-100 text-slate-800">
                    <GraduationCap className="w-4 h-4 text-amber-700 shrink-0" />
                    <span className="font-medium">CP, ATP, TP & Kuis</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-slate-800">
                    <ArrowRight className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="font-medium">Sertifikat Penghargaan</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="student-name"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Nama Lengkap Siswa
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Contoh: Siti Aisyah / Raka Pratama"
                      className="w-full px-4 py-3 text-base rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="student-class"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Kelas
                    </label>
                    <input
                      id="student-class"
                      type="text"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      placeholder="Kelas IV"
                      className="w-full px-4 py-3 text-base rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-sm font-medium text-red-700" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-base sm:text-lg font-bold text-white bg-red-600 hover:bg-red-700 active:scale-[0.99] rounded-xl transition-all shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  <span>MULAI BELAJAR</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </motion.div>

            {/* Kolom Kanan: Ilustrasi Anak-Anak Indonesia */}
            <div className="lg:col-span-6 relative bg-slate-100 min-h-[280px] lg:min-h-full flex flex-col">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Ilustrasi ceria anak-anak SD Indonesia berseragam merah putih di halaman sekolah"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-red-50 via-amber-50 to-blue-50 text-center">
                  <SilaEmblem silaNumber={0} className="w-24 h-24 mb-4" />
                  <p className="font-display font-bold text-xl text-slate-800">
                    Anak Indonesia Bangga Berpancasila
                  </p>
                </div>
              )}

              {/* Caption ringan di bawah gambar */}
              <div className="bg-gradient-to-t from-slate-950/85 via-slate-900/50 to-transparent p-5 sm:p-6 text-white absolute inset-x-0 bottom-0">
                <p className="text-xs sm:text-sm font-medium text-amber-200 mb-1">
                  Topik Utama · {identity.topic}
                </p>
                <p className="text-sm sm:text-base font-semibold leading-snug">
                  Dikembangkan oleh {identity.developerName} untuk pembelajaran SD/MI yang aktif,
                  hangat, dan menyenangkan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-4 px-6 text-center text-xs sm:text-sm text-slate-500">
        Media Pembelajaran Interaktif Pendidikan Pancasila SD/MI · Pengembang: {identity.developerName}
      </footer>
    </div>
  );
};
