// Data jadual waktu kelas & takwim akademik — Sesi I 2026/2027
// (dipindahkan daripada AcademicView.tsx lama)

export interface SlotKelas {
  time: string;
  subject: string;
  lecturer?: string;
  location?: string;
  nota?: string;
}

export type JadualKelas = Record<string, SlotKelas[]>;

export interface TakwimRow {
  week: string;
  date: string;
  activities: string[];
  notes: string;
  isBreak?: boolean;
}

export const SESI_JADUAL: string = 'Sesi II 2026/2027';
export const SESI_TAKWIM: string = 'Sesi II 2026/2027';
export const TAKWIM_PDF = 'takwim/TAKWIM_PDP_SESI_II_26_27.pdf';

export const HARI = ['AHAD', 'ISNIN', 'SELASA', 'RABU', 'KHAMIS'] as const;

export const SENARAI_KELAS = [
  { id: 'SPP1A', nama: 'SPP 1A', kumpulan: 'SPP', pdf: 'jadual/SPP1A.pdf' },
  { id: 'SPP2A', nama: 'SPP 2A', kumpulan: 'SPP', pdf: 'jadual/SPP2A.pdf' },
  { id: 'SPP2B', nama: 'SPP 2B', kumpulan: 'SPP', pdf: 'jadual/SPP2B.pdf' },
  { id: 'SPP3A', nama: 'SPP 3A', kumpulan: 'SPP', pdf: 'jadual/SPP3A.pdf' },
  { id: 'SMP1A', nama: 'SMP 1A', kumpulan: 'SMP', pdf: 'jadual/SMP1A.pdf' },
  { id: 'SMP2A', nama: 'SMP 2A', kumpulan: 'SMP', pdf: 'jadual/SMP2A.pdf' },
  { id: 'SMP3A', nama: 'SMP 3A', kumpulan: 'SMP', pdf: 'jadual/SMP3A.pdf' },
];

