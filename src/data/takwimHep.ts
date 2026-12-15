// Takwim Unit Pembangunan Pelajar — Sesi II 2026/2027 (draf, tertakluk kepada perubahan)
// Rujukan: Takwim PdP Kolej Komuniti Kulim Sesi II 2026/2027 (disahkan 17/11/2026) & cuti umum Negeri Kedah 2027.

export type JenisTakwimHep = 'aktiviti' | 'cuti' | 'akademik';

export interface ItemTakwimHep {
  mula: string; // YYYY-MM-DD
  tamat?: string; // YYYY-MM-DD (jika lebih sehari)
  tarikh: string; // paparan, seperti dalam dokumen
  aktiviti: string;
  jenis: JenisTakwimHep;
  catatan: string; // minggu kuliah / fasa semester
}

export const SESI_TAKWIM_HEP = 'Sesi II 2026/2027';

export const LABEL_JENIS_HEP: Record<JenisTakwimHep, string> = {
  aktiviti: 'Aktiviti HEP',
  cuti: 'Cuti Umum (Kedah)',
  akademik: 'Kalendar Akademik',
};

export const TAKWIM_HEP: ItemTakwimHep[] = [
  { mula: '2026-11-22', tamat: '2026-11-26', tarikh: '22 – 26 November (Ahad – Khamis)', aktiviti: 'Pendaftaran Pelajar Baharu & Minggu Transformasi Siswa (MTS) Sesi II 2026/2027', jenis: 'aktiviti', catatan: 'Minggu Pendaftaran / MTS' },
  { mula: '2026-12-03', tarikh: '3 Disember (Khamis)', aktiviti: 'Perhimpunan Pelajar Bil. 01 Sesi II 2026/2027 (2.00 – 4.00 ptg, Bilik Persidangan)', jenis: 'aktiviti', catatan: 'Kuliah W1 – W5' },
  { mula: '2026-12-23', tarikh: '23 Disember (Rabu)', aktiviti: 'Lawatan & Pemeriksaan Rumah Sewa Pelajar Baharu', jenis: 'aktiviti', catatan: 'Kuliah W1 – W5' },
  { mula: '2026-12-25', tarikh: '25 Disember (Jumaat)', aktiviti: 'Hari Krismas', jenis: 'cuti', catatan: 'Kuliah W1 – W5' },
  { mula: '2026-12-27', tarikh: '27 Disember (Ahad)', aktiviti: 'Cuti Ganti Hari Krismas', jenis: 'cuti', catatan: 'Kuliah W1 – W5' },
  { mula: '2027-01-06', tarikh: '6 Januari (Rabu)', aktiviti: 'Israk dan Mikraj', jenis: 'cuti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-01-11', tarikh: '11 Januari (Isnin)', aktiviti: 'Perhimpunan Pelajar Bil. 02 Sesi II 2026/2027 & Manifesto Calon Pilihanraya Kampus 2027', jenis: 'aktiviti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-01-13', tarikh: '13 Januari (Rabu)', aktiviti: 'Hari Mengundi & Pengumuman Keputusan PRK 2027', jenis: 'aktiviti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-01-17', tamat: '2027-01-18', tarikh: '17 – 18 Januari (Ahad – Isnin)', aktiviti: 'Kem JPP Peringkat Negeri Kedah & Perlis 2027 (tertakluk penganjur)', jenis: 'aktiviti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-01-22', tarikh: '22 Januari (Jumaat)', aktiviti: 'Hari Thaipusam', jenis: 'cuti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-01-24', tarikh: '24 Januari (Ahad)', aktiviti: 'Cuti Ganti Hari Thaipusam', jenis: 'cuti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-01-27', tarikh: '27 Januari (Rabu)', aktiviti: 'Lawatan & Pemeriksaan Rumah Sewa Pelajar', jenis: 'aktiviti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-01-31', tamat: '2027-02-02', tarikh: '31 Januari – 2 Februari (Ahad – Selasa)', aktiviti: 'Kem Kepimpinan JPP & PRISS KKKU 2027', jenis: 'aktiviti', catatan: 'Kuliah W6 – W10' },
  { mula: '2027-02-03', tarikh: '3 Februari (Rabu)', aktiviti: 'Perhimpunan Pelajar Bil. 03 Sesi II 2026/2027', jenis: 'aktiviti', catatan: 'Kuliah W10 (hingga 6/2)' },
  { mula: '2027-02-06', tamat: '2027-02-07', tarikh: '6 – 7 Februari (Sabtu – Ahad)', aktiviti: 'Tahun Baru Cina', jenis: 'cuti', catatan: 'Kuliah W10 (hingga 6/2)' },
  { mula: '2027-02-07', tamat: '2027-02-13', tarikh: '7 – 13 Februari', aktiviti: 'Cuti Pertengahan Semester', jenis: 'akademik', catatan: 'Cuti Pertengahan Semester' },
  { mula: '2027-02-08', tarikh: '8 Februari (Isnin)', aktiviti: 'Awal Ramadan', jenis: 'cuti', catatan: 'Cuti Pertengahan Semester' },
  { mula: '2027-02-16', tarikh: '16 Februari (Selasa)', aktiviti: "Ceramah Ihya' Ramadan", jenis: 'aktiviti', catatan: 'Kuliah W11 – W12' },
  { mula: '2027-03-03', tarikh: '3 Mac (Rabu)', aktiviti: 'Program Infaq Ramadan KKKU', jenis: 'aktiviti', catatan: 'Kuliah W13' },
  { mula: '2027-03-04', tarikh: '4 Mac (Khamis)', aktiviti: 'Program Tadarus dan Majlis Khatam al-Quran', jenis: 'aktiviti', catatan: 'Kuliah W13' },
  { mula: '2027-03-07', tamat: '2027-03-13', tarikh: '7 – 13 Mac', aktiviti: 'Cuti Perayaan', jenis: 'akademik', catatan: 'Cuti Perayaan' },
  { mula: '2027-03-10', tamat: '2027-03-11', tarikh: '10 – 11 Mac (Rabu – Khamis)', aktiviti: 'Hari Raya Aidilfitri', jenis: 'cuti', catatan: 'Cuti Perayaan' },
  { mula: '2027-03-18', tarikh: '18 Mac (Khamis)', aktiviti: 'Perhimpunan Pelajar Bil. 04 Sesi II 2026/2027 & Jalinan Kasih Syawal KKKU 2027', jenis: 'aktiviti', catatan: 'Kuliah W14' },
  { mula: '2027-03-21', tamat: '2027-03-27', tarikh: '21 – 27 Mac', aktiviti: 'Minggu Ulangkaji', jenis: 'akademik', catatan: 'Minggu Ulangkaji' },
  { mula: '2027-03-28', tamat: '2027-04-17', tarikh: '28 Mac – 17 April', aktiviti: 'Peperiksaan Akhir Semester', jenis: 'akademik', catatan: 'Peperiksaan Akhir' },
  { mula: '2027-04-18', tamat: '2027-06-12', tarikh: '18 April – 12 Jun', aktiviti: 'Cuti Akhir Semester', jenis: 'akademik', catatan: 'Cuti Akhir Semester' },
  { mula: '2027-05-01', tarikh: '1 Mei (Sabtu)', aktiviti: 'Hari Pekerja', jenis: 'cuti', catatan: 'Cuti Akhir Semester' },
  { mula: '2027-05-17', tamat: '2027-05-18', tarikh: '17 – 18 Mei (Isnin – Selasa)', aktiviti: 'Hari Raya Aidiladha', jenis: 'cuti', catatan: 'Cuti Akhir Semester' },
  { mula: '2027-05-20', tarikh: '20 Mei (Khamis)', aktiviti: 'Hari Wesak', jenis: 'cuti', catatan: 'Cuti Akhir Semester' },
  { mula: '2027-06-06', tarikh: '6 Jun (Ahad)', aktiviti: 'Awal Muharam', jenis: 'cuti', catatan: 'Cuti Akhir Semester' },
  { mula: '2027-06-07', tarikh: '7 Jun (Isnin)', aktiviti: 'Hari Keputeraan Rasmi SPB Yang di-Pertuan Agong', jenis: 'cuti', catatan: 'Cuti Akhir Semester' },
  { mula: '2027-06-13', tamat: '2027-06-19', tarikh: '13 – 19 Jun', aktiviti: 'Pendaftaran Pelajar Baharu Sesi I 2027/2028', jenis: 'akademik', catatan: 'Sesi I 2027/2028' },
];

const tarikhLokal = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export function statusItemHep(i: ItemTakwimHep, hari = new Date()): 'lepas' | 'kini' | 'akan' {
  const kini = new Date(hari.getFullYear(), hari.getMonth(), hari.getDate());
  const mula = tarikhLokal(i.mula);
  const tamat = tarikhLokal(i.tamat ?? i.mula);
  if (kini > tamat) return 'lepas';
  if (kini < mula) return 'akan';
  return 'kini';
}

export const bulanItemHep = (i: ItemTakwimHep) => {
  const d = tarikhLokal(i.mula);
  return d.toLocaleDateString('ms-MY', { month: 'long', year: 'numeric' });
};
