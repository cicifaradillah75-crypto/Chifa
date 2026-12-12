import {
  ClassIdentity,
  GameCurriculumMeta,
  LearningObjective,
  MaterialStage,
  QuizQuestion,
} from '../types/learning';

export const DEFAULT_IDENTITY: ClassIdentity = {
  subject: 'Pendidikan Pancasila (PKN)',
  level: 'SD / MI (Fase B)',
  grade: 'Kelas IV',
  semester: 'Semester 1 (Ganjil)',
  topic: 'Nilai-Nilai Pancasila dalam Kehidupan Sehari-hari',
  schoolName: 'SD/MI Nusantara',
  developerName: 'Cici Faradillah',
};

export const HERO_IMAGE = '/src/assets/images/hero_anak_indonesia_1797061149067.jpg';
export const IMG_GOTONG_ROYONG = '/src/assets/images/ilustrasi_gotong_royong_1797061149440.jpg';
export const IMG_MUSYAWARAH = '/src/assets/images/ilustrasi_musyawarah_1797061148943.jpg';
export const IMG_TOLERANSI = '/src/assets/images/ilustrasi_toleransi_ibadah_1797061148602.jpg';
export const IMG_BERBAGI = '/src/assets/images/ilustrasi_berbagi_adil_1797061150878.jpg';

export const CAPAIAN_PEMBELAJARAN = {
  fase: 'Fase B (Kelas III & IV SD/MI)',
  elemen: 'Pancasila',
  text: 'Peserta didik menunjukkan makna sila-sila Pancasila, dan penerapannya dalam kehidupan sehari-hari; mengenal karakter para perumus Pancasila; menunjukkan sikap bangga menjadi anak Indonesia yang memiliki bahasa Indonesia sebagai bahasa persatuan di lingkungan keluarga, sekolah, dan masyarakat.',
};

export const ALUR_TUJUAN_PEMBELAJARAN = [
  {
    code: 'ATP 1',
    title: 'Mengenal Lambang & Makna Sila Pancasila',
    description:
      'Siswa mengidentifikasi lima simbol pada perisai Garuda Pancasila serta memahami arti dasar setiap sila dengan bahasa sederhana.',
    stage: 'Tahap Pengenalan & Materi 1–2',
  },
  {
    code: 'ATP 2',
    title: 'Menerapkan Nilai Ketuhanan, Kemanusiaan, & Persatuan',
    description:
      'Siswa mencontohkan perilaku beribadah, toleransi, saling menolong, dan hidup rukun di rumah maupun sekolah.',
    stage: 'Materi 3–4 & Game Cocokkan/Tebak Gambar',
  },
  {
    code: 'ATP 3',
    title: 'Membiasakan Musyawarah & Keadilan Sosial',
    description:
      'Siswa mempraktikkan cara berdiskusi menghargai pendapat teman dan bersikap adil serta gemar berbagi.',
    stage: 'Materi 5–6 & Game Susun Kata / Seret-Lepas',
  },
  {
    code: 'ATP 4',
    title: 'Mengevaluasi Sikap Sesuai Nilai Pancasila',
    description:
      'Siswa membedakan perilaku terpuji dan perilaku yang perlu diperbaiki melalui studi kasus, permainan benar-salah, dan kuis interaktif.',
    stage: 'Game Benar-Salah, Kuis & Evaluasi Diri',
  },
];

