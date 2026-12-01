// Data jadual waktu kelas & takwim akademik — Sesi I 2026/2027
// (dipindahkan daripada AcademicView.tsx lama)

export interface SlotKelas {
  time: string;
  subject: string;
  lecturer?: string;
  location?: string;
}

export type JadualKelas = Record<string, SlotKelas[]>;

export interface TakwimRow {
  week: string;
  date: string;
  activities: string[];
  notes: string;
  isBreak?: boolean;
}

// Jadual waktu kelas di bawah masih untuk Sesi I — kemas kini bila jadual Sesi II diterima.
export const SESI_JADUAL: string = 'Sesi I 2026/2027';
export const SESI_TAKWIM: string = 'Sesi II 2026/2027';
export const TAKWIM_PDF = 'takwim/TAKWIM_PDP_SESI_II_26_27.pdf';

export const HARI = ['AHAD', 'ISNIN', 'SELASA', 'RABU', 'KHAMIS'] as const;

export const SENARAI_KELAS = [
  { id: 'SPP1A', nama: 'SPP 1A', kumpulan: 'SPP', pdf: 'jadual/SPP1A.pdf' },
  { id: 'SPP1B', nama: 'SPP 1B', kumpulan: 'SPP', pdf: 'jadual/SPP1B.pdf' },
  { id: 'SPP2A', nama: 'SPP 2A', kumpulan: 'SPP', pdf: 'jadual/SPP2A.pdf' },
  { id: 'SPP3A', nama: 'SPP 3A', kumpulan: 'SPP', pdf: 'jadual/SPP3A.pdf' },
  { id: 'SPP3B', nama: 'SPP 3B', kumpulan: 'SPP', pdf: 'jadual/SPP3B.pdf' },
  { id: 'SMP1A', nama: 'SMP 1A', kumpulan: 'SMP', pdf: 'jadual/SMP1A.pdf' },
  { id: 'SMP2A', nama: 'SMP 2A', kumpulan: 'SMP', pdf: 'jadual/SMP2A.pdf' },
  { id: 'SMP3A', nama: 'SMP 3A', kumpulan: 'SMP', pdf: 'jadual/SMP3A.pdf' },
];

