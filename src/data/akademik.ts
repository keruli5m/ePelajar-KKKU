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

export const SESI = 'Sesi I 2026/2027';

export const HARI = ['AHAD', 'ISNIN', 'SELASA', 'RABU', 'KHAMIS'] as const;

export const SENARAI_KELAS = [
  { id: 'SPP1A', nama: 'SPP 1A', kumpulan: 'SPP', pdf: '/jadual/SPP1A.pdf' },
  { id: 'SPP1B', nama: 'SPP 1B', kumpulan: 'SPP', pdf: '/jadual/SPP1B.pdf' },
  { id: 'SPP2A', nama: 'SPP 2A', kumpulan: 'SPP', pdf: '/jadual/SPP2A.pdf' },
  { id: 'SPP3A', nama: 'SPP 3A', kumpulan: 'SPP', pdf: '/jadual/SPP3A.pdf' },
  { id: 'SPP3B', nama: 'SPP 3B', kumpulan: 'SPP', pdf: '/jadual/SPP3B.pdf' },
  { id: 'SMP1A', nama: 'SMP 1A', kumpulan: 'SMP', pdf: '/jadual/SMP1A.pdf' },
  { id: 'SMP2A', nama: 'SMP 2A', kumpulan: 'SMP', pdf: '/jadual/SMP2A.pdf' },
  { id: 'SMP3A', nama: 'SMP 3A', kumpulan: 'SMP', pdf: '/jadual/SMP3A.pdf' },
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

export const TAKWIM: TakwimRow[] = [
  { week: '', date: '21/06/2026 – 27/06/2026', activities: ['PENDAFTARAN PELAJAR BAHARU / AKTIVITI SUAI KENAL', 'Taklimat SPAK Pelajar Baharu', 'Pelaksanaan Pendaftaran Kursus', 'Pengesahan Rancangan Mengajar oleh TPA/TP/KP/KU'], notes: '' },
  { week: '1', date: '28/06/2026 – 04/07/2026', activities: ['Minggu Kuliah 1 (Mula Kuliah Sesi I)', 'Pendaftaran Kursus & Perjumpaan PA'], notes: '' },
  { week: '2', date: '05/07/2026 – 11/07/2026', activities: ['Minggu Kuliah 2', 'Tarikh Akhir Pendaftaran Kursus'], notes: '' },
  { week: '3', date: '12/07/2026 – 18/07/2026', activities: ['Minggu Kuliah 3', 'Taklimat Interpretasi Kurikulum'], notes: '' },
  { week: '4', date: '19/07/2026 – 25/07/2026', activities: ['Minggu Kuliah 4'], notes: '' },
  { week: '5', date: '26/07/2026 – 01/08/2026', activities: ['Minggu Kuliah 5'], notes: '' },
  { week: '6', date: '02/08/2026 – 08/08/2026', activities: ['Minggu Kuliah 6', 'Pemantauan Latihan Industri'], notes: '' },
  { week: '7', date: '09/08/2026 – 15/08/2026', activities: ['Minggu Kuliah 7'], notes: '' },
  { week: '8', date: '16/08/2026 – 22/08/2026', activities: ['Minggu Kuliah 8', 'Program TW1ST untuk Pelajar Semester 1 (20 Ogos 2026)', 'Ceramah Maulidur Rasul (20 Ogos 2026)'], notes: '' },
  { week: '9', date: '23/08/2026 – 29/08/2026', activities: ['Minggu Kuliah 9', 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 x Akademi Kenegaraan (24–26 Ogos 2026)'], notes: '31 Ogos 2026 – Hari Kebangsaan' },
  { week: '', date: '30/08/2026 – 05/09/2026', activities: ['CUTI PERTENGAHAN SEMESTER'], notes: '', isBreak: true },
  { week: '10', date: '06/09/2026 – 12/09/2026', activities: ['Minggu Kuliah 10', 'Penilaian Keberkesanan SPAK oleh Pelajar'], notes: '16 September 2026 – Hari Malaysia' },
  { week: '11', date: '13/09/2026 – 19/09/2026', activities: ['Minggu Kuliah 11'], notes: '' },
  { week: '12', date: '20/09/2026 – 26/09/2026', activities: ['Minggu Kuliah 12'], notes: '' },
  { week: '13', date: '27/09/2026 – 03/10/2026', activities: ['Minggu Kuliah 13', 'Penghantaran Markah Penilaian Berterusan'], notes: '' },
  { week: '14', date: '04/10/2026 – 10/10/2026', activities: ['Minggu Kuliah 14', 'Minggu Akhir Pemarkahan PB (Lock CCMS)'], notes: '' },
  { week: '', date: '11/10/2026 – 17/10/2026', activities: ['MINGGU ULANG KAJI'], notes: '' },
  { week: '', date: '18/10/2026 – 24/10/2026', activities: ['PEPERIKSAAN AKHIR SEMESTER (Minggu 1)'], notes: '' },
  { week: '', date: '25/10/2026 – 31/10/2026', activities: ['PEPERIKSAAN AKHIR SEMESTER (Minggu 2)'], notes: '' },
  { week: '', date: '01/11/2026 – 07/11/2026', activities: ['PEPERIKSAAN AKHIR SEMESTER (Minggu 3)'], notes: '' },
  { week: '', date: '08/11/2026 – 14/11/2026', activities: ['CUTI AKHIR SEMESTER', 'Mesyuarat Jawatankuasa Peperiksaan Kolej'], notes: '', isBreak: true },
  { week: '', date: '15/11/2026 – 21/11/2026', activities: ['CUTI AKHIR SEMESTER', 'Papar Keputusan Rasmi Peperiksaan'], notes: '', isBreak: true },
];
