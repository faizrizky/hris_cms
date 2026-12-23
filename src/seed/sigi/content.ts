/* Teks halaman Sigi, disalin dari rancangan `feat/sigi-landing-redesign`. Dipakai sekali oleh `seed:sigi`. */

export const UNIFIED_PLANS = [
  {
    name: 'Sigi ATS',
    badge: 'Mulai Tanpa Ganti HRIS',
    price: 'Rp1.500.000',
    unit: '/bulan · 100 CV/bln',
    highlight: false,
    desc: 'Cocok untuk tim HR & recruiter yang ingin mempercepat seleksi CV dan verifikasi kandidat.',
    features: [
      'Unlimited lowongan aktif (kuota CV gabungan)',
      'Resume Screening deterministik 9 metrik',
      'Background Check & sentimen berbasis UU PDP',
      'CV duplikat atau rusak tidak memotong kuota',
    ],
    ctaLabel: 'Minta demo Sigi ATS',
    ctaHref: '/demo?interest=ats-starter',
  },
  {
    name: 'Sigi HR + Sigi Mobile',
    badge: 'Operasional Harian',
    price: 'Rp19.900',
    unit: '/karyawan/bln',
    highlight: false,
    desc: 'Solusi lengkap manajemen karyawan, absensi wajah anti-Fake GPS, cuti, lembur & slip gaji.',
    features: [
      'Database karyawan, shift & jadwal kerja',
      'Absensi wajah, geofencing & antrean offline',
      'Approval berjenjang langsung dari ponsel',
      'Slip gaji online, ringkasan PPh 21 & BPJS',
    ],
    ctaLabel: 'Minta demo HR & Mobile',
    ctaHref: '/demo?interest=hris-mobile',
  },
  {
    name: 'Sigi Suite',
    badge: 'Paling populer',
    price: 'Rp25.000',
    unit: '/karyawan/bln',
    highlight: true,
    desc: 'Satu ekosistem utuh: Sigi ATS + Sigi HR + Sigi Mobile dalam satu tagihan dan satu database.',
    features: [
      'Semua fitur Sigi HR & Sigi Mobile',
      'Bundling kuota Sigi ATS & Background Check',
      'Alur 1-ekosistem: Pelamar → Karyawan aktif',
      'Modul penilaian kinerja & prioritas onboarding',
    ],
    ctaLabel: 'Minta demo Sigi Suite',
    ctaHref: '/demo?interest=suite-enterprise',
  },
] as const

export const SIGI_HR_ROW_1 = [
  { name: 'Absensi Online', desc: 'Catat hadir masuk & pulang real-time' },
  { name: 'Verifikasi Wajah', desc: 'Validasi biometrik anti titip absen' },
  { name: 'Koreksi Absensi', desc: 'Pengajuan & jejak revisi kehadiran' },
  { name: 'Tinjauan Absen', desc: 'Audit keterlambatan & anomali harian' },
  { name: 'Shift & Jadwal Kerja', desc: 'Atur pola kerja fleksibel & multi-shift' },
  { name: 'Kebijakan Cuti & Hari Libur', desc: 'Kalender libur nasional & jatah cuti' },
  { name: 'Dinas Luar & WFH', desc: 'Pencatatan kehadiran kerja jarak jauh' },
  { name: 'Pantau Tim', desc: 'Ringkasan status hadir tim untuk atasan' },
] as const

export const SIGI_HR_ROW_2 = [
  { name: 'Cuti Online', desc: 'Kuota & pengajuan cuti tanpa formulir kertas' },
  { name: 'Lembur Online', desc: 'Pencatatan jam lembur & persetujuan' },
  { name: 'Approval Berjenjang', desc: 'Alur persetujuan atasan langsung hingga HR' },
  { name: 'Penggajian', desc: 'Kalkulasi komponen gaji karyawan rapi' },
  { name: 'Slip Gaji Online', desc: 'Distribusi slip gaji aman tiap bulan' },
  { name: 'Ringkasan Pajak & BPJS', desc: 'Rekap potongan PPh 21 & iuran BPJS' },
  { name: 'Penilaian Kinerja', desc: 'Evaluasi KPI & capaian karyawan' },
] as const

export const SIGI_HR_ROW_3 = [
  { name: 'Database Karyawan', desc: 'Satu pusat data & riwayat kepegawaian' },
  { name: 'Profil & Data Karyawan', desc: 'Kontak, kontrak & biodata terstruktur' },
  { name: 'Hak Akses Berbasis Peran', desc: 'Pisahkan menu HR, manajer & karyawan' },
  { name: 'Dokumen Digital', desc: 'Arsip surat & dokumen HR mudah dicari' },
  { name: 'Pengumuman Perusahaan', desc: 'Sampaikan info internal ke seluruh tim' },
  { name: 'Notifikasi', desc: 'Pengingat pengajuan & status approval' },
  { name: 'Keamanan Akun', desc: 'Proteksi akses & sesi pengguna' },
  { name: 'Bahasa & Tampilan', desc: 'Pengaturan kenyamanan kerja harian' },
] as const

