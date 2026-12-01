// Kandungan portal ePelajar KK Kulim.
// Semua maklumat di sini dipindahkan daripada modul lama (Bantuan, Borang,
// Direktori, Dashboard & App.tsx). Kemas kini di sini sahaja bila ada perubahan.

export const KOLEJ = {
  nama: 'Kolej Komuniti Kulim',
  singkatan: 'KK Kulim',
  unit: 'Unit Pembangunan Pelajar (HEP)',
  negeri: 'Kulim, Kedah',
  emel: 'khairulanwar@kkkulim.edu.my',
};

export const PAUTAN = {
  ccms: 'https://app.mypolycc.edu.my/ccms/',
  aduan: 'https://forms.gle/JvS8ZPcraV7DzScP6',
  whatsappHep:
    'https://wa.me/601112730758?text=Salam/Hi%20En.%20Khairul,%20saya%20[Nama%20Anda],%20[Kelas%20Anda].%0ATujuan:',
  whatsappKaunseling:
    'https://wa.me/601112730758?text=Salam/Hi%20En.%20Khairul,%20saya%20nak%20mohon%20sesi%20kaunseling%20bersama%20kaunselor.%0ANama:%0AKelas:%0ATujuan%20sesi%20kaunseling:',
  whatsappRumahSewa:
    'https://wa.me/60125833368?text=Salam%20En.%20Anas%2C%20saya%20nak%20mohon%20rumah%20sewa.',
};

// ---------------------------------------------------------------- Direktori
export type JenisStaf = 'HEP' | 'PENYELARAS' | 'JPP';

export interface Staf {
  id: string;
  nama: string;
  jawatan: string;
  unit: string;
  telegram: string;
  jenis: JenisStaf;
}

export const DIREKTORI: Staf[] = [
  { id: 'khairul', nama: 'En. Khairulanwar bin Harun', jawatan: 'Pegawai Pembangunan Pelajar', unit: 'Unit Pembangunan Pelajar', telegram: 'khairulxnwar', jenis: 'HEP' },
  { id: 'faezah', nama: 'Pn. Faezah binti Dol', jawatan: 'Penyelaras Pembangunan Pelajar / JPP', unit: 'Unit Pembangunan Pelajar', telegram: 'FaezaDol', jenis: 'HEP' },
  { id: 'atiqah', nama: 'Pn. Nurul Atiqah binti Mohamad', jawatan: 'Penyelaras Sukan & Insurans', unit: 'Unit Pembangunan Pelajar', telegram: 'tqamohd', jenis: 'PENYELARAS' },
  { id: 'anas', nama: 'En. Anas bin Harun', jawatan: 'Penyelaras Disiplin / Rumah Sewa', unit: 'Unit Pembangunan Pelajar', telegram: 'anasharunace', jenis: 'PENYELARAS' },
  { id: 'norsyariza', nama: 'Pn. Norsyariza Hanim binti Mohd Sabri', jawatan: 'Penyelaras Bantuan Kewangan / OKU', unit: 'Unit Pembangunan Pelajar', telegram: 'Shanemsabri', jenis: 'PENYELARAS' },
  { id: 'suriati', nama: 'Pn. Suriati binti Ahmad Suhaimi', jawatan: 'Penyelaras Bakat Seni / BRiSK', unit: 'Unit Pembangunan Pelajar', telegram: 'suriati87', jenis: 'PENYELARAS' },
  { id: 'ydp', nama: "Nur Il'lia Marissa binti Nor Redzuan", jawatan: 'Yang Di-Pertua JPP', unit: 'JPP 2024/2025', telegram: 'iliamarisaa', jenis: 'JPP' },
  { id: 'nydp', nama: 'Irdinia Batrisya binti Che Hussin', jawatan: 'Naib Yang Di-Pertua JPP', unit: 'JPP 2024/2025', telegram: 'luvlydyna', jenis: 'JPP' },
];

export const stafById = (id: string) => DIREKTORI.find((s) => s.id === id);

