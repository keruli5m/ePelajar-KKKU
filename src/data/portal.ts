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
  // Hubungan melalui Telegram sahaja (tiada nombor telefon peribadi didedahkan)
  telegramHep: 'https://t.me/khairulxnwar',
  telegramRumahSewa: 'https://t.me/anasharunace',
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
  { id: 'khairul', nama: 'En. Khairulanwar bin Harun', jawatan: 'Pegawai Pembangunan Pelajar / Bantuan Zakat', unit: 'Unit Pembangunan Pelajar', telegram: 'khairulxnwar', jenis: 'HEP' },
  { id: 'faezah', nama: 'Pn. Faezah binti Dol', jawatan: 'Penyelaras Pembangunan Pelajar / JPP', unit: 'Unit Pembangunan Pelajar', telegram: 'FaezaDol', jenis: 'HEP' },
  { id: 'atiqah', nama: 'Pn. Nurul Atiqah binti Mohamad', jawatan: 'Penyelaras Sukan & Insurans', unit: 'Unit Pembangunan Pelajar', telegram: 'tqamohd', jenis: 'PENYELARAS' },
  { id: 'anas', nama: 'En. Anas bin Harun', jawatan: 'Penyelaras Disiplin / Rumah Sewa', unit: 'Unit Pembangunan Pelajar', telegram: 'anasharunace', jenis: 'PENYELARAS' },
  { id: 'norsyariza', nama: 'Pn. Norsyariza Hanim binti Mohd Sabri', jawatan: 'Penyelaras Bantuan Kewangan Pelajar KK / OKU', unit: 'Unit Pembangunan Pelajar', telegram: 'Shanemsabri', jenis: 'PENYELARAS' },
  { id: 'suriati', nama: 'Pn. Suriati binti Ahmad Suhaimi', jawatan: 'Penyelaras Bakat Seni / BRiSK', unit: 'Unit Pembangunan Pelajar', telegram: 'suriati87', jenis: 'PENYELARAS' },
  { id: 'ydp', nama: "Nur Il'lia Marissa binti Nor Redzuan", jawatan: 'Yang Di-Pertua JPP', unit: 'JPP 2024/2025', telegram: 'iliamarisaa', jenis: 'JPP' },
  { id: 'nydp', nama: 'Irdinia Batrisya binti Che Hussin', jawatan: 'Naib Yang Di-Pertua JPP', unit: 'JPP 2024/2025', telegram: 'luvlydyna', jenis: 'JPP' },
];

export const stafById = (id: string) => DIREKTORI.find((s) => s.id === id);

// ---------------------------------------------------------------- Borang
export type KategoriBorang = 'Akademik' | 'Bantuan' | 'Aktiviti' | 'Pentadbiran' | 'Kemudahan' | 'Aduan' | 'Panduan';

export interface Borang {
  id: string;
  tajuk: string;
  keterangan: string;
  kategori: KategoriBorang;
  url: string;
  jenis: 'gform' | 'telegram' | 'dalaman' | 'pdf';
}

export const BORANG: Borang[] = [
  { id: 'surat-pengesahan', tajuk: 'Surat Pengesahan Pelajar', keterangan: 'Mohon dalam talian — selepas diluluskan HEP, muat turun surat rasmi (PDF) dengan kod QR semakan.', kategori: 'Akademik', url: '#/surat-pengesahan', jenis: 'dalaman' },
  { id: 'bantuan-zakat', tajuk: 'Bantuan Zakat Pelajar', keterangan: 'Permohonan bantuan zakat khusus untuk pelajar muslim yang layak. Isi terus dalam portal.', kategori: 'Bantuan', url: '#/borang/zakat', jenis: 'dalaman' },
  { id: 'pelepasan-kuliah', tajuk: 'Borang Pelepasan Kuliah', keterangan: 'Rekod ketidakhadiran rasmi bagi pelajar yang mewakili kolej dalam aktiviti luar. Boleh lampirkan surat jemputan.', kategori: 'Aktiviti', url: '#/borang/pelepasan-kuliah', jenis: 'dalaman' },
  { id: 'kad-matrik', tajuk: 'Permohonan Kad Matrik (Gantian)', keterangan: 'Cetakan semula kad matrik yang hilang, rosak atau dicuri (bayaran RM35/kad).', kategori: 'Pentadbiran', url: '#/borang/kad-matrik', jenis: 'dalaman' },
  { id: 'rumah-sewa', tajuk: 'Permohonan Rumah Sewa', keterangan: 'Mohon menduduki rumah sewa seliaan kolej melalui En. Anas.', kategori: 'Kemudahan', url: PAUTAN.telegramRumahSewa, jenis: 'telegram' },
  { id: 'buku-panduan', tajuk: 'Buku Panduan & Peraturan Am Pelajar', keterangan: 'Edisi Kedua 2026 (JPPKK) — peraturan pakaian, kehadiran, kenderaan, tatatertib Akta 174 dan lain-lain. PDF 1.9 MB.', kategori: 'Panduan', url: '/dokumen/buku-panduan-peraturan-am-pelajar-edisi-2.pdf', jenis: 'pdf' },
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
  stafNota?: Record<string, string>; // urusan khusus pegawai dalam topik ini
  pautan?: { label: string; url: string }[];
}