export const MOBILE_SUBSECTIONS = [
  {
    eyebrow: '01 · Absensi',
    title: 'Absen dengan wajah, di mana pun',
    problem: 'Titip absen dan Fake GPS membuat jam kerja serta biaya lembur bocor setiap hari.',
    solution:
      'Verifikasi wajah (liveness), batas radius lokasi (anti-mock geofencing), dan antrean offline saat sinyal hilang di lapangan.',
    caseStudy:
      'Tim lapangan & multi-cabang tetap bisa absen saat sinyal hilang; data otomatis tersinkronisasi ke Sigi HR begitu online.',
    img: '/screenshots/mobile-face-recognition.webp',
    alt: 'Layar asli verifikasi wajah pada Sigi Mobile',
    requests: null,
    reverse: false,
    delay: '0s',
  },
  {
    eyebrow: '02 · Pengajuan',
    title: 'Semua pengajuan, satu tempat',
    problem:
      'Pengajuan cuti, lembur, dinas luar, dan koreksi absen tercecer di chat WhatsApp dan formulir kertas.',
    solution:
      'Karyawan mengajukan sendiri dari satu beranda yang bersih, lengkap dengan riwayat status dan sisa kuota cuti real-time.',
    caseStudy:
      'Seluruh 8 kebutuhan pengajuan & layanan mandiri karyawan langsung tersedia dalam satu aplikasi tanpa bolak-balik chat HR.',
    img: '/screenshots/mobile-home.webp',
    alt: 'Layar asli beranda pengajuan pada Sigi Mobile',
    requests: [
      'Cuti Online',
      'Lembur Online',
      'Dinas Luar & WFH',
      'Koreksi Absensi',
      'Dokumen Digital',
      'Approval Berjenjang',
      'Slip Gaji Online',
      'Ringkasan Pajak & BPJS',
    ],
    reverse: true,
    delay: '0.5s',
  },
  {
    eyebrow: '03 · Approval',
    title: 'Approval dalam satu ketukan',
    problem:
      'Atasan sering menunda persetujuan karena malas membuka dashboard desktop yang lambat dan rumit.',
    solution:
      'Seluruh antrean persetujuan tim masuk ke satu kotak masuk ringkas agar keputusan cepat dan tercatat rapi di Sigi HR.',
    caseStudy:
      'Manajer dapat menyetujui cuti, lembur, dan koreksi absen sambil mobile sehingga rekap penggajian akhir bulan tidak tersendat.',
    img: '/screenshots/mobile-approvals.webp',
    alt: 'Layar asli kotak persetujuan pada Sigi Mobile',
    requests: null,
    reverse: false,
    delay: '1s',
  },
] as const

export const ATS_BREAKDOWNS = [
  {
    number: '01',
    caseId: 'tsunami',
    problemTitle: 'Tsunami CV & jebakan format kreatif',
    problem:
      'HR lelah menyortir ratusan bundel CV satu per satu. Kandidat berpotensi sering terbuang hanya karena layout kreatif dua kolom, sementara CV penuh kata kunci palsu justru lolos.',
    benefitTitle: 'Kurasi objektif dalam hitungan menit',
    benefit:
      'Tim HR langsung mendapatkan urutan kandidat terbaik berdasarkan substansi kompetensi nyata — bukan sekadar tampilan atau trik kata kunci.',
    featureTitle: 'Pembaca CV Cerdas & Penilaian Kualifikasi Inti',
    features: [
      'Menilai kesesuaian keahlian, pengalaman kerja, pendidikan, dan sertifikasi sesuai kriteria lowongan',
      'Mendukung dokumen PDF & Word dari berbagai gaya layout standar maupun kreatif',
      'Menjaga konsistensi standar penilaian untuk setiap pelamar pada posisi yang sama',
    ],
  },
  {
    number: '02',
    caseId: 'redflags',
    problemTitle: 'Risiko salah rekrut & biaya turnover tinggi',
    problem:
      'Banyak kandidat terlihat cocok di atas kertas, tetapi memiliki riwayat sering berpindah kerja dalam waktu singkat, menulis deskripsi pasif tanpa hasil nyata, atau kurang teliti.',
    benefitTitle: 'Tanda bahaya terlihat sebelum tahap wawancara',
    benefit:
      'HR dapat menghemat waktu wawancara dengan langsung mengetahui kandidat mana yang perlu didalami karakter, kestabilan kerja, atau ketelitiannya.',
    featureTitle: 'Filter Kualitas & Red Flags Otomatis',
    features: [
      'Mendeteksi indikasi perpindahan kerja terlalu sering (job hopping)',
      'Menandai CV yang tidak memuat dampak atau pencapaian kerja terukur',
      'Memantau kerapian bahasa/salah ketik serta keringkasan isi dokumen',
      'Kendali sederhana berupa tombol aktif/nonaktif sesuai kebutuhan posisi',
    ],
  },
  {
    number: '03',
    caseId: 'preset',
    problemTitle: 'Satu standar tidak cocok untuk semua level posisi',
    problem:
      'Menilai lulusan baru dengan ekspektasi manajer senior itu tidak adil. Di sisi lain, profesi teregulasi menuntut syarat lisensi wajib yang tidak boleh terlewat.',
    benefitTitle: 'Penilaian adil sesuai jenjang & aman secara regulasi',
    benefit:
      'HR tidak perlu mengatur aturan dari nol setiap kali membuka lowongan — cukup pilih profil posisi dan kandidat tidak memenuhi syarat wajib langsung tersaring.',
    featureTitle: 'Preset Level Kandidat & Aturan Gugur Wajib',
    features: [
      'Preset siap pakai untuk Entry-Level, Junior/Mid, Senior/Manager, hingga C-Level/Peneliti',
      'Prioritas penilaian otomatis menyesuaikan kebutuhan tiap jenjang',
      'Aturan gugur otomatis (knock-out) untuk profesi berlisensi seperti akuntansi, teknik, medis, hukum, dan K3',
    ],
  },
  {
    number: '04',
    caseId: 'tier',
    problemTitle: 'Sulit menjelaskan alasan lolos atau gugur ke Hiring Manager',
    problem:
      'Keputusan seleksi awal sering terasa subjektif dan memicu perdebatan bolak-balik antara tim HR dan user divisi saat menentukan siapa yang layak diwawancarai.',
    benefitTitle: 'Keputusan cepat, transparan & mudah disepakati',
    benefit:
      'Hiring Manager langsung memahami alasan di balik urutan prioritas kandidat tanpa harus membaca ulang puluhan CV dari awal.',
    featureTitle: 'Papan Peringkat & Klasifikasi Tier Kandidat',
    features: [
      'Mengelompokkan pelamar secara jelas ke dalam kategori: Sangat Direkomendasikan, Layak Wawancara, Cadangan, dan Belum Sesuai',
      'Menampilkan ringkasan kelebihan, kekurangan, serta poin yang perlu dikonfirmasi saat interview',
      'Mempermudah kolaborasi HR dan user divisi dalam memilih shortlist',
    ],
  },
  {
    number: '05',
    caseId: 'bgc',
    problemTitle: 'Kekhawatiran privasi data & risiko reputasi kandidat',
    problem:
      'Pemeriksaan latar belakang sembarangan berisiko melanggar regulasi perlindungan data pribadi (UU PDP) dan salah menilai kandidat akibat informasi tanpa konteks.',
    benefitTitle: 'Ketenangan hukum & penilaian yang adil bagi kandidat',
    benefit:
      'Perusahaan terlindungi secara kepatuhan dan kandidat diperlakukan secara etis — keputusan tetap sepenuhnya berada di tangan tim HR.',
    featureTitle: 'Background Check Berbasis Consent & Verifikasi Manusia',
    features: [
      'Pengecekan jejak digital hanya berjalan setelah kandidat menyetujui tautan consent resmi (UU PDP No. 27 Tahun 2022)',
      'Temuan diberi konteks dan status tinjauan agar tidak terjadi penolakan otomatis yang keliru',
      'Riwayat persetujuan dan keputusan HR tercatat rapi untuk kebutuhan audit',
    ],
  },
  {
    number: '06',
    caseId: 'queue',
    problemTitle: 'Antrean macet akibat file rusak, scan, atau bahasa asing',
    problem:
      'Saat ratusan pelamar mengirim CV bersamaan, selalu ada file berpassword, hasil foto/scan buram, atau dokumen berbahasa di luar cakupan yang membuat proses terhenti.',
    benefitTitle: 'Proses tetap lancar tanpa membebani tim HR',
    benefit:
      'HR tidak perlu mengulang unggahan dari awal — file yang tidak terbaca dipisahkan otomatis agar langsung bisa ditinjau manual.',
    featureTitle: 'Antrean Pemrosesan Massal & Penyaring File Otomatis',
    features: [
      'Mendukung pemrosesan banyak CV sekaligus di latar belakang dengan status progres yang jelas',
      'File rusak, terkunci password, atau hasil gambar scan otomatis dipindahkan ke daftar tinjauan manual',
      'Deteksi bahasa otomatis memastikan penilaian hanya dijalankan pada dokumen yang didukung (Indonesia & Inggris)',
    ],
  },
] as const