// ---------------------------------------------------------------- Borang
export type KategoriBorang = 'Akademik' | 'Bantuan' | 'Aktiviti' | 'Pentadbiran' | 'Kemudahan' | 'Aduan';

export interface Borang {
  id: string;
  tajuk: string;
  keterangan: string;
  kategori: KategoriBorang;
  url: string;
  jenis: 'gform' | 'whatsapp' | 'dalaman';
}

export const BORANG: Borang[] = [
  { id: 'surat-pengesahan', tajuk: 'Surat Pengesahan Pelajar', keterangan: 'Mohon dalam talian — selepas diluluskan HEP, muat turun surat rasmi (PDF) dengan kod QR semakan.', kategori: 'Akademik', url: '#/surat-pengesahan', jenis: 'dalaman' },
  { id: 'bantuan-zakat', tajuk: 'Bantuan Zakat Pelajar', keterangan: 'Permohonan bantuan zakat khusus untuk pelajar yang layak.', kategori: 'Bantuan', url: 'https://forms.gle/YN6XGM4xp614EbUb7', jenis: 'gform' },
  { id: 'pelepasan-kuliah', tajuk: 'Borang Pelepasan Kuliah', keterangan: 'Bagi pelajar yang mewakili kolej dalam aktiviti luar atau tugasan rasmi.', kategori: 'Aktiviti', url: 'https://forms.gle/juqcVop6KvBfwz2Y8', jenis: 'gform' },
  { id: 'kad-matrik', tajuk: 'Permohonan Kad Matrik (Gantian)', keterangan: 'Gantian kad matrik yang hilang, rosak atau permohonan baharu.', kategori: 'Pentadbiran', url: 'https://forms.gle/18fnyaiUer3mtasp6', jenis: 'gform' },
  { id: 'rumah-sewa', tajuk: 'Permohonan Rumah Sewa', keterangan: 'Mohon menduduki rumah sewa seliaan kolej melalui En. Anas.', kategori: 'Kemudahan', url: PAUTAN.whatsappRumahSewa, jenis: 'whatsapp' },
  { id: 'aduan', tajuk: 'Borang Aduan Rasmi', keterangan: 'Salurkan aduan fasiliti atau akademik untuk tindakan segera.', kategori: 'Aduan', url: PAUTAN.aduan, jenis: 'gform' },
];

export const borangById = (id: string) => BORANG.find((b) => b.id === id)!;

// ---------------------------------------------------------------- Hebahan & aktiviti
export interface Hebahan {
  id: string;
  tajuk: string;
  tarikh: string;
  kategori: string;
  kandungan?: string;
}

export interface Aktiviti {
  id: string;
  tajuk: string;
  tarikh: string;
  masa: string;
  lokasi: string;
  keterangan: string;
}

export const HEBAHAN_TETAP: Hebahan[] = [
  {
    id: 'pinned-ann-1',
    tajuk: 'Program TW1ST untuk Pelajar Semester 1',
    tarikh: '20 Ogos 2026 (Khamis)',
    kategori: 'PROGRAM',
    kandungan:
      'Program TW1ST (Together We Strive Towards Success) bagi pendedahan awal dan orientasi akademik pelajar baharu.\n\n• Tarikh: 20 Ogos 2026 (Khamis)\n• Waktu: 8.00 pagi hingga 1.00 tengah hari\n• Lokasi: Akan dimaklumkan\n• Sasaran: Pelajar Semester 1 sahaja',
  },
  {
    id: 'pinned-ann-2',
    tajuk: 'Ceramah Maulidur Rasul',
    tarikh: '20 Ogos 2026 (Khamis)',
    kategori: 'KEROHANIAN',
    kandungan:
      'Ceramah Maulidur Rasul sempena memperingati keputeraan Nabi Muhammad SAW bagi menyemai nilai sahsiah dan rohani pelajar.\n\n• Tarikh: 20 Ogos 2026 (Khamis)\n• Waktu: Jam 2.00 petang\n• Lokasi: Akan dimaklumkan\n• Sasaran: Semua pelajar beragama Islam sahaja',
  },
  {
    id: 'pinned-ann-3',
    tajuk: 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 x Akademi Kenegaraan Negara',
    tarikh: '24 - 26 Ogos 2026',
    kategori: 'KEM SISWA',
    kandungan:
      'Kem Minggu Transformasi Siswa Sesi I 2026/2027 anjuran bersama Akademi Kenegaraan Malaysia bagi memupuk jati diri, daya kepimpinan, dan semangat patriotisme siswa.\n\n• Tarikh: 24 hingga 26 Ogos 2026\n• Waktu: Akan dimaklumkan\n• Lokasi: Akan dimaklumkan\n• Sasaran: Pelajar Semester 1 sahaja',
  },
];