export const TUJUAN_PEMBELAJARAN: LearningObjective[] = [
  {
    id: 'tp1',
    code: 'TP 1',
    silaNumber: 1,
    title: 'Meneladani Sikap Beriman & Toleransi (Sila 1)',
    description:
      'Melalui cerita dan permainan, siswa dapat menunjukkan contoh berdoa sebelum belajar serta menghormati teman yang berbeda agama.',
    atpRef: 'ATP 1 · ATP 2',
    linkedModule: 'Materi Sila 1 & Tebak Gambar',
  },
  {
    id: 'tp2',
    code: 'TP 2',
    silaNumber: 2,
    title: 'Menumbuhkan Empati & Sopan Santun (Sila 2)',
    description:
      'Siswa dapat mempraktikkan sikap peduli, membantu teman yang kesusahan, dan bersikap sopan kepada guru serta orang tua.',
    atpRef: 'ATP 2',
    linkedModule: 'Materi Sila 2 & Benar-Salah',
  },
  {
    id: 'tp3',
    code: 'TP 3',
    silaNumber: 3,
    title: 'Menjaga Kerukunan & Gotong Royong (Sila 3)',
    description:
      'Siswa mampu bekerja sama dalam kerja bakti kelas dan bangga menjaga persatuan meski berbeda suku dan budaya.',
    atpRef: 'ATP 2',
    linkedModule: 'Materi Sila 3 & Susun Kata',
  },
  {
    id: 'tp4',
    code: 'TP 4',
    silaNumber: 4,
    title: 'Mengutamakan Musyawarah Mufakat (Sila 4)',
    description:
      'Siswa dapat memilih ketua kelas atau menyelesaikan masalah bersama lewat diskusi tanpa memaksakan kehendak.',
    atpRef: 'ATP 3',
    linkedModule: 'Materi Sila 4 & Seret-Lepas',
  },
  {
    id: 'tp5',
    code: 'TP 5',
    silaNumber: 5,
    title: 'Bersikap Adil & Suka Berbagi (Sila 5)',
    description:
      'Siswa dapat membagikan hak secara adil, hemat, dan tidak membeda-bedakan teman saat bermain atau bekerja kelompok.',
    atpRef: 'ATP 3 · ATP 4',
    linkedModule: 'Materi Sila 5 & Kuis Interaktif',
  },
];