export const HRIS_CASES = [
  {
    number: '01',
    audience: 'Data & Akses',
    problemTitle: 'Data karyawan tercecer & siapa pun bisa melihat data sensitif',
    problem:
      'Riwayat kontrak, jabatan, kontak darurat, dan biodata karyawan tersebar di banyak file spreadsheet tanpa kontrol akses yang jelas antar peran.',
    benefitTitle: 'Satu sumber data resmi yang rapi dan aman sesuai peran',
    benefit:
      'HR memiliki pusat data kepegawaian yang selalu mutakhir, sementara manajer dan karyawan hanya dapat mengakses informasi yang sesuai kewenangannya.',
    featureTitle: 'Database Karyawan, Profil & Hak Akses Peran',
    features: [
      'Database karyawan terpusat lengkap dengan riwayat kepegawaian',
      'Profil & data karyawan terstruktur yang mudah diperbarui',
      'Hak akses berbasis peran (HR, manajer, dan karyawan)',
    ],
    cardTitle: 'Pusat Data Kepegawaian',
    cardItems: [
      { title: 'Database Karyawan', meta: 'Satu sumber data resmi', status: 'Terpusat' },
      { title: 'Profil & Riwayat Kerja', meta: 'Kontak, kontrak & jabatan', status: 'Rapi' },
      { title: 'Hak Akses Peran', meta: 'Pisahkan menu HR & staf', status: 'Aman' },
    ],
    delay: '0s',
  },
  {
    number: '02',
    audience: 'Kehadiran',
    problemTitle: 'Rekap absensi manual rawan selisih dan memicu revisi berulang',
    problem:
      'Menjelang tutup buku bulanan, tim HR menghabiskan waktu mencocokkan log hadir, keterlambatan, lupa absen, dan keluhan karyawan dari banyak sumber.',
    benefitTitle: 'Data kehadiran bersih setiap hari tanpa lembur rekap',
    benefit:
      'Anomali absensi langsung terdeteksi dan diselesaikan sejak hari kejadian sehingga data akhir bulan siap dipakai untuk penggajian.',
    featureTitle: 'Absensi Online, Verifikasi Wajah, Koreksi & Tinjauan Absen',
    features: [
      'Pencatatan absensi online terhubung langsung dengan Sigi Mobile',
      'Verifikasi wajah untuk membantu mencegah titip absen',
      'Alur koreksi absensi dan tinjauan anomali hadir harian oleh HR',
    ],
    cardTitle: 'Kontrol Kehadiran Harian',
    cardItems: [
      { title: 'Absensi & Verifikasi Wajah', meta: 'Tersinkron dari mobile', status: 'Valid' },
      { title: 'Koreksi Absensi', meta: 'Jejak revisi jelas', status: 'Tercatat' },
      { title: 'Tinjauan Absen', meta: 'Filter anomali harian', status: 'Bersih' },
    ],
    delay: '0.4s',
  },
  {
    number: '03',
    audience: 'Jadwal & Cuti',
    problemTitle: 'Atur shift, hari libur & kebijakan cuti bikin spreadsheet kacau',
    problem:
      'Perusahaan dengan jam kerja beragam sering bingung menghitung jatah cuti tahunan, jadwal shift, dan penyesuaian libur nasional secara konsisten.',
    benefitTitle: 'Aturan kerja jelas dan otomatis diterapkan ke seluruh tim',
    benefit:
      'HR cukup menetapkan kebijakan satu kali — seluruh perhitungan jatah cuti dan jadwal tim berjalan konsisten tanpa hitung manual.',
    featureTitle: 'Shift, Jadwal Kerja, Kebijakan Cuti & Hari Libur',
    features: [
      'Pengaturan pola kerja kantor, hybrid, maupun multi-shift',
      'Kebijakan kuota cuti & kalender hari libur perusahaan yang terpusat',
      'Tampilan pantau tim agar atasan mengetahui ketersediaan anggota',
    ],
    cardTitle: 'Penjadwalan & Kebijakan',
    cardItems: [
      { title: 'Shift & Jadwal Kerja', meta: 'Multi-shift & fleksibel', status: 'Terjadwal' },
      { title: 'Kebijakan Cuti & Libur', meta: 'Kalender perusahaan', status: 'Otomatis' },
      { title: 'Pantau Tim', meta: 'Status hadir & cuti tim', status: 'Real-time' },
    ],
    delay: '0.8s',
  },
  {
    number: '04',
    audience: 'Pengajuan & Approval',
    problemTitle: 'Persetujuan cuti, lembur & dinas luar macet tanpa kejelasan',
    problem:
      'Pengajuan dari chat atau email sering terlewat, tidak diketahui sudah sampai tahap atasan mana, dan membuat karyawan terus menanyakan statusnya ke HR.',
    benefitTitle: 'Alur persetujuan tertib dan bisa diaudit kapan saja',
    benefit:
      'Setiap pengajuan memiliki jalur persetujuan yang jelas sehingga atasan dan HR bekerja selaras tanpa kehilangan jejak keputusan.',
    featureTitle: 'Cuti, Lembur, Dinas Luar/WFH & Approval Berjenjang',
    features: [
      'Pengelolaan terpadu cuti online, lembur online, dinas luar & WFH',
      'Konfigurasi approval berjenjang sesuai struktur organisasi',
      'Riwayat persetujuan lengkap untuk kebutuhan pemeriksaan internal',
    ],
    cardTitle: 'Alur Persetujuan Terpadu',
    cardItems: [
      { title: 'Cuti & Lembur Online', meta: 'Terhubung ke kuota & jam', status: 'Terintegrasi' },
      { title: 'Dinas Luar & WFH', meta: 'Pencatatan kerja jarak jauh', status: 'Tercatat' },
      { title: 'Approval Berjenjang', meta: 'Atasan langsung → HR', status: 'Transparan' },
    ],
    delay: '0.3s',
  },
  {
    number: '05',
    audience: 'Penggajian HR',
    problemTitle: 'Distribusi slip gaji & rekap pajak/BPJS menyita waktu bulanan',
    problem:
      'Tim HR sering harus memformat dan mengirim slip gaji satu per satu sambil menjawab pertanyaan karyawan terkait potongan pajak dan BPJS.',
    benefitTitle: 'Payroll HR lebih rapi dan mudah dipahami karyawan',
    benefit:
      'Slip gaji dan ringkasan pajak/BPJS tersedia terstruktur dan dapat diakses aman oleh masing-masing karyawan tanpa repot kirim file manual.',
    featureTitle: 'Penggajian, Slip Gaji Online & Ringkasan Pajak/BPJS',
    features: [
      'Pengelolaan komponen penggajian HR (fokus HR, bukan akuntansi ERP)',
      'Penerbitan slip gaji online yang siap diakses karyawan lewat Sigi Mobile',
      'Ringkasan informasi pajak (PPh 21) & BPJS yang rapi dan transparan',
    ],
    cardTitle: 'Kompensasi & Slip Gaji',
    cardItems: [
      { title: 'Penggajian HR', meta: 'Terkait absensi & lembur', status: 'Terstruktur' },
      { title: 'Slip Gaji Online', meta: 'Distribusi aman bulanan', status: 'Siap Akses' },
      { title: 'Ringkasan Pajak & BPJS', meta: 'PPh 21 & iuran BPJS', status: 'Jelas' },
    ],
    delay: '0.6s',
  },
  {
    number: '06',
    audience: 'Tata Kelola & Tim',
    problemTitle: 'Dokumen HR, pengumuman & evaluasi kinerja tidak terdokumentasi',
    problem:
      'Surat kerja sulit dicari saat dibutuhkan, pengumuman internal terlewat, dan evaluasi kinerja karyawan hanya mengandalkan catatan terpisah.',
    benefitTitle: 'Tata kelola HR tertib dalam satu ruang kerja modern',
    benefit:
      'Seluruh arsip, komunikasi internal, notifikasi penting, dan penilaian kinerja terkumpul rapi dengan pengalaman pengguna yang sederhana.',
    featureTitle: 'Kinerja, Dokumen Digital, Komunikasi & Keamanan',
    features: [
      'Penilaian kinerja karyawan untuk mendukung keputusan pengembangan tim',
      'Arsip dokumen digital, pengumuman perusahaan, dan notifikasi otomatis',
      'Keamanan akun serta dukungan pengaturan bahasa dan tampilan',
    ],
    cardTitle: 'Arsip, Kinerja & Keamanan',
    cardItems: [
      { title: 'Penilaian Kinerja', meta: 'Evaluasi KPI terstruktur', status: 'Aktif' },
      { title: 'Dokumen & Pengumuman', meta: 'Arsip digital & info resmi', status: 'Tersimpan' },
      { title: 'Keamanan & Tampilan', meta: 'Proteksi akun & preferensi', status: 'Terjaga' },
    ],
    delay: '1s',
  },
] as const