export const AKTIVITI_TETAP: Aktiviti[] = [
  {
    id: 'pinned-act-1',
    tajuk: 'Program TW1ST untuk Pelajar Semester 1',
    tarikh: '20 Ogos 2026 (Khamis)',
    masa: '8.00 pagi - 1.00 tengah hari',
    lokasi: 'Akan dimaklumkan',
    keterangan: 'Program TW1ST (Together We Strive Towards Success) memberi bimbingan dan pendedahan awal pengajian kepada pelajar baharu Semester 1. Sasaran: Pelajar Semester 1 sahaja.',
  },
  {
    id: 'pinned-act-2',
    tajuk: 'Ceramah Maulidur Rasul',
    tarikh: '20 Ogos 2026 (Khamis)',
    masa: '2.00 petang',
    lokasi: 'Akan dimaklumkan',
    keterangan: 'Ceramah Maulidur Rasul sempena sambutan Maulidur Rasul peringkat kolej bagi memantapkan sahsiah dan kefahaman ibadah. Sasaran: Semua pelajar beragama Islam sahaja.',
  },
  {
    id: 'pinned-act-3',
    tajuk: 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 x Akademi Kenegaraan Negara',
    tarikh: '24 - 26 Ogos 2026',
    masa: 'Akan dimaklumkan',
    lokasi: 'Akan dimaklumkan',
    keterangan: 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 dengan kerjasama Akademi Kenegaraan Malaysia bagi memupuk jati diri, disiplin dan kepimpinan mahasiswa baharu. Sasaran: Pelajar Semester 1 sahaja.',
  },
];

export const TARIKH_PENTING = [
  { label: 'Pendaftaran Pelajar Baharu / Minggu Transformasi Siswa', tarikh: '22–28 November 2026' },
  { label: 'Mula Kuliah Sesi II', tarikh: '29 November 2026' },
  { label: 'Cuti Pertengahan Semester', tarikh: '7–13 Februari 2027' },
  { label: 'Cuti Perayaan (Hari Raya Aidilfitri)', tarikh: '7–13 Mac 2027' },
  { label: 'Minggu Ulang Kaji', tarikh: '21–27 Mac 2027' },
  { label: 'Peperiksaan Akhir Semester', tarikh: '28 Mac–17 April 2027' },
  { label: 'Papar Keputusan Rasmi', tarikh: '2–8 Mei 2027' },
  { label: 'Cuti Akhir Semester', tarikh: '18 April–12 Jun 2027' },
];

// Google Sheets terbitan (sumber hebahan & aktiviti yang dikemas kini staf)
export const SHEET_BASE =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vSPWN-2m2uVb53ty4YaUJFCgBq5vzi1zBmXvREspuWlan3FudxTjxP1DvqcNSytiGN30baD-v2t8qzn/pub';
export const SHEET_GID = { hebahan: '0', aktiviti: '513107008' } as const;

// ---------------------------------------------------------------- Hab Informasi
export interface Topik {
  id: string;
  tajuk: string;
  ringkas: string;
  ikon: string; // nama ikon lucide (lihat components/Ikon.tsx)
  pengenalan: string;
  langkah: string[];
  borang?: string[]; // id borang
  staf?: string[]; // id staf
  pautan?: { label: string; url: string }[];
}