// Jadual Waktu Kelas Sesi II 2026/2027 (tarikh kuat kuasa 29 November 2026)
export const JADUAL_KELAS: Record<string, JadualKelas> = {
  SPP1A: {
    AHAD: [
      { time: '8.00 - 10.00', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 13' },
      { time: '11.15 - 1.15', subject: 'PRINSIP PEMASARAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
      { time: '2.00 - 4.00', subject: 'PENGENALAN KEPADA OPERASI PERUNCITAN', lecturer: 'ANAS', location: 'KENARI 13' },
    ],
    ISNIN: [
      { time: '8.00 - 10.00', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 16' },
      { time: '11.15 - 1.15', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
      { time: '2.00 - 4.00', subject: 'PENGAJIAN MALAYSIA', lecturer: 'NUR SYUHAILA', location: 'BILIK PERSIDANGAN' },
    ],
    SELASA: [
      { time: '8.00 - 10.00', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 13' },
      { time: '11.15 - 1.15', subject: 'COMMUNICATIVE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '2.00 - 4.00', subject: 'KURSUS INTEGRITI DAN ANTIRASUAH', lecturer: 'NOR AZIAN', location: 'KENARI 14' },
    ],
    RABU: [
      { time: '8.00 - 10.00', subject: 'PRINSIP PEMASARAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
      { time: '11.15 - 1.15', subject: 'PENGENALAN KEPADA OPERASI PERUNCITAN', lecturer: 'ANAS', location: 'KENARI 13' },
      { time: '2.00 - 4.00', subject: 'BAHASA KEBANGSAAN A', lecturer: 'NOR AZIAN', location: 'BILIK PERSIDANGAN' },
    ],
    KHAMIS: [
      { time: '8.00 - 10.00', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
      { time: '11.15 - 1.15', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', location: 'KENARI 13' },
    ],
  },
  SPP2A: {
    AHAD: [
      { time: '11.15 - 1.15', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 11' },
      { time: '2.00 - 4.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' },
    ],
    ISNIN: [
      { time: '8.00 - 10.00', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 11' },
      { time: '11.15 - 1.15', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' },
    ],
    SELASA: [
      { time: '11.15 - 1.15', subject: 'PENDIDIKAN ISLAM / PENDIDIKAN MORAL', lecturer: 'NOR AZIAN / NUR SYUHAILA', location: 'E-TECH / BILIK PERSIDANGAN' },
      { time: '2.00 - 4.00', subject: 'MIKROEKONOMI', lecturer: 'ANAS (Assist: NAZLIZA)', location: 'KENARI 11' },
    ],
    RABU: [
      { time: '8.00 - 10.00', subject: 'WORKPLACE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '11.15 - 1.15', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 11' },
      { time: '2.00 - 4.00', subject: 'MIKROEKONOMI', lecturer: 'ANAS (Assist: NAZLIZA)', location: 'KENARI 11' },
    ],
    KHAMIS: [
      { time: '8.00 - 10.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'SITI AISHAH', location: 'KENARI 1' },
      { time: '11.15 - 1.15', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 11' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', location: 'KENARI 11' },
    ],
  },
  SPP2B: {
    AHAD: [
      { time: '8.00 - 10.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
    ],
    ISNIN: [
      { time: '8.00 - 10.00', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 12' },
      { time: '11.15 - 1.15', subject: 'WORKPLACE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '2.00 - 4.00', subject: 'MIKROEKONOMI', lecturer: 'ANAS (Assist: NAZLIZA)', location: 'KENARI 12' },
    ],
    SELASA: [
      { time: '8.00 - 10.00', subject: 'PENDIDIKAN ISLAM / PENDIDIKAN MORAL', lecturer: 'NOR AZIAN / NUR SYUHAILA', location: 'E-TECH / BILIK PERSIDANGAN' },
      { time: '11.15 - 1.15', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 12' },
      { time: '2.00 - 4.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'SITI AISHAH', location: 'KENARI 1' },
    ],
    RABU: [
      { time: '11.15 - 1.15', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
      { time: '2.00 - 4.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 12' },
    ],
    KHAMIS: [
      { time: '8.00 - 10.00', subject: 'MIKROEKONOMI', lecturer: 'ANAS (Assist: NAZLIZA)', location: 'KENARI 12' },
      { time: '11.15 - 1.15', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 12' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', location: 'KENARI 12' },
    ],
  },
  SPP3A: {
    AHAD: [
      { time: '8.00 - 10.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'E-TECH' },
      { time: '11.15 - 1.15', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 14' },
      { time: '2.00 - 4.00', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SURIATI (Assist: NAZLIZA)', location: 'E-TECH' },
    ],
    ISNIN: [
      { time: '8.00 - 10.00', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'NAZLIZA', location: 'E-TECH' },
      { time: '11.15 - 1.15', subject: 'TIADA KELAS SPP3A', location: 'KENARI 1', nota: 'Pelajar mengulang: Workplace English bersama SPP2B di Kenari 1' },
      { time: '2.00 - 4.00', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 14' },
    ],
    SELASA: [
      { time: '8.00 - 10.00', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 14' },
      { time: '11.15 - 1.15', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 14' },
      { time: '2.00 - 4.00', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 16' },
    ],
    RABU: [
      { time: '8.00 - 10.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'E-TECH' },
      { time: '11.15 - 1.15', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SURIATI (Assist: NAZLIZA)', location: 'E-TECH' },
    ],
    KHAMIS: [
      { time: '8.00 - 10.00', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 16' },
      { time: '11.15 - 1.15', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'NAZLIZA', location: 'E-TECH' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', location: 'E-TECH' },
    ],
  },
  SMP1A: {
    AHAD: [
      { time: '8.00 - 10.00', subject: 'PENGENALAN PENGIKLANAN', lecturer: 'ENAMUL SHAH', location: 'KENARI 15' },
      { time: '2.00 - 5.00', subject: 'ASAS SENI REKA', lecturer: 'AHMAD SOBRI', location: 'KENARI 15' },
    ],
    ISNIN: [
      { time: '8.00 - 10.00', subject: 'TEKNIK LUKISAN DIGITAL', lecturer: 'AHMAD SOBRI (Assist: MUHAMMAD FAHMI)', location: 'KENARI 15' },
      { time: '11.15 - 1.15', subject: 'ASAS SENI REKA', lecturer: 'AHMAD SOBRI', location: 'KENARI 15' },
      { time: '2.00 - 4.00', subject: 'COMMUNICATIVE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
    ],
    SELASA: [
      { time: '8.00 - 10.00', subject: 'PENGENALAN PENGIKLANAN', lecturer: 'ENAMUL SHAH', location: 'KENARI 15' },
      { time: '2.00 - 5.00', subject: 'APLIKASI PERISIAN GRAFIK', lecturer: 'FAEZAH', location: 'KENARI 15' },
    ],
    RABU: [
      { time: '8.00 - 10.00', subject: 'BAHASA KEBANGSAAN A', lecturer: 'NOR AZIAN', location: 'BILIK PERSIDANGAN' },
      { time: '11.15 - 1.15', subject: 'PENGAJIAN MALAYSIA', lecturer: 'NUR SYUHAILA', location: 'KENARI 14' },
      { time: '2.00 - 5.00', subject: 'APLIKASI KOMPUTER', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
    ],
    KHAMIS: [
      { time: '8.00 - 10.00', subject: 'APLIKASI PERISIAN GRAFIK', lecturer: 'FAEZAH', location: 'KENARI 15' },
      { time: '10.15 - 1.15', subject: 'TEKNIK LUKISAN DIGITAL', lecturer: 'AHMAD SOBRI (Assist: MUHAMMAD FAHMI)', location: 'KENARI 15' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', location: 'KENARI 15' },
    ],
  },
  SMP2A: {
    AHAD: [
      { time: '8.00 - 10.00', subject: 'PRODUKSI VIDEO PENGIKLANAN', lecturer: 'MUHAMMAD FAHMI (Assist: FAEZAH)', location: 'KENARI 10' },
      { time: '10.15 - 1.15', subject: 'IDEA NARATIF', lecturer: 'ENAMUL SHAH', location: 'KENARI 10' },
      { time: '2.00 - 4.00', subject: 'TIPOGRAFI PENGIKLANAN', lecturer: 'ANIS AMIZAN', location: 'KENARI 10' },
    ],
    ISNIN: [
      { time: '8.00 - 10.00', subject: 'PENDIDIKAN ISLAM / PENDIDIKAN MORAL', lecturer: 'NOR AZIAN / NUR SYUHAILA', location: 'KENARI 14 / BILIK PERSIDANGAN' },
      { time: '10.15 - 1.15', subject: 'REKA BENTUK PENGIKLANAN', lecturer: 'NOORSHAKIRA (Assist: MUHAMMAD FAHMI)', location: 'KENARI 10' },
    ],
    SELASA: [
      { time: '9.00 - 10.00', subject: 'WORKPLACE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '10.15 - 1.15', subject: 'FOTOGRAFI DIGITAL', lecturer: 'FAEZAH (Assist: ENAMUL SHAH)', location: 'KENARI 10' },
      { time: '2.00 - 5.00', subject: 'TIPOGRAFI PENGIKLANAN', lecturer: 'ANIS AMIZAN', location: 'KENARI 10' },
    ],
    RABU: [
      { time: '8.00 - 10.00', subject: 'FOTOGRAFI DIGITAL', lecturer: 'FAEZAH (Assist: ENAMUL SHAH)', location: 'KENARI 10' },
      { time: '10.15 - 1.15', subject: 'PRODUKSI VIDEO PENGIKLANAN', lecturer: 'MUHAMMAD FAHMI (Assist: FAEZAH)', location: 'KENARI 10' },
    ],
    KHAMIS: [
      { time: '8.00 - 10.00', subject: 'REKA BENTUK PENGIKLANAN', lecturer: 'NOORSHAKIRA (Assist: MUHAMMAD FAHMI)', location: 'KENARI 10' },
      { time: '10.15 - 12.15', subject: 'IDEA NARATIF', lecturer: 'ENAMUL SHAH', location: 'KENARI 10' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', location: 'KENARI 10' },
    ],
  },
  SMP3A: {
    AHAD: [
      { time: '10.15 - 1.15', subject: 'E-PORTFOLIO', lecturer: 'AHMAD SOBRI (Assist: FAEZAH)', location: 'KENARI 7' },
      { time: '2.00 - 5.00', subject: 'PENGIKLANAN KREATIF', lecturer: 'KHAIRULANWAR', location: 'KENARI 7' },
    ],
    ISNIN: [
      { time: '8.00 - 10.00', subject: 'ETIKA DALAM PENGIKLANAN', lecturer: 'NOORSHAKIRA (Assist: ANIS AMIZAN)', location: 'KENARI 7' },
      { time: '2.00 - 5.00', subject: 'PEMBANGUNAN PRODUK PENGIKLANAN', lecturer: 'ENAMUL SHAH (Assist: AHMAD SOBRI)', location: 'KENARI 7' },
    ],
    SELASA: [
      { time: '8.00 - 10.00', subject: 'E-PORTFOLIO', lecturer: 'AHMAD SOBRI (Assist: FAEZAH)', location: 'KENARI 7' },
      { time: '10.15 - 1.15', subject: 'MOTION GRAPHIC', lecturer: 'MUHAMMAD FAHMI (Assist: NOORSHAKIRA)', location: 'KENARI 7' },
      { time: '2.00 - 4.00', subject: 'PEMBANGUNAN PRODUK PENGIKLANAN', lecturer: 'ENAMUL SHAH (Assist: AHMAD SOBRI)', location: 'KENARI 7' },
    ],
    RABU: [
      { time: '8.00 - 10.00', subject: 'MOTION GRAPHIC', lecturer: 'MUHAMMAD FAHMI (Assist: NOORSHAKIRA)', location: 'KENARI 7' },
      { time: '10.15 - 1.15', subject: 'PENGIKLANAN KREATIF', lecturer: 'KHAIRULANWAR', location: 'KENARI 7' },
    ],
    KHAMIS: [
      { time: '10.15 - 1.15', subject: 'KEUSAHAWANAN', lecturer: 'NUR SYUHAILA', location: 'KENARI 14' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', location: 'KENARI 7' },
    ],
  },
};

// Takwim PdP Kolej Komuniti Kulim Sesi II 2026/2027 (KKKU/PPP01(01)27032022, disahkan 17/11/2026)
export const TAKWIM: TakwimRow[] = [
  { week: '', date: '22/11/2026 – 28/11/2026', activities: ['PENDAFTARAN PELAJAR BAHARU / MINGGU TRANSFORMASI SISWA', 'Pengesahan Rancangan Mengajar oleh TPA/TP/KP/KU'], notes: '' },
  { week: '1', date: '29/11/2026 – 05/12/2026', activities: ['Minggu Kuliah 1', 'Pendaftaran Kursus', 'Perjumpaan Pelajar Bersama Ketua Program', 'Taklimat SPAK Penasihat Akademik'], notes: '' },
  { week: '2', date: '06/12/2026 – 12/12/2026', activities: ['Minggu Kuliah 2', 'Tarikh Akhir Pendaftaran Kursus'], notes: '' },
  { week: '3', date: '13/12/2026 – 19/12/2026', activities: ['Minggu Kuliah 3'], notes: '' },
  { week: '4', date: '20/12/2026 – 26/12/2026', activities: ['Minggu Kuliah 4'], notes: '25 Disember 2026 – Hari Krismas (Jumaat); 27 Disember 2026 – Cuti Ganti Hari Krismas (Ahad)' },
  { week: '5', date: '27/12/2026 – 02/01/2027', activities: ['Minggu Kuliah 5', 'Taklimat Latihan Industri Fasa 1 Sesi I 2027/2028'], notes: '' },
  { week: '6', date: '03/01/2027 – 09/01/2027', activities: ['Minggu Kuliah 6', 'Lawatan Ilmiah ke Alor Setar bagi Pengajian Malaysia'], notes: '6 Januari 2027 – Israk & Mikraj (Rabu)' },
  { week: '7', date: '10/01/2027 – 16/01/2027', activities: ['Minggu Kuliah 7', 'Taklimat Interpretasi Kurikulum SPP'], notes: '' },
  { week: '8', date: '17/01/2027 – 23/01/2027', activities: ['Minggu Kuliah 8', 'Semakan Pertama iFRP Sesi II 2026/2027', 'Semakan Fail Penyelaras Kursus (FPK)', 'Aktiviti Amali Fotografi Luar', 'Penghantaran Laporan Kehadiran Kuliah/Amali & Jadual Analisis CLO Penilaian Berterusan (Lampiran A) Pertengahan Semester'], notes: '22 Januari 2027 – Thaipusam (Jumaat)' },
  { week: '9', date: '24/01/2027 – 30/01/2027', activities: ['Minggu Kuliah 9', 'Pemantauan Latihan Industri (24 Jan hingga 13 Mac)', 'Laporan Pemantauan Pertama SPAk (Minggu 1 – Minggu 8) di CCMS'], notes: '24 Januari 2027 – Cuti Ganti Thaipusam (Ahad)' },
  { week: '10', date: '31/01/2027 – 06/02/2027', activities: ['Minggu Kuliah 10'], notes: '6 Februari 2027 – Tahun Baru Cina (Sabtu)' },
  { week: '', date: '07/02/2027 – 13/02/2027', activities: ['CUTI PERTENGAHAN SEMESTER'], notes: '7 Februari 2027 – Tahun Baru Cina (Ahad); 8 Februari 2027 – Awal Ramadan (Isnin)', isBreak: true },
  { week: '11', date: '14/02/2027 – 20/02/2027', activities: ['Minggu Kuliah 11', 'Kursus Smart Video Creation with Artificial Intelligence', 'Program Career Path oleh PERKESO', 'Penilaian Keberkesanan SPAk oleh Pelajar'], notes: '' },
  { week: '12', date: '21/02/2027 – 27/02/2027', activities: ['Minggu Kuliah 12', 'Taklimat Latihan Industri Fasa 2 Sesi I 2027/2028'], notes: '' },
  { week: '13', date: '28/02/2027 – 06/03/2027', activities: ['Minggu Kuliah 13', 'Laporan Analisis Penilaian Keberkesanan SPAk'], notes: '' },
  { week: '', date: '07/03/2027 – 13/03/2027', activities: ['CUTI PERAYAAN'], notes: '10–11 Mac 2027 – Hari Raya Aidilfitri (Rabu dan Khamis)', isBreak: true },
  { week: '14', date: '14/03/2027 – 20/03/2027', activities: ['Minggu Kuliah 14', 'Aktiviti CSR Kursus Etika Perniagaan'], notes: '' },
  { week: '', date: '21/03/2027 – 27/03/2027', activities: ['MINGGU ULANG KAJI', 'Minggu Akhir Pemarkahan PB (Lock CCMS)', 'Laporan Pemantauan Kedua SPAk (Minggu 9 – Minggu 14)'], notes: '' },
  { week: '', date: '28/03/2027 – 03/04/2027', activities: ['PEPERIKSAAN AKHIR SEMESTER'], notes: '' },
  { week: '', date: '04/04/2027 – 10/04/2027', activities: ['PEPERIKSAAN AKHIR SEMESTER', 'Aktiviti Showcase Pelajar SMP 3'], notes: '' },
  { week: '', date: '11/04/2027 – 17/04/2027', activities: ['PEPERIKSAAN AKHIR SEMESTER'], notes: '' },
  { week: '', date: '18/04/2027 – 24/04/2027', activities: ['CUTI AKHIR SEMESTER'], notes: '', isBreak: true },
  { week: '', date: '25/04/2027 – 01/05/2027', activities: ['CUTI AKHIR SEMESTER', 'Minggu Akhir Pemarkahan PA (Lock CCMS)', 'Semakan Lembaran Markah'], notes: '1 Mei 2027 – Hari Pekerja (Sabtu)', isBreak: true },
  { week: '', date: '02/05/2027 – 08/05/2027', activities: ['CUTI AKHIR SEMESTER', 'Mesyuarat Jawatankuasa Peperiksaan Kolej Komuniti', 'Papar Keputusan Rasmi'], notes: '', isBreak: true },
  { week: '', date: '09/05/2027 – 15/05/2027', activities: ['CUTI AKHIR SEMESTER', 'Semakan Kedua iFRP Sesi II 2026/2027'], notes: '', isBreak: true },
  { week: '', date: '16/05/2027 – 22/05/2027', activities: ['CUTI AKHIR SEMESTER', 'Mesyuarat Unit Sijil Pengoperasian Perniagaan'], notes: '17–18 Mei 2027 – Hari Raya Aidiladha (Isnin dan Selasa); 20 Mei 2027 – Hari Wesak (Khamis)', isBreak: true },
  { week: '', date: '23/05/2027 – 29/05/2027', activities: ['CUTI AKHIR SEMESTER'], notes: '', isBreak: true },
  { week: '', date: '30/05/2027 – 05/06/2027', activities: ['CUTI AKHIR SEMESTER'], notes: '', isBreak: true },
  { week: '', date: '06/06/2027 – 12/06/2027', activities: ['CUTI AKHIR SEMESTER'], notes: '6 Jun 2027 – Awal Muharam (Ahad); 7 Jun 2027 – Hari Keputeraan Yang Di-Pertuan Agong (Isnin)', isBreak: true },
  { week: '', date: '13/06/2027 – 19/06/2027', activities: ['PENDAFTARAN PELAJAR BAHARU'], notes: '' },
];