export const MOBILE_CASES = [
  {
    number: '01',
    audience: 'Employee',
    problemTitle: 'Titip absen, Fake GPS & kendala sinyal di lapangan',
    problem:
      'Jam kerja dan biaya lembur rawan bocor karena manipulasi lokasi atau titip absen. Di sisi lain, karyawan lapangan sering gagal check-in saat koneksi internet tidak stabil.',
    benefitTitle: 'Kehadiran valid, privasi terjaga & tetap jalan offline',
    benefit:
      'Perusahaan mendapat data absensi akurat tanpa perlu khawatir kebocoran foto wajah karyawan, bahkan di lokasi kerja minim sinyal.',
    featureTitle: 'Absensi Wajah On-Device, Geofencing & Offline Queue',
    features: [
      'Verifikasi wajah & anti-spoofing langsung di perangkat — foto wajah tidak disimpan',
      'Validasi radius lokasi kerja dan perlindungan dari aplikasi Fake GPS',
      'Antrean absen offline yang tersinkronisasi otomatis saat perangkat kembali online',
      'Dukungan jadwal shift & pemindaian QR/barcode area kerja',
    ],
    visualType: 'phone',
    img: '/screenshots/mobile-face-recognition.webp',
    alt: 'Layar asli verifikasi wajah pada Sigi Mobile',
    delay: '0s',
  },
  {
    number: '02',
    audience: 'Employee',
    problemTitle: 'Pengajuan mandiri tercecer di chat & formulir kertas',
    problem:
      'Karyawan harus bolak-balik menghubungi HR lewat WhatsApp hanya untuk mengajukan cuti, lembur, WFH, dinas luar, atau memperbaiki absen yang terlewat.',
    benefitTitle: 'Karyawan mandiri, beban admin HR berkurang drastis',
    benefit:
      'Semua jenis pengajuan harian tercatat rapi dengan riwayat status yang jelas sehingga karyawan tidak perlu menanyakan progres berulang kali.',
    featureTitle: 'Pusat Pengajuan Mandiri Karyawan',
    features: [
      'Cuti online dengan pemantauan sisa kuota langsung dari aplikasi',
      'Pengajuan lembur, dinas luar/perjalanan dinas, dan kerja jarak jauh (WFH)',
      'Koreksi absensi mandiri agar data kehadiran bersih sebelum payroll',
      'Akses riwayat pengajuan & status persetujuan secara transparan',
    ],
    visualType: 'phone',
    img: '/screenshots/mobile-home.webp',
    alt: 'Layar asli beranda pengajuan mandiri pada Sigi Mobile',
    delay: '0.5s',
  },
  {
    number: '03',
    audience: 'HR & Atasan',
    problemTitle: 'Approval menumpuk & sulit memantau kehadiran tim',
    problem:
      'Atasan sering menunda persetujuan karena malas membuka dashboard desktop yang rumit, menyebabkan rekap absensi dan penggajian akhir bulan ikut tertunda.',
    benefitTitle: 'Keputusan cepat sambil bergerak & tim lebih terpantau',
    benefit:
      'HR dan manajer dapat menuntaskan antrean persetujuan dalam satu ketukan langsung dari ponsel tanpa kehilangan jejak audit.',
    featureTitle: 'Approval Berjenjang & Pantau Tim',
    features: [
      'Kotak masuk persetujuan cuti, lembur, dinas luar, WFH, dan koreksi absensi',
      'Alur approval berjenjang dari atasan langsung hingga HR sesuai kebijakan perusahaan',
      'Ringkasan status hadir anggota tim bagi manajer dan HR',
      'Seluruh keputusan otomatis tersinkronisasi ke Sigi HR',
    ],
    visualType: 'phone',
    img: '/screenshots/mobile-approvals.webp',
    alt: 'Layar asli kotak persetujuan pada Sigi Mobile',
    delay: '0.9s',
  },
  {
    number: '04',
    audience: 'Employee & HR',
    problemTitle: 'Permintaan slip gaji, pajak & dokumen HR berulang',
    problem:
      'Setiap bulan tim HR kewalahan mengirim ulang file slip gaji, bukti potongan pajak/BPJS, atau surat kerja ke puluhan hingga ratusan karyawan.',
    benefitTitle: 'Layanan mandiri aman & arsip selalu siap diakses',
    benefit:
      'Karyawan dapat mengunduh dokumen haknya kapan saja tanpa menunggu balasan HR, sehingga waktu HR fokus ke pekerjaan strategis.',
    featureTitle: 'Slip Gaji, Ringkasan Pajak/BPJS & Dokumen Digital',
    features: [
      'Akses dan unduh slip gaji bulanan secara pribadi dari aplikasi',
      'Ringkasan informasi pajak (PPh 21) dan iuran BPJS yang mudah dipahami',
      'Penyimpanan dan akses dokumen kepegawaian digital yang rapi',
    ],
    visualType: 'card',
    cardTitle: 'Dokumen & Hak Karyawan',
    cardItems: [
      { title: 'Slip Gaji Online', meta: 'Unduh bulanan pribadi', status: 'Siap Unduh' },
      { title: 'Ringkasan Pajak & BPJS', meta: 'Transparan & terstruktur', status: 'Tersedia' },
      { title: 'Dokumen Digital', meta: 'Surat kerja & arsip HR', status: 'Tersimpan' },
    ],
    delay: '0.3s',
  },
  {
    number: '05',
    audience: 'Employee & HR',
    problemTitle: 'Pengumuman penting tenggelam di grup chat',
    problem:
      'Kebijakan baru perusahaan, pengingat jadwal, atau tindak lanjut penilaian kinerja sering tidak terbaca karena bercampur dengan pesan percakapan harian.',
    benefitTitle: 'Komunikasi internal lebih terarah & tidak terlewat',
    benefit:
      'Setiap pembaruan HR, status pengajuan, dan agenda kinerja sampai langsung ke perangkat karyawan yang bersangkutan.',
    featureTitle: 'Pengumuman, Push Notifikasi & Kinerja',
    features: [
      'Saluran pengumuman resmi perusahaan langsung di dalam aplikasi',
      'Notifikasi push otomatis untuk status pengajuan dan antrean approval',
      'Dukungan informasi dan tindak lanjut penilaian kinerja karyawan',
    ],
    visualType: 'card',
    cardTitle: 'Pusat Info & Notifikasi',
    cardItems: [
      { title: 'Pengumuman Perusahaan', meta: 'Info resmi dari HR', status: 'Terbaca' },
      { title: 'Push Notifikasi', meta: 'Pengajuan & approval real-time', status: 'Aktif' },
      { title: 'Penilaian Kinerja', meta: 'Akses informasi evaluasi', status: 'Terhubung' },
    ],
    delay: '0.7s',
  },
  {
    number: '06',
    audience: 'Employee & HR',
    problemTitle: 'Data pribadi rentan & akses akun merepotkan',
    problem:
      'Karyawan dan HR membutuhkan akses cepat ke profil kepegawaian, namun tetap harus terlindungi agar data sensitif tidak terbuka jika ponsel berpindah tangan.',
    benefitTitle: 'Masuk praktis namun tetap terlindungi keamanan perangkat',
    benefit:
      'Pengguna merasakan pengalaman harian semudah aplikasi konsumen tanpa mengorbankan standar keamanan akun perusahaan.',
    featureTitle: 'Profil Employee & HR serta Keamanan Akun',
    features: [
      'Manajemen profil employee dan HR secara terpusat (biodata, kontak, dan pengaturan akun)',
      'Dukungan kunci biometrik (Face ID / sidik jari) dan PIN keamanan aplikasi',
      'Penyimpanan kredensial lokal terenkripsi untuk melindungi sesi pengguna',
    ],
    visualType: 'card',
    cardTitle: 'Profil & Proteksi Akses',
    cardItems: [
      { title: 'Profil Employee & HR', meta: 'Biodata & pengaturan terpadu', status: 'Terpusat' },
      { title: 'Biometrik & PIN', meta: 'Face ID / sidik jari perangkat', status: 'Aktif' },
      { title: 'Sesi Terenkripsi', meta: 'Proteksi data di perangkat', status: 'Aman' },
    ],
    delay: '1.1s',
  },
] as const

