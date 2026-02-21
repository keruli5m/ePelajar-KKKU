
import { GraduationCap, FileCheck, Calendar, Download, FileText } from 'lucide-react';

export const academicData = {
  ccms: {
    title: "CCMS",
    subtitle: "Sistem Pengurusan Kolej Komuniti",
    url: "https://app.mypolycc.edu.my/ccms/",
  },
  examResults: {
    title: "Keputusan Peperiksaan",
    description: "Semak slip keputusan peperiksaan akhir dan HPNM/HPN bagi setiap semester.",
    url: "https://app.mypolycc.edu.my/ccms/",
  },
  takwim: {
    title: "Takwim Akademik",
    description: "Rujukan tarikh penting perkuliahan, cuti semester, dan minggu peperiksaan.",
    pdfUrl: "#", // Letakkan pautan PDF takwim di sini
    updatedAt: "Sesi II 2024/2025"
  },
  classSchedules: [
    { className: "SKE 1A", pdfUrl: "#" },
    { className: "SKE 1B", pdfUrl: "#" },
    { className: "SKE 2A", pdfUrl: "#" },
    { className: "SKE 3A", pdfUrl: "#" },
    { className: "STM 1A", pdfUrl: "#" },
    { className: "STM 2A", pdfUrl: "#" },
  ]
};