export const TOPIK: Topik[] = [
  {
    id: 'bantuan-kewangan',
    tajuk: 'Bantuan Kewangan & Zakat',
    ringkas: 'Bantuan zakat & kewangan pelajar',
    ikon: 'HandCoins',
    pengenalan: 'Pelajar yang memerlukan bantuan kewangan boleh memohon Bantuan Zakat Pelajar. Permohonan disemak oleh Penyelaras Bantuan Kewangan.',
    langkah: ['Isi Borang Bantuan Zakat Pelajar secara dalam talian.', 'Pastikan maklumat peribadi dan kelas diisi dengan tepat.', 'Hubungi penyelaras melalui Telegram jika ada pertanyaan tentang status permohonan.'],
    borang: ['bantuan-zakat'],
    staf: ['norsyariza'],
  },
  {
    id: 'kaunseling',
    tajuk: 'Kaunseling & Kesejahteraan',
    ringkas: 'Sesi bimbingan bersama kaunselor',
    ikon: 'HeartHandshake',
    pengenalan: 'Dapatkan bimbingan dan khidmat nasihat profesional untuk kesejahteraan diri. Sesi kaunseling boleh ditempah melalui WhatsApp HEP.',
    langkah: ['Tekan butang "Janji Temu WhatsApp".', 'Isikan nama, kelas dan tujuan sesi dalam mesej yang telah disediakan.', 'Tunggu pengesahan tarikh dan masa sesi.'],
    staf: ['khairul'],
    pautan: [{ label: 'Janji Temu WhatsApp', url: PAUTAN.whatsappKaunseling }],
  },
  {
    id: 'rumah-sewa',
    tajuk: 'Rumah Sewa Pelajar',
    ringkas: 'Penginapan seliaan kolej',
    ikon: 'House',
    pengenalan: 'Kolej menyelia rumah sewa untuk pelajar. Permohonan untuk menduduki rumah sewa dibuat terus kepada Penyelaras Rumah Sewa.',
    langkah: ['Hantar mesej WhatsApp kepada En. Anas melalui butang di bawah.', 'Nyatakan nama, kelas dan keperluan penginapan anda.', 'Ikut arahan penyelaras untuk proses seterusnya.'],
    borang: ['rumah-sewa'],
    staf: ['anas'],
  },
  {
    id: 'disiplin',
    tajuk: 'Disiplin & Sahsiah',
    ringkas: 'Tatatertib & aduan disiplin',
    ikon: 'Scale',
    pengenalan: 'Urusan disiplin pelajar diselia oleh Penyelaras Disiplin. Sebarang aduan berkaitan salah laku atau keselamatan boleh disalurkan melalui Borang Aduan Rasmi.',
    langkah: ['Salurkan aduan melalui Borang Aduan Rasmi.', 'Untuk perkara segera, hubungi Penyelaras Disiplin melalui Telegram.'],
    borang: ['aduan'],
    staf: ['anas'],
  },
  {
    id: 'sukan-insurans',
    tajuk: 'Sukan & Insurans',
    ringkas: 'Aktiviti sukan & perlindungan pelajar',
    ikon: 'Trophy',
    pengenalan: 'Pertanyaan berkaitan aktiviti sukan, penyertaan pertandingan dan insurans pelajar boleh diajukan kepada Penyelaras Sukan & Insurans.',
    langkah: ['Hubungi penyelaras melalui Telegram untuk maklumat terkini.', 'Jika mewakili kolej, mohon Borang Pelepasan Kuliah.'],
    borang: ['pelepasan-kuliah'],
    staf: ['atiqah'],
  },
  {
    id: 'oku',
    tajuk: 'Pelajar OKU',
    ringkas: 'Sokongan pelajar berkeperluan khas',
    ikon: 'Accessibility',
    pengenalan: 'Pelajar OKU boleh mendapatkan sokongan dan maklumat bantuan melalui Penyelaras Bantuan Kewangan / OKU.',
    langkah: ['Hubungi penyelaras melalui Telegram.', 'Maklumkan keperluan sokongan anda.'],
    staf: ['norsyariza'],
  },
  {
    id: 'bakat-seni',
    tajuk: 'Bakat Seni & BRiSK',
    ringkas: 'Kebudayaan & bakat seni pelajar',
    ikon: 'Palette',
    pengenalan: 'Pelajar yang berminat dalam aktiviti kebudayaan dan bakat seni, termasuk BRiSK, boleh berhubung dengan Penyelaras Bakat Seni.',
    langkah: ['Hubungi penyelaras melalui Telegram untuk menyertai aktiviti.', 'Pantau senarai Aktiviti & Program untuk program terkini.'],
    staf: ['suriati'],
    pautan: [{ label: 'Lihat Aktiviti', url: '#/aktiviti' }],
  },
  {
    id: 'jpp',
    tajuk: 'Jawatankuasa Perwakilan Pelajar (JPP)',
    ringkas: 'Suara & kepimpinan pelajar',
    ikon: 'Users',
    pengenalan: 'JPP mewakili suara pelajar Kolej Komuniti Kulim. Hubungi pimpinan JPP atau penyelaras untuk cadangan dan penyertaan program.',
    langkah: ['Hubungi YDP / NYDP JPP melalui Telegram.', 'Untuk urusan rasmi, hubungi Penyelaras JPP.'],
    staf: ['faezah', 'ydp', 'nydp'],
  },
  {
    id: 'surat-pengesahan',
    tajuk: 'Surat Pengesahan Pelajar',
    ringkas: 'Surat rasmi status pelajar',
    ikon: 'FileBadge',
    pengenalan: 'Surat pengesahan pelajar diperlukan untuk urusan luar seperti permohonan bantuan, bank atau majikan. Permohonan dibuat dalam talian dan surat rasmi (PDF) boleh dimuat turun sebaik sahaja diluluskan.',
    langkah: ['Isi borang permohonan surat pengesahan dalam portal ini.', 'Simpan pautan semakan status yang diberi selepas menghantar.', 'Staf HEP menyemak dan meluluskan permohonan.', 'Muat turun surat PDF dari pautan yang sama — surat mempunyai kod QR untuk semakan kesahihan.'],
    borang: ['surat-pengesahan'],
    staf: ['khairul'],
  },
  {
    id: 'kad-matrik',
    tajuk: 'Kad Matrik',
    ringkas: 'Gantian kad hilang / rosak',
    ikon: 'IdCard',
    pengenalan: 'Kad matrik yang hilang atau rosak boleh digantikan melalui borang permohonan dalam talian.',
    langkah: ['Isi Borang Permohonan Kad Matrik (Gantian).', 'Ikut arahan HEP untuk pengambilan kad.'],
    borang: ['kad-matrik'],
    staf: ['khairul'],
  },
  {
    id: 'peperiksaan',
    tajuk: 'Keputusan Peperiksaan (CCMS)',
    ringkas: 'Slip keputusan & HPNM',
    ikon: 'GraduationCap',
    pengenalan: 'Keputusan peperiksaan akhir dan HPNM bagi setiap semester boleh disemak melalui sistem CCMS.',
    langkah: ['Log masuk ke CCMS menggunakan akaun pelajar.', 'Pilih menu keputusan peperiksaan.', 'Guna Kalkulator HPNM portal ini untuk membuat anggaran sendiri.'],
    pautan: [
      { label: 'Buka CCMS', url: PAUTAN.ccms },
      { label: 'Kalkulator HPNM', url: '#/kalkulator' },
    ],
  },
  {
    id: 'aduan',
    tajuk: 'Aduan Fasiliti & Akademik',
    ringkas: 'Saluran aduan rasmi',
    ikon: 'Megaphone',
    pengenalan: 'Mempunyai masalah fasiliti atau akademik? Suarakan aduan secara rasmi untuk tindakan segera.',
    langkah: ['Isi Borang Aduan Rasmi dengan butiran lengkap.', 'Sertakan lokasi, tarikh dan gambar jika berkaitan.'],
    borang: ['aduan'],
    staf: ['khairul'],
  },
];