export const COMPARISON_GROUPS = [
  {
    group: 'Rekrutmen & Verifikasi (Sigi ATS)',
    rows: [
      { feature: 'Resume Screening deterministik 9 metrik', ats: true, hris: false, suite: true },
      { feature: 'Filter kualitas & red flags otomatis', ats: true, hris: false, suite: true },
      {
        feature: 'Preset level posisi & aturan wajib (knock-out)',
        ats: true,
        hris: false,
        suite: true,
      },
      {
        feature: 'Background Check & sentimen (Consent UU PDP)',
        ats: 'Add-on',
        hris: false,
        suite: 'Bundling',
      },
      { feature: 'Unlimited lowongan aktif', ats: true, hris: false, suite: true },
    ],
  },
  {
    group: 'Operasional HR Harian (Sigi HR)',
    rows: [
      {
        feature: 'Database, profil & hak akses berbasis peran',
        ats: false,
        hris: true,
        suite: true,
      },
      {
        feature: 'Shift, jadwal kerja, kebijakan cuti & hari libur',
        ats: false,
        hris: true,
        suite: true,
      },
      {
        feature: 'Cuti, lembur, dinas luar/WFH & approval berjenjang',
        ats: false,
        hris: true,
        suite: true,
      },
      {
        feature: 'Penggajian HR, slip gaji online, PPh 21 & BPJS',
        ats: false,
        hris: true,
        suite: true,
      },
      { feature: 'Penilaian kinerja karyawan', ats: false, hris: 'Add-on', suite: true },
      { feature: 'Dokumen digital & pengumuman perusahaan', ats: false, hris: true, suite: true },
    ],
  },
  {
    group: 'Aplikasi Karyawan (Sigi Mobile)',
    rows: [
      {
        feature: 'Absensi wajah on-device (foto tidak disimpan)',
        ats: false,
        hris: true,
        suite: true,
      },
      { feature: 'Anti-Fake GPS & antrean absen offline', ats: false, hris: true, suite: true },
      { feature: 'Pengajuan mandiri & approval satu ketukan', ats: false, hris: true, suite: true },
      {
        feature: 'Push notifikasi, profil & keamanan biometrik/PIN',
        ats: false,
        hris: true,
        suite: true,
      },
    ],
  },
  {
    group: 'Keamanan & Layanan',
    rows: [
      { feature: 'Layanan onboarding & panduan setup gratis', ats: true, hris: true, suite: true },
      {
        feature: 'Integrasi otomatis pelamar → karyawan aktif',
        ats: false,
        hris: false,
        suite: true,
      },
      {
        feature: 'Diskon volume (>100 karyawan hingga 20%)',
        ats: 'Custom',
        hris: true,
        suite: true,
      },
    ],
  },
]