export const TOPIK: Topik[] = [
  {
    id: 'bantuan-kewangan',
    tajuk: 'Bantuan Kewangan & Zakat',
    ringkas: 'Bantuan zakat & kewangan pelajar',
    ikon: 'HandCoins',
    pengenalan: 'Bantuan Zakat Pelajar dimohon terus dalam portal ini dan diuruskan oleh En. Khairulanwar. Bagi Bantuan Kewangan Pelajar Kolej Komuniti dan bantuan OKU, hubungi Pn. Norsyariza Hanim.',
    langkah: [
      'Bantuan Zakat: isi Borang Bantuan Zakat Pelajar dalam portal ini.',
      'Simpan pautan semakan status yang diberi selepas menghantar.',
      'Pertanyaan zakat: hubungi En. Khairulanwar melalui Telegram.',
      'Bantuan Kewangan Pelajar Kolej Komuniti / OKU: hubungi Pn. Norsyariza Hanim melalui Telegram.',
    ],
    borang: ['bantuan-zakat'],
    staf: ['khairul', 'norsyariza'],
    stafNota: { khairul: 'Bantuan Zakat', norsyariza: 'Bantuan Kewangan Pelajar KK & OKU' },
  },
  {
    id: 'kaunseling',
    tajuk: 'Kaunseling & Kesejahteraan',
    ringkas: 'Sesi bimbingan bersama kaunselor',
    ikon: 'HeartHandshake',
    pengenalan: 'Dapatkan bimbingan dan khidmat nasihat profesional untuk kesejahteraan diri. Sesi kaunseling boleh ditempah dengan menghantar mesej Telegram kepada Pegawai Pembangunan Pelajar.',
    langkah: ['Tekan butang "Janji Temu via Telegram".', 'Hantar mesej dengan nama, kelas dan tujuan sesi kaunseling.', 'Tunggu pengesahan tarikh dan masa sesi.'],
    staf: ['khairul'],
    pautan: [{ label: 'Janji Temu via Telegram', url: PAUTAN.telegramHep }],
  },
  {
    id: 'rumah-sewa',
    tajuk: 'Rumah Sewa Pelajar',
    ringkas: 'Penginapan seliaan kolej',
    ikon: 'House',
    pengenalan: 'Kolej menyelia rumah sewa untuk pelajar. Permohonan untuk menduduki rumah sewa dibuat terus kepada Penyelaras Rumah Sewa.',
    langkah: ['Hantar mesej Telegram kepada En. Anas melalui butang di bawah.', 'Nyatakan nama, kelas dan keperluan penginapan anda.', 'Ikut arahan penyelaras untuk proses seterusnya.'],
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
    pengenalan: 'Pelajar OKU boleh mendapatkan sokongan dan maklumat bantuan OKU melalui Pn. Norsyariza Hanim (Penyelaras Bantuan Kewangan Pelajar KK / OKU).',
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
    langkah: ['Isi Borang Permohonan Kad Matrik (Gantian) dalam portal ini.', 'Semak status permohonan melalui pautan yang diberi.', 'Bayaran cetakan semula ialah RM35/kad — ikut arahan HEP untuk bayaran & pengambilan kad.'],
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