export const JADUAL_KELAS: Record<string, JadualKelas> = {
  'SPP1A': {
    'AHAD': [
      { time: '8.00 - 10.00', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' },
      { time: '10.15 - 12.15', subject: 'COMMUNICATIVE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '2.00 - 4.00', subject: 'PENGENALAN KEPADA OPERASI PERUNCITAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' },
    ],
    'ISNIN': [
      { time: '8.00 - 10.00', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'KENARI 11' },
      { time: '10.15 - 12.15', subject: 'PENGAJIAN MALAYSIA', lecturer: 'SYUHAILA', location: 'B. PERSIDANGAN' },
      { time: '2.00 - 4.00', subject: 'PRINSIP PEMASARAN', lecturer: 'SURIATI', location: 'KENARI 11' },
    ],
    'SELASA': [
      { time: '8.00 - 10.00', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' },
      { time: '10.15 - 12.15', subject: 'BAHASA KEBANGSAAN A', lecturer: 'NOR AZIAN', location: 'E-TECH' },
      { time: '2.00 - 4.00', subject: 'KURSUS INTEGRITI DAN ANTI RASUAH', lecturer: 'NOR AZIAN', location: 'E-TECH' },
    ],
    'RABU': [
      { time: '8.00 - 10.00', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'KENARI 11' },
      { time: '10.15 - 12.15', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'PENGENALAN KEPADA OPERASI PERUNCITAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'PRINSIP PEMASARAN', lecturer: 'SURIATI', location: 'KENARI 11' },
      { time: '10.15 - 12.15', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 11' },
    ]
  },
  'SPP1B': {
    'AHAD': [
      { time: '8.00 - 10.00', subject: 'PRINSIP PEMASARAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
      { time: '10.15 - 12.15', subject: 'PENGENALAN KEPADA OPERASI PERUNCITAN', lecturer: 'ANAS', location: 'KENARI 12' },
      { time: '2.00 - 4.00', subject: 'BAHASA KEBANGSAAN A', lecturer: 'NOR AZIAN', location: 'B. PERSIDANGAN' },
    ],
    'ISNIN': [
      { time: '8.00 - 10.00', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 12' },
      { time: '10.15 - 11.15', subject: 'COMMUNICATIVE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '11.15 - 1.15', subject: 'PENGAJIAN MALAYSIA', lecturer: 'SYUHAILA', location: 'B. PERSIDANGAN' },
      { time: '2.00 - 4.00', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 1' },
    ],
    'SELASA': [
      { time: '8.00 - 10.00', subject: 'PRINSIP PEMASARAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
      { time: '10.15 - 11.15', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 1' },
      { time: '11.15 - 1.15', subject: 'PENGAJIAN MALAYSIA', lecturer: 'SYUHAILA', location: 'B. PERSIDANGAN' },
      { time: '2.00 - 4.00', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
    ],
    'RABU': [
      { time: '8.00 - 10.00', subject: 'PENGENALAN KEPADA OPERASI PERUNCITAN', lecturer: 'ANAS', location: 'KENARI 12' },
      { time: '10.15 - 12.15', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 12' },
      { time: '2.00 - 4.00', subject: 'KURSUS INTEGRITI DAN ANTI RASUAH', lecturer: 'NOR AZIAN', location: 'KENARI 14' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 12' },
    ]
  },
  'SPP2A': {
    'AHAD': [
      { time: '10.15 - 12.15', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'E-TECH' },
      { time: '2.00 - 4.00', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'E-TECH' },
    ],
    'ISNIN': [
      { time: '8.00 - 10.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'SITI AISHAH', location: 'KENARI 1' },
      { time: '10.15 - 12.15', subject: 'MIKROEKONOMI', lecturer: 'ANAS', location: 'E-TECH' },
      { time: '2.00 - 4.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'E-TECH' },
    ],
    'SELASA': [
      { time: '11.15 - 1.15', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'E-TECH' },
      { time: '2.00 - 4.00', subject: 'WORKPLACE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
    ],
    'RABU': [
      { time: '8.00 - 10.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'SITI AISHAH', location: 'KENARI 1' },
      { time: '10.15 - 12.15', subject: 'MIKROEKONOMI', lecturer: 'ANAS', location: 'E-TECH' },
      { time: '2.00 - 4.00', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'E-TECH' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'E-TECH' },
      { time: '10.15 - 12.15', subject: 'PEND. ISLAM / PEND. MORAL', lecturer: 'NOR AZIAN / SYUHAILA', location: 'E-TECH / B. PERSIDANGAN' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'E-TECH' },
    ]
  },
  'SPP3A': {
    'AHAD': [
      { time: '8.00 - 10.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'KENARI 13' },
      { time: '10.15 - 12.15', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 13' },
    ],
    'ISNIN': [
      { time: '8.00 - 10.00', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'SURIATI', location: 'KENARI 13' },
      { time: '2.00 - 4.00', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
    ],
    'SELASA': [
      { time: '8.00 - 10.00', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 13' },
      { time: '10.15 - 12.15', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'KENARI 13' },
    ],
    'RABU': [
      { time: '10.15 - 12.15', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'SURIATI', location: 'KENARI 13' },
      { time: '2.00 - 4.00', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
      { time: '10.15 - 12.15', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 13' },
    ]
  },
  'SPP3B': {
    'AHAD': [
      { time: '10.15 - 12.15', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'SIMULASI SPP' },
      { time: '2.00 - 4.00', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
    ],
    'ISNIN': [
      { time: '8.00 - 10.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'SIMULASI SPP' },
      { time: '10.15 - 12.15', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 16' },
      { time: '2.00 - 4.00', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'SIMULASI SPP' },
    ],
    'SELASA': [
      { time: '10.15 - 12.15', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'NAZLIZA', location: 'SIMULASI SPP' },
      { time: '2.00 - 4.00', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
    ],
    'RABU': [
      { time: '8.00 - 10.00', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 16' },
      { time: '10.15 - 12.15', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'SIMULASI SPP' },
      { time: '2.00 - 4.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'SIMULASI SPP' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'SIMULASI SPP' },
      { time: '10.15 - 12.15', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'NAZLIZA', location: 'SIMULASI SPP' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'SIMULASI SPP' },
    ]
  },
  'SMP1A': {
    'AHAD': [
      { time: '8.00 - 10.00', subject: 'COMMUNICATIVE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '10.15 - 12.15', subject: 'BAHASA KEBANGSAAN A', lecturer: 'NOR AZIAN', location: 'KENARI 15' },
    ],
    'ISNIN': [
      { time: '8.00 - 10.00', subject: 'ASAS LUKISAN', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' },
      { time: '10.15 - 12.15', subject: 'APLIKASI PERISIAN GRAFIK', lecturer: 'FAEZAH', location: 'KENARI 15' },
      { time: '2.00 - 4.00', subject: 'EVOLUSI PENGIKLANAN', lecturer: 'ENAMUL', location: 'KENARI 14' },
    ],
    'SELASA': [
      { time: '10.15 - 12.15', subject: 'PENGAJIAN MALAYSIA', lecturer: 'SYUHAILA', location: 'KENARI 14' },
      { time: '2.00 - 4.00', subject: 'ASAS LUKISAN', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' },
    ],
    'RABU': [
      { time: '8.00 - 10.00', subject: 'APLIKASI PERISIAN GRAFIK', lecturer: 'FAEZAH', location: 'KENARI 15' },
      { time: '10.15 - 12.15', subject: 'APLIKASI KOMPUTER', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '2.00 - 4.00', subject: 'ASAS SENI REKA', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'ASAS SENI REKA', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' },
      { time: '10.15 - 12.15', subject: 'EVOLUSI PENGIKLANAN', lecturer: 'ENAMUL', location: 'KENARI 14' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'BILIK PERSIDANGAN' },
    ]
  },
  'SMP2A': {
    'AHAD': [
      { time: '11.15 - 1.15', subject: 'WORKPLACE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      { time: '2.00 - 4.00', subject: 'IDEA NARATIF', lecturer: 'ENAMUL', location: 'KENARI 14' },
    ],
    'ISNIN': [
      { time: '8.00 - 10.00', subject: 'REKA BENTUK PENGIKLANAN', lecturer: 'NOORSHAKIRA', location: 'KENARI 7' },
      { time: '10.15 - 12.15', subject: 'PRODUKSI VIDEO PENGIKLANAN', lecturer: 'FAHMI', location: 'KENARI 7' },
      { time: '2.00 - 4.00', subject: 'FOTOGRAFI DIGITAL', lecturer: 'FAEZAH', location: 'KENARI 7 / VR ROOM' },
    ],
    'SELASA': [
      { time: '8.00 - 10.00', subject: 'IDEA NARATIF', lecturer: 'ENAMUL', location: 'KENARI 14' },
      { time: '10.15 - 12.15', subject: 'REKA BENTUK PENGIKLANAN', lecturer: 'NOORSHAKIRA', location: 'KENARI 10' },
    ],
    'RABU': [
      { time: '8.00 - 10.00', subject: 'PRODUKSI VIDEO PENGIKLANAN', lecturer: 'FAHMI', location: 'KENARI 7' },
      { time: '10.15 - 12.15', subject: 'PEN. ISLAM / PEND. MORAL', lecturer: 'NOR AZIAN / SYUHAILA', location: 'KENARI 14 / KENARI 7' },
      { time: '2.00 - 4.00', subject: 'TIPOGRAFI PENGIKLANAN', lecturer: 'FAEZAH', location: 'KENARI 7' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'FOTOGRAFI DIGITAL', lecturer: 'FAEZAH', location: 'KENARI 7 / VR ROOM' },
      { time: '10.15 - 12.15', subject: 'TIPOGRAFI PENGIKLANAN', lecturer: 'FAEZAH', location: 'KENARI 7' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 7' },
    ]
  },
  'SMP3A': {
    'AHAD': [
      { time: '10.15 - 12.15', subject: 'KEUSAHAWANAN', lecturer: 'SYUHAILA', location: 'KENARI 10' },
    ],
    'ISNIN': [
      { time: '10.15 - 12.15', subject: 'E-PORTFOLIO', lecturer: 'ANIS AMIZAN', location: 'KENARI 10' },
      { time: '2.00 - 4.00', subject: 'MOTION GRAFIK', lecturer: 'FAHMI', location: 'KENARI 10' },
    ],
    'SELASA': [
      { time: '10.15 - 12.15', subject: 'PEMBANGUNAN PRODUK PENGIKLANAN', lecturer: 'FAHMI', location: 'BENGKEL' },
      { time: '2.00 - 4.00', subject: 'PENGIKLANAN KREATIF', lecturer: 'KHAIRULANWAR', location: 'KENARI 10' },
    ],
    'RABU': [
      { time: '8.00 - 10.00', subject: 'ETIKA DALAM PENGIKLANAN', lecturer: 'NOORSHAKIRA', location: 'KENARI 14' },
      { time: '10.15 - 12.15', subject: 'E-PORTFOLIO', lecturer: 'ANIS AMIZAN', location: 'KENARI 10' },
      { time: '2.00 - 4.00', subject: 'PENGIKLANAN KREATIF', lecturer: 'KHAIRULANWAR', location: 'KENARI 10' },
    ],
    'KHAMIS': [
      { time: '8.00 - 10.00', subject: 'PEMBANGUNAN PRODUK PENGIKLANAN', lecturer: 'FAHMI', location: 'BENGKEL' },
      { time: '10.15 - 12.15', subject: 'MOTION GRAFIK', lecturer: 'FAHMI', location: 'KENARI 10' },
      { time: '2.00 - 4.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 10' },
    ]
  }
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