export const FREE_INCLUDED_SERVICES = [
  {
    title: 'Konsultasi & Sesi Demo',
    desc: 'Tim kami membantu memetakan paket yang paling sesuai dengan alur rekrutmen dan jumlah tim Anda.',
  },
  {
    title: 'Onboarding & Setup Awal',
    desc: 'Pendampingan pengaturan struktur organisasi, template kriteria lowongan, dan kebijakan cuti/shift.',
  },
  {
    title: 'Bantuan Impor Data Awal',
    desc: 'Bantuan menyiapkan template data karyawan dari spreadsheet agar tim siap langsung berjalan.',
  },
  {
    title: 'Pelatihan Tim HR & Atasan',
    desc: 'Sesi singkat penggunaan praktis untuk tim HR, manajer lapangan, dan admin tanpa biaya tambahan.',
  },
] as const

export const STEPS = [
  {
    id: 'problem',
    label: '01 · Problem',
    accent: 'text-accent-orange',
    bgPastel: 'bg-tint-peach border-accent-orange/30',
    ringActive:
      'border-accent-orange bg-tint-peach shadow-[0_18px_48px_-28px_rgba(242,115,59,0.45)]',
    title: 'Tsunami CV & bias format saat lowongan dibuka',
    body: 'HR harus membaca ratusan bundel CV satu per satu. Kandidat berkualitas sering terlewat karena layout kreatif, sementara keyword stuffing justru lolos.',
  },
  {
    id: 'bridge',
    label: '02 · Solusi',
    accent: 'text-accent-deep',
    bgPastel: 'bg-tint-sky border-brand/30',
    ringActive: 'border-brand bg-tint-sky shadow-[0_18px_48px_-28px_rgba(22,104,184,0.45)]',
    title: 'Upload batch CV, skoring otomatis & cek jejak digital',
    body: 'Cukup unggah banyak CV sekaligus di Sigi ATS. Sistem langsung mengurutkan kandidat berdasarkan 9 metrik deterministik dan menandai status persetujuan Background Check.',
  },
  {
    id: 'case',
    label: '03 · Ilustrasi Case Study',
    accent: 'text-ok',
    bgPastel: 'bg-tint-cyan border-ok/35',
    ringActive: 'border-ok bg-tint-cyan shadow-[0_18px_48px_-28px_rgba(26,168,157,0.4)]',
    title: '1 kandidat ditinjau lengkap: skor, alasan & hasil BGC',
    body: 'Pada simulasi 150 CV Customer Service (±7,5 jam bila manual), HR cukup membuka kandidat teratas untuk melihat rincian skor, gap skill, serta hasil verifikasi jejak digital yang wajib ditinjau manusia.',
  },
] as const

