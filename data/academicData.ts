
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
    updatedAt: "Sesi I 2026/2027"
  },
  classSchedules: [
    { className: "SPP 1A", pdfUrl: "#" },
    { className: "SPP 1B", pdfUrl: "#" },
    { className: "SPP 2A", pdfUrl: "#" },
    { className: "SPP 3A", pdfUrl: "#" },
    { className: "SPP 3B", pdfUrl: "#" },
    { className: "SMP 1A", pdfUrl: "#" },
    { className: "SMP 2A", pdfUrl: "#" },
    { className: "SMP 3A", pdfUrl: "#" },
  ]
};
