
import React, { useState, useEffect } from 'react';
import { 
  ExternalLink, 
  Calendar, 
  FileCheck, 
  Search,
  Users,
  X,
  Printer,
  Eye,
  Clock,
  User,
  MapPin
} from 'lucide-react';

interface ClassSchedule {
  id: string;
  className: string;
  pdfUrl: string;
}

interface AcademicState {
  session: string;
  takwimUrl: string;
  classes: ClassSchedule[];
}

interface TakwimRow {
  week: string;
  date: string;
  activities: string[];
  notes: string;
  isBreak?: boolean;
}

interface ScheduleSlot {
  time: string;
  subject: string;
  lecturer?: string;
  location?: string;
}

interface ClassTimeTable {
  [day: string]: ScheduleSlot[];
}

const AcademicView: React.FC = () => {
  const [data, setData] = useState<AcademicState>({
    session: "Sesi II 2025/2026",
    takwimUrl: "#",
    classes: []
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [isTakwimOpen, setIsTakwimOpen] = useState(false);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);

  // Data Jadual Waktu Terperinci
  const classSchedules: Record<string, ClassTimeTable> = {
    'SPP1A': {
      'AHAD': [
        { time: '8.00 - 10.00', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'E-TECH' },
        { time: '10.15 - 12.15', subject: 'PRINSIP PEMASARAN', lecturer: 'NURUL HUSNA', location: 'E-TECH / VR ROOM' },
        { time: '2.00 - 4.00', subject: 'PENGAJIAN MALAYSIA', lecturer: 'SOPHA', location: 'E-TECH' },
      ],
      'ISNIN': [
        { time: '8.00 - 10.00', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'E-TECH' },
        { time: '10.15 - 12.15', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 1' },
        { time: '2.00 - 4.00', subject: 'PENGENALAN OPERASI PERUNCITAN', lecturer: 'NURUL HUSNA', location: 'E-TECH' },
      ],
      'SELASA': [
        { time: '8.00 - 10.00', subject: 'ASAS PENGURUSAN', lecturer: 'NURUL HUDA', location: 'E-TECH' },
        { time: '11.15 - 1.15', subject: 'PRINSIP PEMASARAN', lecturer: 'NURUL HUSNA', location: 'E-TECH / VR ROOM' },
        { time: '2.00 - 4.00', subject: 'BAHASA KEBANGSAAN A', lecturer: 'NOR AZIAN', location: 'E-TECH' },
      ],
      'RABU': [
        { time: '8.00 - 10.00', subject: 'APLIKASI KOMPUTER PERNIAGAAN', lecturer: 'SALZA', location: 'KENARI 1' },
        { time: '11.15 - 1.15', subject: 'MATEMATIK PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'E-TECH' },
        { time: '2.00 - 4.00', subject: 'COMMUNICATIVE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
      ],
      'KHAMIS': [
        { time: '8.00 - 10.00', subject: 'KURSUS INTEGRITI DAN ANTI RASUAH', lecturer: 'NOR AZIAN', location: 'E-TECH / VR ROOM' },
        { time: '10.15 - 12.15', subject: 'PENGENALAN OPERASI PERUNCITAN', lecturer: 'NURUL HUSNA', location: 'E-TECH' },
        { time: '2.00 - 5.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'E-TECH' },
      ]
    },
    'SPP2A': {
      'AHAD': [
        { time: '8.00 - 10.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 13' },
        { time: '10.15 - 12.15', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
        { time: '2.00 - 4.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'NURUL HUSNA', location: 'KENARI 1' }
      ],
      'ISNIN': [
        { time: '10.15 - 12.15', subject: 'MIKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 13' },
        { time: '2.00 - 4.00', subject: 'PENDIDIKAN ISLAM / MORAL', lecturer: 'NOR AZIAN / SOPHA', location: 'KENARI 14 / KENARI 16' }
      ],
      'SELASA': [
        { time: '8.00 - 10.00', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 13' },
        { time: '10.15 - 12.15', subject: 'WORKPLACE ENGLISH', lecturer: 'NOR SYARIZA HANIM', location: 'KENARI 1' },
        { time: '12.15 - 1.15', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 13' },
        { time: '2.00 - 4.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'NURUL HUSNA', location: 'KENARI 1' }
      ],
      'RABU': [
        { time: '8.00 - 10.00', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 13' },
        { time: '10.15 - 12.15', subject: 'WORKPLACE ENGLISH', lecturer: 'NOR SYARIZA HANIM', location: 'KENARI 1' },
        { time: '2.00 - 4.00', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 13' }
      ],
      'KHAMIS': [
        { time: '8.00 - 10.00', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 13' },
        { time: '10.15 - 12.15', subject: 'MIKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 13' },
        { time: '2.00 - 5.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 13' }
      ]
    },
    'SPP2B': {
      'AHAD': [
        { time: '10.15 - 12.15', subject: 'PENDIDIKAN ISLAM / MORAL', lecturer: 'NOR AZIAN / SOPHA', location: 'KENARI 14 / KENARI 16' },
        { time: '2.00 - 4.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' }
      ],
      'ISNIN': [
        { time: '8.00 - 10.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'NURUL HUSNA', location: 'KENARI 1' },
        { time: '11.15 - 1.15', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 11' },
        { time: '2.00 - 4.00', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 11' }
      ],
      'SELASA': [
        { time: '8.00 - 10.00', subject: 'KEUSAHAWANAN DIGITAL', lecturer: 'NURUL HUSNA', location: 'KENARI 1' },
        { time: '10.15 - 12.15', subject: 'MIKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 11' },
        { time: '2.00 - 4.00', subject: 'WORKPLACE ENGLISH', lecturer: 'NOR SYARIZA HANIM', location: 'KENARI 16' }
      ],
      'RABU': [
        { time: '8.00 - 10.00', subject: 'ETIKA PERNIAGAAN', lecturer: 'SITI JARIAH', location: 'KENARI 11' },
        { time: '10.15 - 12.15', subject: 'MIKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 11' },
        { time: '2.00 - 4.00', subject: 'PRINSIP PERAKAUNAN', lecturer: 'SITI AISHAH', location: 'KENARI 11' }
      ],
      'KHAMIS': [
        { time: '8.00 - 10.00', subject: 'ASAS KOMUNIKASI PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 11' },
        { time: '2.00 - 5.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 11' }
      ]
    },
    'SPP3A': {
      'AHAD': [
        { time: '10.15 - 12.15', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'SURIATI / NAZLIZA', location: 'KENARI 12' }
      ],
      'ISNIN': [
        { time: '8.00 - 10.00', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
        { time: '11.15 - 1.15', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 12' },
        { time: '2.00 - 4.00', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 12' }
      ],
      'SELASA': [
        { time: '8.00 - 10.00', subject: 'STATISTIK', lecturer: 'SITI JARIAH', location: 'KENARI 12' },
        { time: '10.15 - 12.15', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
        { time: '2.00 - 4.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'KENARI 12' }
      ],
      'RABU': [
        { time: '8.00 - 10.00', subject: 'MAKROEKONOMI', lecturer: 'ANAS', location: 'KENARI 12' },
        { time: '10.15 - 12.15', subject: 'PENGURUSAN SISTEM MAKLUMAT', lecturer: 'SITI AISHAH', location: 'KENARI 16' },
        { time: '2.00 - 4.00', subject: 'PENGURUSAN SUMBER MANUSIA', lecturer: 'SURIATI / NAZLIZA', location: 'KENARI 12' }
      ],
      'KHAMIS': [
        { time: '8.00 - 10.00', subject: 'PERNIAGAAN ANTARABANGSA', lecturer: 'ANAS', location: 'KENARI 12' },
        { time: '10.15 - 12.15', subject: 'PENGURUSAN PROSES PERNIAGAAN', lecturer: 'NURUL HUDA', location: 'KENARI 12' },
        { time: '2.00 - 5.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 12' }
      ]
    },
    'SMP1A': {
      'AHAD': [
        { time: '8.00 - 10.00', subject: 'COMMUNICATIVE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
        { time: '10.15 - 12.15', subject: 'APLIKASI KOMPUTER', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
        { time: '2.00 - 4.00', subject: 'EVOLUSI PENGIKLANAN', lecturer: 'NOR RIDHWAH', location: 'KENARI 14' }
      ],
      'ISNIN': [
        { time: '10.15 - 12.15', subject: 'APLIKASI PERISIAN GRAFIK', lecturer: 'KHAIRULANWAR', location: 'KENARI 15' },
        { time: '2.00 - 4.00', subject: 'ASAS SENI REKA', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' }
      ],
      'SELASA': [
        { time: '8.00 - 10.00', subject: 'PENGAJIAN MALAYSIA', lecturer: 'SOPHA', location: 'KENARI 16' },
        { time: '10.15 - 12.15', subject: 'APLIKASI PERISIAN GRAFIK', lecturer: 'KHAIRULANWAR', location: 'KENARI 15' },
        { time: '2.00 - 4.00', subject: 'ASAS LUKISAN', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' }
      ],
      'RABU': [
        { time: '8.00 - 10.00', subject: 'EVOLUSI PENGIKLANAN', lecturer: 'NOR RIDHWAH', location: 'KENARI 14' },
        { time: '10.15 - 12.15', subject: 'BAHASA KEBANGSAAN A', lecturer: 'NOR AZIAN', location: 'KENARI 14' },
        { time: '2.00 - 4.00', subject: 'ASAS SENI REKA', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' }
      ],
      'KHAMIS': [
        { time: '8.00 - 10.00', subject: 'ASAS LUKISAN', lecturer: 'AHMAD SOBRI', location: 'BILIK PERSIDANGAN' },
        { time: '2.00 - 5.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'BILIK PERSIDANGAN' }
      ]
    },
    'SMP2A': {
      'AHAD': [
        { time: '8.00 - 10.00', subject: 'IDEA NARATIF', lecturer: 'NOR RIDHWAH', location: 'KENARI 14' },
        { time: '10.15 - 12.15', subject: 'TIPOGRAFI PENGIKLANAN', lecturer: 'ANIS AMIZAN', location: 'KENARI 10' }
      ],
      'ISNIN': [
        { time: '8.00 - 10.00', subject: 'REKA BENTUK PENGIKLANAN', lecturer: 'NOORSHAKIRA', location: 'KENARI 10' },
        { time: '10.15 - 12.15', subject: 'FOTOGRAFI DIGITAL (VR ROOM)', lecturer: 'FAEZAH', location: 'VR ROOM / KENARI 10' },
        { time: '2.00 - 4.00', subject: 'PRODUKSI VIDEO PENGIKLANAN', lecturer: 'FAHMI', location: 'KENARI 10' }
      ],
      'SELASA': [
        { time: '8.00 - 10.00', subject: 'TIPOGRAFI PENGIKLANAN', lecturer: 'ANIS AMIZAN', location: 'KENARI 10' },
        { time: '10.15 - 12.15', subject: 'IDEA NARATIF', lecturer: 'NOR RIDHWAH', location: 'KENARI 14' }
      ],
      'RABU': [
        { time: '8.00 - 10.00', subject: 'FOTOGRAFI DIGITAL', lecturer: 'FAEZAH', location: 'VR ROOM / KENARI 10' },
        { time: '10.15 - 12.15', subject: 'REKA BENTUK PENGIKLANAN', lecturer: 'NOORSHAKIRA', location: 'KENARI 10' },
        { time: '2.00 - 4.00', subject: 'PENDIDIKAN ISLAM / MORAL', lecturer: 'NOR AZIAN / SOPHA', location: 'KENARI 14 / KENARI 16' }
      ],
      'KHAMIS': [
        { time: '8.00 - 10.00', subject: 'WORKPLACE ENGLISH', lecturer: 'NORSYARIZA HANIM', location: 'KENARI 1' },
        { time: '10.15 - 12.15', subject: 'PRODUKSI VIDEO PENGIKLANAN', lecturer: 'FAHMI', location: 'KENARI 10' },
        { time: '2.00 - 5.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 10' }
      ]
    },
    'SMP3A': {
      'AHAD': [
        { time: '11.15 - 1.15', subject: 'KEUSAHAWANAN', lecturer: 'SITI AISHAH', location: 'KENARI 7' },
        { time: '2.00 - 4.00', subject: 'E-PORTFOLIO', lecturer: 'NOORSHAKIRA', location: 'KENARI 7 / VR ROOM' }
      ],
      'ISNIN': [
        { time: '8.00 - 10.00', subject: 'MOTION GRAFIK', lecturer: 'FAHMI', location: 'KENARI 7' },
        { time: '10.15 - 12.15', subject: 'PEMBANGUNAN PRODUK PENGIKLANAN', lecturer: 'AHMAD SOBRI', location: 'BENGKEL / KENARI 7' }
      ],
      'SELASA': [
        { time: '8.00 - 10.00', subject: 'E-PORTFOLIO', lecturer: 'NOORSHAKIRA', location: 'KENARI 7 / VR ROOM' },
        { time: '10.15 - 12.15', subject: 'PENGIKLANAN KREATIF', lecturer: 'FAEZAH', location: 'KENARI 7' },
        { time: '2.00 - 4.00', subject: 'ETIKA DALAM PENGIKLANAN', lecturer: 'NOR RIDHWAH', location: 'KENARI 14' }
      ],
      'RABU': [
        { time: '8.00 - 10.00', subject: 'PEMBANGUNAN PRODUK PENGIKLANAN', lecturer: 'AHMAD SOBRI', location: 'BENGKEL / KENARI 7' },
        { time: '2.00 - 4.00', subject: 'MOTION GRAFIK', lecturer: 'FAHMI', location: 'KENARI 7' }
      ],
      'KHAMIS': [
        { time: '10.15 - 12.15', subject: 'PENGIKLANAN KREATIF', lecturer: 'FAEZAH', location: 'KENARI 7' },
        { time: '2.00 - 5.00', subject: 'PERJUMPAAN PELAJAR BERSAMA PENASIHAT AKADEMIK', lecturer: 'SEMUA STAF', location: 'KENARI 7' }
      ]
    }
  };

  useEffect(() => {
    // Tukar key version untuk reset data kelas kepada versi v7
    const savedData = localStorage.getItem('kk_academic_data_v7');
    if (savedData) {
      setData(JSON.parse(savedData));
    } else {
      const initialData: AcademicState = {
        session: "Sesi II 2025/2026",
        takwimUrl: "#",
        classes: [
            { id: 'SPP1A', className: "SPP 1A", pdfUrl: "#" },
            { id: 'SPP2A', className: "SPP 2A", pdfUrl: "#" },
            { id: 'SPP2B', className: "SPP 2B", pdfUrl: "#" },
            { id: 'SPP3A', className: "SPP 3A", pdfUrl: "#" },
            { id: 'SMP1A', className: "SMP 1A", pdfUrl: "#" },
            { id: 'SMP2A', className: "SMP 2A", pdfUrl: "#" },
            { id: 'SMP3A', className: "SMP 3A", pdfUrl: "#" },
        ]
      };
      setData(initialData);
      localStorage.setItem('kk_academic_data_v7', JSON.stringify(initialData));
    }
  }, []);

  const filteredClasses = data.classes.filter(c => 
    c.className.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const takwimData: TakwimRow[] = [
    { week: '', date: '04/01/2026 – 10/01/2026', activities: ['PENDAFTARAN PELAJAR BAHARU / AKTIVITI SUAI KENAL', 'Semakan kedua iFRP Sesi I 2025/2026', 'Pengesahan Rancangan Mengajar oleh TPA/TP/KP/KU', 'Taklimat SPAK Pelajar Baharu', 'Pelaksanaan Latihan Industri', 'Mesyuarat Agong Persatuan Alumni'], notes: '' },
    { week: '1', date: '11/01/2026 – 17/01/2026', activities: ['Minggu Kuliah 1', 'Pendaftaran Kursus', 'Perjumpaan pelajar bersama Ketua Program SMP', 'Taklimat SPAK Penasihat Akademik'], notes: '17 Januari 2026 – Israk & Mikraj (Sabtu)' },
    { week: '2', date: '18/01/2026 – 24/01/2026', activities: ['Minggu Kuliah 2', 'Tarikh Akhir Pendaftaran Kursus'], notes: '' },
    { week: '3', date: '25/01/2026 – 31/01/2026', activities: ['Minggu Kuliah 3', 'Taklimat Interpretasi Kurikulum SPP'], notes: '' },
    { week: '4', date: '01/02/2026 – 07/02/2026', activities: ['Minggu Kuliah 4'], notes: '' },
    { week: '5', date: '08/02/2026 – 14/02/2026', activities: ['Minggu Kuliah 5', 'Taklimat LI Fasa 1 Sesi II 2026/2027'], notes: '' },
    { week: '6', date: '15/02/2026 – 21/02/2026', activities: ['Minggu Kuliah 6 (Kuliah secara dalam talian)'], notes: '17-18 Februari 2026 – Tahun Baru Cina (Selasa - Rabu)\n19 Februari 2026 – 1 Ramadan (Khamis)' },
    { week: '7', date: '22/02/2026 – 28/02/2026', activities: ['Minggu Kuliah 7', 'Pemantauan Latihan Industri', 'Lawatan Ilmiah Bagi PNP Pengajian Malaysia & Bahasa Kebangsaan A'], notes: '' },
    { week: '8', date: '01/03/2026 – 07/03/2026', activities: ['Minggu Kuliah 8', 'Semakan Pertama iFRP', 'Semakan Fail Penyelaras Kursus (FPK)', 'Penghantaran Laporan Kehadiran Kuliah Amali & Jadual Analisis CLO Penilaian Berterusan (Lampiran A) Pertengahan Semester', 'Lawatan Ke Penjara Bagi Kursus Integriti Dan Anti Rasuah (KIAR)', 'Pemantauan Latihan Industri Sesi II 2025/2026'], notes: '' },
    { week: '9', date: '08/03/2026 – 14/03/2026', activities: ['Minggu Kuliah 9', 'Laporan Pemantauan Pertama SPAk (Minggu 1 - Minggu 8) di CCMS'], notes: '' },
    { week: '10', date: '15/03/2026 – 21/03/2026', activities: ['Minggu Kuliah 10'], notes: '21-22 Mac 2026 – Hari Raya Aidilfitri (Sabtu - Ahad)' },
    { week: '', date: '22/03/2026 – 28/03/2026', activities: ['CUTI PERTENGAHAN SEMESTER'], notes: '', isBreak: true },
    { week: '11', date: '29/03/2026 – 04/04/2026', activities: ['Minggu Kuliah 11', 'Penilaian Keberkesanan SPAK oleh Pelajar', 'Lawatan Ilmiah Industri Kreatif', 'Kursus Penyediaan Resume & Persiapan Menghadapi Temuduga', 'Taklimat Latihan Industri Fasa 2 Sesi II 2026/2027'], notes: '' },
    { week: '12', date: '05/04/2026 – 11/04/2026', activities: ['Minggu Kuliah 12'], notes: '' },
    { week: '13', date: '12/04/2026 – 18/04/2026', activities: ['Minggu Kuliah 13', 'Laporan Analisis Penilaian Keberkesanan SPAk'], notes: '' },
    { week: '14', date: '19/04/2026 – 25/04/2026', activities: ['Minggu Kuliah 14', 'Minggu Akhir Pemarkahan PB (Lock CCMS)', 'Aktiviti CSR Kursus Etika Perniagaan', 'Aktiviti Jualan Kursus Pengenalan Operasi Peruncitan', 'Program Showcase Pelajar SMP 3'], notes: '' },
    { week: '', date: '26/04/2026 – 02/05/2026', activities: ['PEPERIKSAAN AKHIR SEMESTER', 'Mesyuarat Unit Sijil Pengoperasian Perniagaan', 'Laporan Pemantauan Kedua SPAk (Minggu 9 – Minggu 14)'], notes: '1 Mei 2026 – Hari Buruh (Jumaat)' },
    { week: '', date: '03/05/2026 – 09/05/2026', activities: ['PEPERIKSAAN AKHIR SEMESTER'], notes: '' },
    { week: '', date: '10/05/2026 – 16/05/2026', activities: ['PEPERIKSAAN AKHIR SEMESTER', 'Laporan penambahbaikan Kualiti Berterusan (CQI) Pelaksanaan SPAk'], notes: '' },
    { week: '', date: '17/05/2026 – 23/05/2026', activities: ['CUTI AKHIR SEMESTER'], notes: '', isBreak: true },
    { week: '', date: '24/05/2026 – 30/05/2026', activities: ['CUTI AKHIR SEMESTER', 'Minggu Akhir Pemarkahan PA (Lock CCMS)', 'Semakan Lembaran Markah'], notes: '27-28 Mei 2026 – Hari Raya Aidiladha (Rabu- Khamis)', isBreak: true },
    { week: '', date: '31/05/2026 – 06/06/2026', activities: ['CUTI AKHIR SEMESTER', 'Mesyuarat Jawatankuasa Peperiksaan Kolej', 'Papar Keputusan Rasmi'], notes: '31 Mei 2026 – Hari Wesak (Ahad)\n1 Jun 2026 – Hari Keputeraan YDP Agong (Isnin)', isBreak: true },
    { week: '', date: '07/06/2026 – 13/06/2026', activities: ['CUTI AKHIR SEMESTER', 'Semakan kedua iFRP Sesi II 2025/2026'], notes: '', isBreak: true },
    { week: '', date: '14/06/2026 – 20/06/2026', activities: ['CUTI AKHIR SEMESTER'], notes: '17 Jun 2026 – Awal Muharam (Rabu)', isBreak: true },
    { week: '', date: '21/06/2026 – 27/06/2026', activities: ['CUTI AKHIR SEMESTER', 'PENDAFTARAN PELAJAR BAHARU SESI I 2026/2027 / AKTIVITI SUAI KENAL'], notes: '', isBreak: true },
  ];

  const handlePrint = () => {
    window.print();
  };

  const getSelectedSchedule = () => {
    return selectedClassId ? classSchedules[selectedClassId] : null;
  };
  
  const selectedClassName = selectedClassId 
    ? data.classes.find(c => c.id === selectedClassId)?.className 
    : '';

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* Header Halaman */}
      <div className="text-left space-y-1">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Akademik</h1>
        <p className="text-slate-500 font-medium">Urus maklumat pengajian dan rujukan akademik anda di sini.</p>
      </div>

      {/* Bahagian Utama: Keputusan Peperiksaan */}
      <div className="grid grid-cols-1 gap-6">
        {/* Card Keputusan Peperiksaan */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center justify-between group gap-6 print:hidden">
          <div className="flex items-center gap-6">
            <div className="p-5 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform">
              <FileCheck size={40} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-bold text-slate-900">Keputusan Peperiksaan</h2>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded-full tracking-wider">
                  Peperiksaan
                </span>
              </div>
              <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-md">
                Semak slip keputusan peperiksaan akhir dan HPNM/HPN bagi setiap semester.
              </p>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <a 
              href="https://app.mypolycc.edu.my/ccms/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-10 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-100 whitespace-nowrap"
            >
              Semak Keputusan <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Seksyen Jadual: Takwim & Jadual Kelas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:hidden">
        {/* Takwim Akademik */}
        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full relative group">
          <div className="p-8 space-y-6 flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
                  <Calendar size={24} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Takwim Akademik</h2>
              </div>
            </div>
            
            <p className="text-slate-500 text-sm font-medium leading-relaxed">
              Rujukan tarikh penting perkuliahan, cuti semester, dan minggu peperiksaan.
            </p>

            <div className="pt-4 flex flex-col gap-2">
              <button 
                onClick={() => setIsTakwimOpen(true)}
                className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-100"
              >
                <Eye size={18} /> Lihat Takwim
              </button>
            </div>
          </div>
          
          <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              {data.session}
            </div>
          </div>
        </div>

        {/* Muat Turun Jadual Kelas */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <Users size={24} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Jadual Waktu Kelas</h2>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-40">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Cari kelas..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-full"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredClasses.length === 0 && (
                <div className="col-span-full py-10 text-center text-slate-400 font-medium italic">
                  Tiada kelas disenaraikan.
                </div>
              )}
              {filteredClasses.map((item) => {
                const hasSchedule = !!classSchedules[item.id];
                return (
                  <div 
                    key={item.id}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center group hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all cursor-default relative"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-600 font-bold text-xs mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      {item.className ? item.className.substring(0, 3) : '?'}
                    </div>
                    <h4 className={`font-bold text-slate-800 mb-4 ${!item.className ? 'text-slate-400 italic' : ''}`}>
                      {item.className || 'Nama Kelas'}
                    </h4>
                    
                    <div className="w-full">
                      {hasSchedule ? (
                        <button 
                          onClick={() => setSelectedClassId(item.id)}
                          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-slate-200 rounded-xl text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
                        >
                          <Eye size={14} /> Lihat Jadual
                        </button>
                      ) : (
                        <div className="w-full py-2.5 px-4 bg-slate-100 rounded-xl text-[10px] font-bold uppercase tracking-wider text-slate-400 border border-transparent cursor-not-allowed">
                          Tiada Data
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-center text-xs text-slate-400 font-medium italic">
              *Jadual tertakluk kepada perubahan semasa oleh Unit Jadual Waktu.
            </p>
          </div>
        </div>
      </div>

      {/* Takwim Modal / View */}
      {isTakwimOpen && (
        <div className="fixed inset-0 z-[1200] overflow-y-auto bg-slate-900/90 backdrop-blur-md">
          <div className="flex min-h-full items-center justify-center p-0 md:p-4 text-center md:text-left">
             <div className="bg-white w-full max-w-7xl rounded-none md:rounded-[3rem] p-4 md:p-10 shadow-2xl relative flex flex-col text-left">
                
                {/* Header Modal */}
                <div className="flex justify-between items-start mb-8 print:hidden pt-4 md:pt-0">
                    <div className="space-y-2">
                        <h2 className="text-xl md:text-3xl font-black uppercase text-slate-900">Takwim Akademik</h2>
                        <p className="text-slate-500 font-medium text-sm md:text-base">{data.session}</p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={handlePrint} className="p-2 md:p-3 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-full transition-all" title="Cetak / Simpan PDF">
                            <Printer size={20}/>
                        </button>
                        <button onClick={() => setIsTakwimOpen(false)} className="p-2 md:p-3 bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600 rounded-full transition-all">
                            <X size={20}/>
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto print:overflow-visible">
                    {/* Print Header - Only visible when printing */}
                    <div className="hidden print:block mb-8 text-center">
                        <h1 className="text-2xl font-black uppercase">TAKWIM PdP KOLEJ KOMUNITI KULIM</h1>
                        <h2 className="text-xl font-bold uppercase text-slate-600">{data.session}</h2>
                    </div>

                    <table className="w-full text-left border-collapse border border-slate-200 text-xs md:text-sm min-w-[600px] md:min-w-full">
                        <thead>
                            <tr className="bg-slate-100 text-slate-900 uppercase text-[10px] md:text-xs font-black tracking-wider text-center">
                                <th className="border border-slate-200 p-2 md:p-3 w-16">Minggu</th>
                                <th className="border border-slate-200 p-2 md:p-3 w-28 md:w-32">Tarikh</th>
                                <th className="border border-slate-200 p-2 md:p-3">Aktiviti</th>
                                <th className="border border-slate-200 p-2 md:p-3 w-32 md:w-40">Catatan</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-700">
                            {takwimData.map((row, index) => (
                                <tr key={index} className={row.isBreak ? 'bg-red-50' : (index % 2 === 0 ? 'bg-white' : 'bg-slate-50')}>
                                    <td className="border border-slate-200 p-2 md:p-3 text-center font-bold">{row.week}</td>
                                    <td className="border border-slate-200 p-2 md:p-3 text-center whitespace-nowrap font-medium text-[10px] md:text-xs">{row.date}</td>
                                    <td className="border border-slate-200 p-2 md:p-3">
                                        <ul className="list-none space-y-1">
                                            {row.activities.map((act, i) => (
                                                <li key={i} className={`flex items-start gap-2 ${i === 0 && row.activities.length > 1 ? 'font-bold mb-1 uppercase' : ''}`}>
                                                    {row.activities.length > 1 && i > 0 && <span className="text-slate-400 mt-1.5">•</span>}
                                                    <span>{act}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </td>
                                    <td className="border border-slate-200 p-2 md:p-3 text-[10px] md:text-xs italic text-slate-500 whitespace-pre-line text-center">{row.notes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    
                    <div className="mt-8 flex justify-between text-xs font-bold text-slate-600">
                        <div>
                            <p>Disediakan oleh:</p>
                            <p className="mt-10 uppercase">SITI JARIAH BINTI SAHAR</p>
                            <p>Pegawai Kualiti</p>
                        </div>
                        <div className="text-right">
                             <p>Disahkan oleh:</p>
                            <p className="mt-10 uppercase">RIZAL KASYRNO BIN GHAZALI</p>
                            <p>Pengarah</p>
                            <p>Kolej Komuniti Kulim</p>
                            <p className="mt-2">Tarikh: 14.12.2025</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 print:hidden">
                    <button onClick={() => setIsTakwimOpen(false)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs hover:bg-slate-800 transition-all">Tutup</button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Schedule Detail Modal */}
      {selectedClassId && getSelectedSchedule() && (
        <div className="fixed inset-0 z-[1200] overflow-y-auto bg-slate-900/90 backdrop-blur-md">
          <div className="flex min-h-full items-center justify-center p-0 md:p-4 text-center md:text-left">
            <div className="bg-white w-full max-w-5xl rounded-none md:rounded-[3rem] p-4 md:p-10 shadow-2xl relative flex flex-col text-left">
              
              <div className="flex justify-between items-start mb-8 print:hidden pt-4 md:pt-0">
                  <div className="space-y-1">
                      <h2 className="text-xl md:text-3xl font-black uppercase text-slate-900">Jadual Waktu: {selectedClassName}</h2>
                      <p className="text-slate-500 font-medium text-sm md:text-base">Sesi II 2025/2026</p>
                  </div>
                  <div className="flex gap-2">
                      <button onClick={handlePrint} className="p-2 md:p-3 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-full transition-all" title="Cetak">
                          <Printer size={20}/>
                      </button>
                      <button onClick={() => setSelectedClassId(null)} className="p-2 md:p-3 bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600 rounded-full transition-all">
                          <X size={20}/>
                      </button>
                  </div>
              </div>

              {/* Print Header */}
              <div className="hidden print:block mb-8 text-center">
                  <h1 className="text-2xl font-black uppercase">JADUAL WAKTU KELAS</h1>
                  <h2 className="text-xl font-bold uppercase text-slate-600">{selectedClassName} - SESI II 2025/2026</h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:gap-8">
                {['AHAD', 'ISNIN', 'SELASA', 'RABU', 'KHAMIS'].map(day => {
                  const slots = getSelectedSchedule()![day];
                  if (!slots) return null;

                  return (
                    <div key={day} className="flex flex-col md:flex-row gap-4 md:gap-0 border-b border-slate-100 pb-6 last:border-0 last:pb-0 break-inside-avoid">
                      <div className="md:w-32 shrink-0">
                        <div className="inline-flex md:flex px-3 py-1 bg-slate-900 text-white rounded-lg text-xs font-black uppercase tracking-widest w-fit">
                          {day}
                        </div>
                      </div>
                      <div className="flex-1 space-y-3">
                        {slots.map((slot, idx) => (
                          <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:border-indigo-200 hover:shadow-sm transition-all">
                             <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm w-32 shrink-0">
                                <Clock size={16} /> {slot.time}
                             </div>
                             <div className="flex-1">
                                <h4 className="font-bold text-slate-900 uppercase text-sm md:text-base">{slot.subject}</h4>
                                <div className="flex flex-col gap-1 mt-1.5">
                                    {slot.lecturer && (
                                    <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase">
                                        <User size={12} className="text-indigo-500" /> {slot.lecturer}
                                    </div>
                                    )}
                                    {slot.location && (
                                    <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase">
                                        <MapPin size={12} className="text-rose-500" /> {slot.location}
                                    </div>
                                    )}
                                </div>
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 print:hidden">
                  <button onClick={() => setSelectedClassId(null)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs hover:bg-slate-800 transition-all">Tutup</button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AcademicView;