export const MARKET_STATS = [
  {
    value: '30%',
    label: 'gaji tahunan karyawan',
    detail: 'Estimasi kerugian rata-rata akibat salah merekrut (bad hire).',
    source: 'US Department of Labor',
  },
  {
    value: '26%',
    label: 'proyek HR Tech gagal',
    detail: 'Disebabkan UI/UX yang rumit sehingga tim enggan memakai sistem.',
    source: 'Survei PwC',
  },
  {
    value: '49%',
    label: 'kandidat menolak tawaran',
    detail: 'Akibat proses rekrutmen lambat dan komunikasi buruk (ghosting).',
    source: 'PwC HR Tech',
  },
  {
    value: 'UU PDP',
    label: 'No. 27 Tahun 2022',
    detail: 'Kewajiban menjaga privasi dan persetujuan data pribadi kandidat.',
    source: 'Regulasi Republik Indonesia',
  },
] as const

export const HRIS_PRICING_PLANS = [
  {
    name: 'Basic',
    monthlyPerEmployee: 11900,
    highlight: false,
    desc: 'Untuk tim yang ingin lepas dari spreadsheet dan mesin absensi manual.',
    features: [
      'Database karyawan terpusat',
      'Absensi online, wajah & GPS offline',
      'Shift & jadwal kerja',
      'Pengajuan cuti & lembur',
      'Pengumuman perusahaan',
    ],
  },
  {
    name: 'Essential',
    monthlyPerEmployee: 19900,
    highlight: true,
    desc: 'Paket paling populer untuk operasional HR harian yang rapi dan terotomasi.',
    features: [
      'Semua fitur paket Basic',
      'Approval berjenjang atasan & HR',
      'Slip gaji online & ringkasan PPh 21 / BPJS',
      'Dokumen digital karyawan',
      'Akses penuh Aplikasi Mobile Sigi',
    ],
  },
  {
    name: 'Suite (HRIS + Rekrutmen AI)',
    monthlyPerEmployee: 25000,
    highlight: false,
    desc: 'Ekosistem lengkap dari rekrutmen kandidat hingga pengelolaan karyawan aktif.',
    features: [
      'Semua fitur paket Essential',
      'Modul penilaian kinerja karyawan',
      'Bundling kuota Resume Screening & BGC',
      'Alur 1-ekosistem: Kandidat → Karyawan',
      'Prioritas onboarding & pendampingan',
    ],
  },
] as const

export const HOME_FAQS = [
  {
    q: 'Apakah perusahaan harus langsung mengganti sistem HRIS lama?',
    a: 'Tidak. Sigi dirancang dengan pendekatan tanpa migrasi paksa (zero rip-and-replace). Anda dapat mulai dari modul Rekrutmen AI (Resume Screening & Background Check) atau Absensi Mobile saja, lalu menyambungkan ke Core HRIS ketika tim sudah siap.',
  },
  {
    q: 'Mengapa harga Rekrutmen AI memakai kuota CV, bukan per lowongan?',
    a: 'Agar adil untuk semua jenis posisi. Lowongan spesialis kadang hanya menerima 10 CV, sedangkan posisi Customer Service bisa menerima 1.000 CV. Dengan kuota CV bulanan gabungan (unlimited lowongan aktif), Anda membayar sesuai kandidat yang benar-benar diproses — dan CV duplikat atau file rusak tidak memotong kuota.',
  },
  {
    q: 'Apakah Background Check & analisis sentimen legal menurut UU PDP?',
    a: 'Proses Background Check di Sigi dirancang berbasis persetujuan kandidat (consent link UU PDP No. 27 Tahun 2022). Temuan kata kunci hanya berfungsi sebagai indikasi awal dan wajib diverifikasi oleh manusia (HR), bukan menjadi penolakan otomatis.',
  },
  {
    q: 'Bagaimana keamanan data 10–20 CV selama Pilot Gratis?',
    a: 'Sebelum mengirimkan CV uji, kedua pihak dapat menandatangani perjanjian Mutual NDA & DPA sederhana. Jika setelah pilot perusahaan memutuskan tidak berlangganan, seluruh data CV uji akan dihapus permanen (hard delete).',
  },
  {
    q: 'Apakah Sigi mencakup modul akuntansi atau ERP finance penuh?',
    a: 'Tidak. Sigi fokus pada kebutuhan HR: Rekrutmen (ATS & Background Check), operasional HRIS harian, slip gaji HR (ringkasan PPh 21 & BPJS), dan aplikasi mobile karyawan — agar antarmuka tetap sederhana bagi tim HR non-IT.',
  },
  {
    q: 'Bagaimana cara mencoba Pilot Gratis 10–20 CV?',
    a: 'Cukup klik tombol Jadwalkan Demo & Pilot Gratis atau hubungi WhatsApp kami. Setelah sesi singkat 20 menit untuk memahami kriteria lowongan, Anda dapat mengirimkan 10–20 CV uji untuk melihat laporan skor dan rekomendasinya.',
  },
] as const