export const MATERIAL_STAGES: MaterialStage[] = [
  {
    id: 'intro',
    stepNumber: 1,
    silaNumber: 0,
    title: 'Mengenal Pancasila & Garuda Pancasila',
    subtitle: 'Dasar Negara Kebanggaan Bangsa Indonesia',
    silaText: 'Pancasila adalah Lima Prinsip Dasar Negara Indonesia',
    symbolName: 'Perisai Garuda Pancasila',
    accentColor: 'red',
    imagePath: HERO_IMAGE,
    imageAlt: 'Anak-anak SD Indonesia tersenyum di halaman sekolah dengan bendera Merah Putih',
    explanation:
      'Pancasila berasal dari bahasa Sanskerta: "Panca" berarti lima dan "Sila" berarti prinsip atau asas. Pada dada burung Garuda Pancasila terdapat perisai yang memuat lima gambar lambang sila Pancasila.',
    meaningOfSymbol:
      'Garuda Pancasila melambangkan kekuatan dan keagungan bangsa Indonesia, dengan semboyan "Bhinneka Tunggal Ika" yang artinya berbeda-beda tetapi tetap satu jua.',
    dailyExamples: [
      {
        environment: 'Di Rumah',
        example: 'Menghormati orang tua dan hidup rukun bersama kakak atau adik.',
      },
      {
        environment: 'Di Sekolah',
        example: 'Mengikuti upacara bendera dengan tertib dan menjaga nama baik sekolah.',
      },
      {
        environment: 'Di Masyarakat',
        example: 'Menjaga kerukunan dengan tetangga dari berbagai daerah dan budaya.',
      },
    ],
    story: {
      title: 'Upacara Senin Pagi di SD Harapan',
      paragraphs: [
        'Pagi itu langit cerah. Raka, Siti, Yohanes, dan Made berbaris rapi di lapangan sekolah. Saat pembina upacara membacakan teks Pancasila, semua siswa mengikutinya dengan lantang dan penuh semangat.',
        'Setelah upacara, Raka bertanya kepada Ibu Guru mengapa ada lima gambar berbeda di dada Burung Garuda. Ibu Guru tersenyum dan menjelaskan bahwa kelima gambar itu adalah pedoman agar anak Indonesia selalu rukun, adil, dan saling menyayangi.',
      ],
      moral: 'Mengenal Pancasila membuat kita bangga menjadi anak Indonesia yang berakhlak mulia.',
    },
    miniActivity: {
      question: 'Apa arti dari kata "Panca" dalam Pancasila?',
      options: ['Tiga', 'Lima', 'Tujuh'],
      correctIndex: 1,
      feedback: 'Benar sekali! Panca berarti lima, dan Sila berarti prinsip atau dasar.',
    },
  },
  {
    id: 'sila-1',
    stepNumber: 2,
    silaNumber: 1,
    title: 'Sila Pertama: Ketuhanan Yang Maha Esa',
    subtitle: 'Beriman, Bersyukur, dan Saling Menghormati Ibadah',
    silaText: 'Ketuhanan Yang Maha Esa',
    symbolName: 'Bintang Emas',
    accentColor: 'amber',
    imagePath: IMG_TOLERANSI,
    imageAlt: 'Anak-anak Indonesia berbeda keyakinan berjalan rukun dan saling menghargai',
    explanation:
      'Sila pertama mengajarkan bahwa bangsa Indonesia percaya kepada Tuhan Yang Maha Esa. Setiap anak diajak untuk rajin beribadah, selalu bersyukur, berkata jujur, dan menghormati teman yang berbeda agama.',
    meaningOfSymbol:
      'Bintang Emas bersudut lima di atas perisai hitam melambangkan cahaya rohani dari Tuhan Yang Maha Esa yang menerangi kehidupan manusia.',
    dailyExamples: [
      {
        environment: 'Di Rumah',
        example: 'Berdoa sebelum makan, sebelum tidur, dan saat akan berangkat sekolah.',
      },
      {
        environment: 'Di Sekolah',
        example: 'Tidak mengganggu teman yang sedang beribadah dan berteman tanpa memandang agama.',
      },
      {
        environment: 'Di Masyarakat',
        example: 'Menjaga ketenangan lingkungan saat tetangga merayakan hari besar keagamaan.',
      },
    ],
    story: {
      title: 'Bekal Doa dan Toleransi Sahabat',
      paragraphs: [
        'Jam istirahat berbunyi. Siti dan Maria duduk di bangku taman sekolah untuk makan siang bersama. Sebelum membuka kotak makannya, Siti menadahkan tangan dan berdoa, sementara Maria menutup mata berdoa menurut keyakinannya.',
        'Siti menunggu Maria selesai berdoa dengan tenang, lalu mereka makan bersama dengan gembira. Persahabatan mereka tetap hangat karena saling menghargai.',
      ],
      moral: 'Menghormati cara berdoa teman adalah wujud nyata pengamalan Sila Pertama.',
    },
    miniActivity: {
      question: 'Manakah sikap yang paling sesuai dengan Sila Pertama di kelas?',
      options: [
        'Berdoa dengan tertib sebelum mulai belajar',
        'Berbicara keras saat teman sedang berdoa',
        'Hanya mau berteman dengan yang seagama saja',
      ],
      correctIndex: 0,
      feedback: 'Hebat! Berdoa dengan tertib menunjukkan rasa syukur dan ketaatan kepada Tuhan.',
    },
  },
  {
    id: 'sila-2',
    stepNumber: 3,
    silaNumber: 2,
    title: 'Sila Kedua: Kemanusiaan yang Adil dan Beradab',
    subtitle: 'Saling Menyayangi, Sopan Santun, dan Gemar Menolong',
    silaText: 'Kemanusiaan yang Adil dan Beradab',
    symbolName: 'Rantai Emas',
    accentColor: 'red',
    imagePath: IMG_BERBAGI,
    imageAlt: 'Siswa membantu temannya mengambil buku yang terjatuh dan berbagi bekal',
    explanation:
      'Sila kedua mengingatkan kita bahwa semua manusia memiliki derajat yang sama. Kita harus memperlakukan orang lain dengan penuh kasih sayang, sopan santun, tidak mengejek teman, dan siap membantu yang kesusahan.',
    meaningOfSymbol:
      'Rantai Emas terdiri dari mata rantai berbentuk kotak (laki-laki) dan lingkaran (perempuan) yang saling terkait kuat, melambangkan persaudaraan manusia yang saling membantu.',
    dailyExamples: [
      {
        environment: 'Di Rumah',
        example: 'Berbicara lembut kepada ayah, ibu, dan membantu pekerjaan rumah sesuai kemampuan.',
      },
      {
        environment: 'Di Sekolah',
        example: 'Menolong teman yang terjatuh atau menjenguk teman sekelas yang sedang sakit.',
      },
      {
        environment: 'Di Masyarakat',
        example: 'Mengucapkan salam saat bertemu tetangga dan menyumbang untuk korban bencana.',
      },
    ],
    story: {
      title: 'Buku Budi yang Terjatuh',
      paragraphs: [
        'Saat berjalan menuju perpustakaan, kaki Budi tersandung batu hingga buku-bukunya berserakan di lantai koridor. Beberapa anak hanya lewat begitu saja, tetapi Lani dan Edo segera berlari menghampiri.',
        'Mereka membantu merapikan buku Budi dan memastikan lutut Budi tidak terluka. Budi mengucapkan terima kasih dengan wajah lega.',
      ],
      moral: 'Sikap cepat menolong tanpa memilih-milih teman mencerminkan rantai kemanusiaan yang kuat.',
    },
    miniActivity: {
      question: 'Jika ada teman yang lupa membawa pensil saat ulangan, apa yang sebaiknya kamu lakukan?',
      options: [
        'Menertawakannya agar dia malu',
        'Meminjamkan pensil cadangan dengan ikhlas',
        'Membiarkannya saja',
      ],
      correctIndex: 1,
      feedback: 'Tepat sekali! Meminjamkan alat tulis dengan ikhlas adalah contoh nyata Sila Kedua.',
    },
  },
  {
    id: 'sila-3',
    stepNumber: 4,
    silaNumber: 3,
    title: 'Sila Ketiga: Persatuan Indonesia',
    subtitle: 'Bersatu dalam Keberagaman dan Cinta Tanah Air',
    silaText: 'Persatuan Indonesia',
    symbolName: 'Pohon Beringin',
    accentColor: 'emerald',
    imagePath: IMG_GOTONG_ROYONG,
    imageAlt: 'Anak-anak SD bergotong royong membersihkan taman sekolah bersama-sama',
    explanation:
      'Indonesia memiliki ratusan suku, bahasa daerah, dan budaya. Sila ketiga mengajarkan kita untuk mengutamakan persatuan, rukun dalam bermain, gemar bergotong royong, serta bangga menggunakan produk dan bahasa Indonesia.',
    meaningOfSymbol:
      'Pohon Beringin memiliki daun rindang yang meneduhkan dan akar gantung yang kokoh, melambangkan Indonesia sebagai tempat berteduh yang mempersatukan seluruh rakyat yang beragam.',
    dailyExamples: [
      {
        environment: 'Di Rumah',
        example: 'Membersihkan halaman rumah bersama seluruh anggota keluarga pada hari Minggu.',
      },
      {
        environment: 'Di Sekolah',
        example: 'Melaksanakan piket kelas bersama regu piket dan tidak bertengkar saat bermain.',
      },
      {
        environment: 'Di Masyarakat',
        example: 'Mengikuti kerja bakti membersihkan selokan dan menanam pohon di lingkungan RT.',
      },
    ],
    story: {
      title: 'Taman Sekolah Menjadi Indah',
      paragraphs: [
        'Pada hari Jumat bersih, siswa kelas IV bekerja sama merapikan taman sekolah. Made menyiram bunga, Siti menyapu daun kering, dan Yohanes menanam bibit tanaman baru.',
        'Karena dikerjakan bersama-sama dengan gembira, taman sekolah yang tadinya kotor berubah menjadi sangat bersih dan asri hanya dalam waktu setengah jam!',
      ],
      moral: 'Pekerjaan berat menjadi ringan dan cepat selesai jika dilakukan dengan semangat gotong royong.',
    },
    miniActivity: {
      question: 'Apa manfaat utama dari kegiatan gotong royong di sekolah?',
      options: [
        'Membuat pekerjaan terasa lebih lama',
        'Pekerjaan cepat selesai dan mempererat persatuan',
        'Membuat teman saling bermusuhan',
      ],
      correctIndex: 1,
      feedback: 'Benar! Gotong royong membuat pekerjaan ringan dan menumbuhkan rasa persatuan.',
    },
  },
  {
    id: 'sila-4',
    stepNumber: 5,
    silaNumber: 4,
    title: 'Sila Keempat: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',
    subtitle: 'Menghargai Pendapat dan Bermusyawarah untuk Mufakat',
    silaText:
      'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',
    symbolName: 'Kepala Banteng',
    accentColor: 'red',
    imagePath: IMG_MUSYAWARAH,
    imageAlt: 'Siswa kelas SD bermusyawarah memilih ketua kelas bersama guru',
    explanation:
      'Sila keempat mengajarkan bahwa keputusan bersama sebaiknya diambil melalui musyawarah untuk mencapai mufakat. Saat berdiskusi, kita harus berani menyampaikan pendapat dengan sopan, mendengarkan orang lain, dan menerima hasil keputusan bersama.',
    meaningOfSymbol:
      'Banteng adalah hewan sosial yang suka berkumpul dan kuat ketika bersama kawanannya, melambangkan rakyat Indonesia yang suka berkumpul untuk bermusyawarah.',
    dailyExamples: [
      {
        environment: 'Di Rumah',
        example: 'Berdiskusi bersama keluarga untuk menentukan tujuan liburan akhir pekan.',
      },
      {
        environment: 'Di Sekolah',
        example: 'Memilih ketua kelas lewat musyawarah atau pemungutan suara yang jujur.',
      },
      {
        environment: 'Di Masyarakat',
        example: 'Warga berkumpul di balai desa untuk merencanakan lomba 17 Agustus.',
      },
    ],
    story: {
      title: 'Memilih Ketua Kelas IV dengan Damai',
      paragraphs: [
        'Kelas IV akan memilih ketua kelas baru. Ada dua calon, yaitu Raka dan Nisa. Ibu Guru mengajak seluruh siswa bermusyawarah dan memberikan suara dengan tertib.',
        'Saat penghitungan suara selesai, Nisa mendapat suara terbanyak. Raka langsung menjabat tangan Nisa dan mengucapkan selamat. Semua siswa senang karena pemilihan berjalan adil dan rukun.',
      ],
      moral: 'Dalam musyawarah, kita menghormati setiap suara dan menerima hasil keputusan dengan lapang dada.',
    },
    miniActivity: {
      question: 'Apa yang harus kita lakukan jika usulan kita tidak terpilih dalam musyawarah kelas?',
      options: [
        'Marah dan keluar dari kelas',
        'Menerima hasil keputusan bersama dengan lapang dada',
        'Memaksa teman mengikuti usulan kita',
      ],
      correctIndex: 1,
      feedback: 'Pintar! Menerima keputusan bersama adalah kunci keberhasilan musyawarah.',
    },
  },
  {
    id: 'sila-5',
    stepNumber: 6,
    silaNumber: 5,
    title: 'Sila Kelima: Keadilan Sosial bagi Seluruh Rakyat Indonesia',
    subtitle: 'Bersikap Adil, Hemat, dan Menghargai Hak Orang Lain',
    silaText: 'Keadilan Sosial bagi Seluruh Rakyat Indonesia',
    symbolName: 'Padi dan Kapas',
    accentColor: 'blue',
    imagePath: IMG_BERBAGI,
    imageAlt: 'Anak-anak sekolah dasar berbagi makanan dengan adil dan ceria',
    explanation:
      'Sila kelima mengajak kita untuk selalu bersikap adil kepada siapa saja, menjaga keseimbangan antara hak dan kewajiban, rajin menabung, tidak boros, serta menghargai hasil karya teman.',
    meaningOfSymbol:
      'Padi melambangkan pangan (kebutuhan makan) dan Kapas melambangkan sandang (kebutuhan pakaian), yang menjadi syarat kesejahteraan dan keadilan bagi seluruh rakyat Indonesia.',
    dailyExamples: [
      {
        environment: 'Di Rumah',
        example: 'Membagi tugas rumah secara adil dan menabung sebagian uang saku.',
      },
      {
        environment: 'Di Sekolah',
        example: 'Memuji gambar atau karya teman dan tidak membeda-bedakan teman saat bermain.',
      },
      {
        environment: 'Di Masyarakat',
        example: 'Mengantre dengan tertib di tempat umum dan menjaga fasilitas taman bersama.',
      },
    ],
    story: {
      title: 'Kue Lapis untuk Kelompok Belajar',
      paragraphs: [
        'Setelah selesai mengerjakan tugas kelompok, ibu Dayu membawakan sepiring kue lapis. Dayu menghitung jumlah temannya ada lima orang, lalu memotong kue menjadi lima bagian sama besar.',
        'Tidak ada yang mendapat bagian lebih kecil atau lebih besar. Semuanya tersenyum menikmati kue sambil merapikan buku belajar bersama.',
      ],
      moral: 'Keadilan dimulai dari hal sederhana: membagi hak secara adil dan menghargai sesama.',
    },
    miniActivity: {
      question: 'Mengapa kita perlu mengantre dengan tertib saat membeli makanan di kantin sekolah?',
      options: [
        'Agar teman yang datang duluan mendapat haknya dengan adil',
        'Supaya bisa menyerobot barisan',
        'Agar kantin menjadi ramai dan berdesakan',
      ],
      correctIndex: 0,
      feedback: 'Luar biasa! Mengantre tertib adalah bentuk menghormati hak orang lain sesuai Sila Kelima.',
    },
  },
];