export const PRIVACY_SECTIONS = [
  {
    heading: '1. Data yang Diproses per Produk',
    body: '- Sigi ATS: dokumen CV/resume, identitas kontak pelamar, riwayat pendidikan & pekerjaan, skor evaluasi berbasis kriteria lowongan, serta catatan persetujuan ( consent) dan temuan indikatif Background Check dari sumber publik.\n- Sigi HR: database profil karyawan, jadwal shift, riwayat cuti, lembur, dinas luar/WFH, dokumen kepegawaian digital, data penilaian kinerja, serta komponen slip gaji dan ringkasan PPh 21 / BPJS.\n- Sigi Mobile: lokasi kerja saat check-in/check-out (validasi radius kantor), verifikasi kehadiran wajah secara lokal di perangkat (foto wajah tidak disimpan), serta riwayat pengajuan dan persetujuan.',
  },
  {
    heading: '2. Persetujuan Kandidat & Verifikasi Manusia',
    body: 'Pada Sigi ATS, pemeriksaan jejak digital kandidat hanya dirancang berjalan setelah kandidat menyetujui tautan persetujuan resmi. Seluruh skor screening maupun temuan Background Check bersifat pendukung keputusan dan wajib ditinjau oleh manusia (tim HR).',
  },
  {
    heading: '3. Keamanan Akses & Pemrosesan Lokal',
    body: 'Akses ke data kandidat dan karyawan dibatasi menggunakan hak akses berbasis peran (HR, atasan, dan karyawan). Pada Sigi Mobile, verifikasi wajah diproses langsung di perangkat pengguna dan aplikasi mendukung kunci biometrik (Face ID / sidik jari) maupun PIN.',
  },
  {
    heading: '4. Retensi, Masa Uji Coba & Penghapusan Data',
    body: 'Untuk masa demo atau uji coba ekosistem, perusahaan dapat meminta perjanjian kerahasiaan & pemrosesan data (NDA / DPA). Jika setelah masa uji coba perusahaan memutuskan tidak berlangganan, seluruh dokumen uji dapat dihapus secara permanen (hard delete) atas permintaan tertulis.',
  },
  {
    heading: '5. Hak Subjek Data & Kontak Privasi',
    body: 'Kandidat maupun karyawan berhak mengajukan permintaan akses, perbaikan, atau penghapusan data pribadi melalui perusahaan pengguna sebagai pengendali data, atau menghubungi tim kami di halo@sigihr.tech dan WhatsApp +62 857-1437-1106.',
  },
]

export const TERMS_SECTIONS = [
  {
    heading: '1. Cakupan Layanan & Masa Uji Coba',
    body: 'Pengguna dapat mencoba ekosistem Sigi ATS, Sigi HR, dan Sigi Mobile secara terpisah maupun dalam paket Sigi Suite sesuai jadwal demo dan ketentuan uji coba yang disepakati bersama tim Sigi.',
  },
  {
    heading: '2. Kewenangan & Legalitas Data',
    body: 'Perusahaan pengguna bertanggung jawab memastikan bahwa setiap dokumen CV kandidat, data karyawan, maupun permintaan Background Check diunggah dan diproses atas dasar kewenangan serta persetujuan yang sah sesuai peraturan perundang-undangan yang berlaku di Indonesia.',
  },
  {
    heading: '3. Keputusan Rekrutmen & Operasional HR',
    body: 'Skor resume, penanda risiko, hasil Background Check di Sigi ATS, serta ringkasan kehadiran/penggajian di Sigi HR dan Sigi Mobile berfungsi sebagai alat bantu keputusan. Keputusan akhir ketenagakerjaan sepenuhnya menjadi tanggung jawab manajemen perusahaan pengguna.',
  },
  {
    heading: '4. Kalkulator HR Gratis',
    body: 'Seluruh kalkulator pada halaman /tools disediakan sebagai estimasi awal berbasis rumus umum dan acuan regulasi ketenagakerjaan Indonesia, bukan sebagai nasihat hukum atau pajak resmi.',
  },
  {
    heading: '5. Langganan, Diskon Volume & Perubahan Ketentuan',
    body: 'Tarif berlangganan, kuota CV, ketentuan diskon volume di atas 100 karyawan, dan syarat pembayaran diatur secara rinci dalam penawaran resmi (Order Form / perjanjian kerja sama) saat perusahaan beralih ke paket berbayar.',
  },
  {
    heading: '6. Kontak Resmi',
    body: 'Pertanyaan mengenai syarat dan ketentuan ini dapat dikirim melalui halo@sigihr.tech atau WhatsApp +62 857-1437-1106.',
  },
]