export const GAME_CURRICULUM_META: GameCurriculumMeta[] = [
  {
    gameId: 'match',
    title: 'Cocokkan Gambar & Sila',
    subtitle: 'Pasangkan kartu lambang Garuda dengan bunyi dan contoh silanya.',
    cpSnippet: 'Menunjukkan makna sila-sila Pancasila dan penerapannya.',
    atpCode: 'ATP 1',
    atpText: 'Mengidentifikasi lima simbol perisai Garuda Pancasila beserta maknanya.',
    tpCode: 'TP 1 & TP 2',
    tpText: 'Siswa mampu memasangkan lambang Bintang, Rantai, Beringin, Banteng, dan Padi Kapas dengan tepat.',
    accentColor: 'red',
  },
  {
    gameId: 'guess',
    title: 'Tebak Gambar Perilaku',
    subtitle: 'Amati ilustrasi kegiatan anak Indonesia lalu tebak pengamalan silanya.',
    cpSnippet: 'Menunjukkan penerapan nilai Pancasila di lingkungan keluarga dan sekolah.',
    atpCode: 'ATP 2',
    atpText: 'Mencontohkan perilaku toleransi, menolong, musyawarah, dan gotong royong.',
    tpCode: 'TP 1 – TP 4',
    tpText: 'Siswa dapat mengenali contoh sikap nyata Pancasila melalui gambar ilustrasi sehari-hari.',
    accentColor: 'blue',
  },
  {
    gameId: 'truefalse',
    title: 'Detektif Benar atau Salah',
    subtitle: 'Tentukan apakah perilaku pada kartu sesuai atau tidak sesuai Pancasila.',
    cpSnippet: 'Mengevaluasi sikap sehari-hari berdasarkan nilai luhur Pancasila.',
    atpCode: 'ATP 4',
    atpText: 'Membedakan perilaku terpuji yang sesuai dan tidak sesuai dengan nilai Pancasila.',
    tpCode: 'TP 2 & TP 5',
    tpText: 'Siswa dapat menilai sikap baik dan buruk dalam kehidupan di sekolah maupun rumah.',
    accentColor: 'emerald',
  },
  {
    gameId: 'word',
    title: 'Susun Kata Nilai Pancasila',
    subtitle: 'Susun huruf acak menjadi kata kunci penting dalam Pendidikan Pancasila.',
    cpSnippet: 'Memahami kosakata inti nilai-nilai luhur bangsa Indonesia.',
    atpCode: 'ATP 1 & ATP 3',
    atpText: 'Mengenal istilah kunci seperti Ketuhanan, Toleransi, Persatuan, Musyawarah, Keadilan.',
    tpCode: 'TP 3 & TP 4',
    tpText: 'Siswa mampu merangkai kosakata nilai Pancasila dan memahami artinya.',
    accentColor: 'amber',
  },
  {
    gameId: 'dragdrop',
    title: 'Seret & Lepas ke Kotak Sila',
    subtitle: 'Kelompokkan kartu perilaku harian ke dalam kotak Sila 1 sampai 5.',
    cpSnippet: 'Mengklasifikasikan penerapan tiap sila dalam kehidupan sehari-hari.',
    atpCode: 'ATP 3 & ATP 4',
    atpText: 'Mengelompokkan berbagai contoh sikap sesuai sila-sila Pancasila secara tepat.',
    tpCode: 'TP 1 – TP 5',
    tpText: 'Siswa dapat memilah dan menempatkan contoh sikap ke Sila ke-1 hingga ke-5 dengan benar.',
    accentColor: 'blue',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    silaRef: 1,
    tpCode: 'TP 1',
    question:
      'Lambang sila pertama Pancasila "Ketuhanan Yang Maha Esa" pada perisai Garuda Pancasila adalah...',
    options: ['Rantai Emas', 'Bintang Emas', 'Pohon Beringin', 'Kepala Banteng'],
    correctIndex: 1,
    explanation:
      'Bintang Emas melambangkan cahaya rohani dari Tuhan Yang Maha Esa sesuai Sila Pertama.',
  },
  {
    id: 2,
    silaRef: 1,
    tpCode: 'TP 1',
    imagePath: IMG_TOLERANSI,
    imageAlt: 'Anak-anak berbeda agama berjalan rukun bersama',
    question:
      'Siti beragama Islam dan Maria beragama Kristen. Sikap terbaik saat Maria hendak beribadah ke gereja adalah...',
    options: [
      'Mengajaknya bermain saat jam ibadah',
      'Menghormati dan membiarkannya beribadah dengan tenang',
      'Menjauhinya karena berbeda agama',
      'Mengejek cara ibadahnya',
    ],
    correctIndex: 1,
    explanation:
      'Menghormati teman yang berbeda agama saat beribadah merupakan pengamalan Sila ke-1.',
  },
  {
    id: 3,
    silaRef: 2,
    tpCode: 'TP 2',
    imagePath: IMG_BERBAGI,
    imageAlt: 'Anak sekolah membantu temannya mengambil buku jatuh',
    question:
      'Edo melihat buku teman sekelasnya jatuh berserakan di lantai koridor. Tindakan Edo yang sesuai Sila ke-2 adalah...',
    options: [
      'Segera membantu memungut buku tersebut',
      'Melewatinya karena terburu-buru ke kantin',
      'Menertawakan temannya yang ceroboh',
      'Meminta teman lain yang membantu',
    ],
    correctIndex: 0,
    explanation:
      'Sila Kedua "Kemanusiaan yang Adil dan Beradab" mendorong kita peduli dan menolong sesama.',
  },
  {
    id: 4,
    silaRef: 2,
    tpCode: 'TP 2',
    question: 'Mata rantai pada lambang Sila Kedua berbentuk persegi dan lingkaran yang bermakna...',
    options: [
      'Kekayaan alam Indonesia',
      'Persaudaraan antara laki-laki dan perempuan yang saling membantu',
      'Musyawarah dalam rapat desa',
      'Kesejahteraan pangan dan sandang',
    ],
    correctIndex: 1,
    explanation:
      'Mata rantai persegi (laki-laki) dan lingkaran (perempuan) saling mengait melambangkan hubungan manusia yang saling menolong.',
  },
  {
    id: 5,
    silaRef: 3,
    tpCode: 'TP 3',
    imagePath: IMG_GOTONG_ROYONG,
    imageAlt: 'Siswa bekerja sama membersihkan taman sekolah',
    question:
      'Kegiatan siswa membersihkan taman sekolah bersama-sama seperti pada gambar mencerminkan pengamalan sila ke...',
    options: ['Sila Pertama', 'Sila Kedua', 'Sila Ketiga', 'Sila Keempat'],
    correctIndex: 2,
    explanation:
      'Gotong royong dan kerja sama menjaga kebersihan mempererat persatuan sesuai Sila Ketiga (Persatuan Indonesia).',
  },
  {
    id: 6,
    silaRef: 3,
    tpCode: 'TP 3',
    question: 'Semboyan bangsa Indonesia yang tertulis pada pita di cengkeraman Garuda Pancasila adalah...',
    options: [
      'Bersatu Kita Teguh',
      'Tut Wuri Handayani',
      'Bhinneka Tunggal Ika',
      'Merdeka atau Mati',
    ],
    correctIndex: 2,
    explanation:
      'Bhinneka Tunggal Ika berarti berbeda-beda suku, bahasa, dan budaya, tetapi tetap satu jua.',
  },
  {
    id: 7,
    silaRef: 4,
    tpCode: 'TP 4',
    imagePath: IMG_MUSYAWARAH,
    imageAlt: 'Musyawarah memilih ketua kelas dengan mengangkat tangan',
    question:
      'Kelas IV ingin menentukan tempat tujuan karya wisata. Cara terbaik mengambil keputusan bersama adalah...',
    options: [
      'Ketua kelas menentukan sendiri tanpa bertanya',
      'Mengikuti kemauan anak yang suaranya paling keras',
      'Bermusyawarah dengan menghargai pendapat semua siswa',
      'Membatalkan acara karya wisata',
    ],
    correctIndex: 2,
    explanation:
      'Musyawarah untuk mufakat dengan menghargai pendapat setiap anggota adalah inti Sila Keempat.',
  },
  {
    id: 8,
    silaRef: 4,
    tpCode: 'TP 4',
    question: 'Ketika pendapat kita tidak disepakati dalam musyawarah kelas, sikap yang bijak adalah...',
    options: [
      'Menerima keputusan bersama dengan lapang dada',
      'Marah dan tidak mau ikut kegiatan kelas',
      'Memprotes terus-menerus setelah rapat selesai',
      'Mengajak teman memboikot hasil rapat',
    ],
    correctIndex: 0,
    explanation:
      'Hasil musyawarah yang sudah disepakati bersama wajib dijalankan dengan penuh tanggung jawab.',
  },
  {
    id: 9,
    silaRef: 5,
    tpCode: 'TP 5',
    question: 'Lambang Sila Kelima "Keadilan Sosial bagi Seluruh Rakyat Indonesia" adalah...',
    options: ['Pohon Beringin', 'Kepala Banteng', 'Padi dan Kapas', 'Bintang Emas'],
    correctIndex: 2,
    explanation:
      'Padi dan Kapas melambangkan kebutuhan pokok pangan dan sandang untuk keadilan dan kemakmuran seluruh rakyat.',
  },
  {
    id: 10,
    silaRef: 5,
    tpCode: 'TP 5',
    question: 'Contoh perilaku yang sesuai dengan Sila Kelima di lingkungan sekolah adalah...',
    options: [
      'Menyerobot antrean di kantin agar cepat dilayani',
      'Membagi tugas kelompok secara adil dan menghargai hasil karya teman',
      'Menghabiskan seluruh uang saku untuk jajan berlebihan',
      'Memilih teman bermain hanya dari kelompok tertentu',
    ],
    correctIndex: 1,
    explanation:
      'Bersikap adil kepada seluruh teman dan menghargai karya orang lain merupakan wujud Sila Kelima.',
  },
  {
    id: 11,
    silaRef: 5,
    tpCode: 'TP 5',
    question:
      'Menyisihkan sebagian uang jajan untuk ditabung dan tidak hidup boros termasuk pengamalan sila ke...',
    options: ['Sila Pertama', 'Sila Ketiga', 'Sila Keempat', 'Sila Kelima'],
    correctIndex: 3,
    explanation:
      'Hidup hemat, gemar menabung, dan tidak boros adalah nilai luhur dalam Sila Kelima Pancasila.',
  },
  {
    id: 12,
    silaRef: 3,
    tpCode: 'TP 3',
    question:
      'Di sekolah ada teman baru yang berasal dari Papua dengan logat bicara berbeda. Sikap anak Pancasila adalah...',
    options: [
      'Menirukan logatnya untuk bahan bercanda',
      'Menyambutnya dengan ramah dan mengajaknya bermain bersama',
      'Membiarkannya duduk sendirian',
      'Memintanya berbicara seperti warga setempat saja',
    ],
    correctIndex: 1,
    explanation:
      'Menyambut teman dari berbagai daerah dengan ramah memperkuat persatuan Indonesia (Sila ke-3).',
  },
];

export const SELF_REFLECTION_ITEMS = [
  {
    id: 'ref1',
    sila: 'Sila 1',
    statement: 'Aku selalu berdoa sebelum belajar dan menghargai teman yang berbeda agama.',
  },
  {
    id: 'ref2',
    sila: 'Sila 2',
    statement: 'Aku berbicara sopan kepada guru dan orang tua serta mau menolong teman.',
  },
  {
    id: 'ref3',
    sila: 'Sila 3',
    statement: 'Aku ikut piket dan menjaga kerukunan saat bermain bersama di sekolah.',
  },
  {
    id: 'ref4',
    sila: 'Sila 4',
    statement: 'Aku mau mendengarkan pendapat teman saat berdiskusi kelompok.',
  },
  {
    id: 'ref5',
    sila: 'Sila 5',
    statement: 'Aku bersikap adil, tertib mengantre, dan belajar hidup hemat.',
  },
];

export function getAchievementCategory(score: number): {
  title: string;
  subtitle: string;
  colorClass: string;
} {
  if (score >= 90) {
    return {
      title: 'Bintang Utama Pancasila',
      subtitle: 'Luar biasa! Kamu sangat memahami dan siap mengamalkan seluruh nilai Pancasila.',
      colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    };
  }
  if (score >= 75) {
    return {
      title: 'Pelajar Teladan Pancasila',
      subtitle: 'Hebat! Pemahamanmu tentang nilai-nilai Pancasila sudah sangat baik.',
      colorClass: 'text-blue-700 bg-blue-50 border-blue-200',
    };
  }
  if (score >= 60) {
    return {
      title: 'Sahabat Pancasila',
      subtitle: 'Bagus! Terus berlatih pada materi dan permainan agar makin mahir.',
      colorClass: 'text-amber-700 bg-amber-50 border-amber-200',
    };
  }
  return {
    title: 'Pejuang Semangat Belajar',
    subtitle: 'Jangan menyerah! Ayo baca kembali materi bertahap lalu coba kuisnya lagi.',
    colorClass: 'text-red-700 bg-red-50 border-red-200',
  };
}
