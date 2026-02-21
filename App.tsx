import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, ClipboardList as FormsIcon, 
  HeartHandshake as BantuanIcon, Calendar as ActivityIcon,
  Users as DirectoryIcon, Menu, X, GraduationCap
} from 'lucide-react';

import { Announcement, ImportantDate, Activity } from './types';
import DashboardView from './components/DashboardView';
import AcademicView from './components/AcademicView';
import FormsView from './components/FormsView';
import BantuanView from './components/BantuanView';
import ActivitiesView from './components/ActivitiesView';
import DirectoryView from './components/DirectoryView';
import NoticeBoardView from './components/NoticeBoardView';

const parseCSV = (text: string) => {
  const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
  if (lines.length === 0) return [];
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  return lines.slice(1).map((line, index) => {
    const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
    const data = matches.map(m => m.replace(/^"|"$/g, '').trim());
    const obj: any = { id: String(index + 1) };
    headers.forEach((header, i) => { obj[header] = data[i] || ''; });
    return obj;
  });
};

const Navigation: React.FC<{ isSidebarOpen: boolean; setIsSidebarOpen: any }> = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const location = useLocation();
  const navigation = [
    { name: 'Utama', icon: LayoutDashboard, path: '/' },
    { name: 'Akademik', icon: BookOpen, path: '/akademik' },
    { name: 'Aktiviti', icon: ActivityIcon, path: '/aktiviti', theme: 'amber' },
    { name: 'Borang', icon: FormsIcon, path: '/borang' },
    { name: 'Bantuan', icon: BantuanIcon, path: '/bantuan' },
    { name: 'Direktori', icon: DirectoryIcon, path: '/direktori' },
  ];

  return (
    <>
      {isSidebarOpen && <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />}
      <aside className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transition-transform duration-300 flex flex-col shadow-xl lg:shadow-none`}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-100"><GraduationCap size={26} /></div>
          <div className="flex flex-col text-left">
            <span className="text-xl font-black text-slate-800 tracking-tight leading-none">ePelajar</span>
            <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase mt-1">KKKULIM</span>
          </div>
        </div>
        <nav className="flex-1 px-4 mt-4 space-y-1 overflow-y-auto no-scrollbar">
          {navigation.map((item) => (
            <Link key={item.name} to={item.path} onClick={() => { if (window.innerWidth < 1024) setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === item.path ? 'bg-indigo-50 text-indigo-700 font-bold shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}>
              <item.icon size={20} /> {item.name}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
};

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [importantDates] = useState<ImportantDate[]>([
    { id: '1', label: 'Pendaftaran Pelajar Baharu', date: '4 Jan 2026' },
    { id: '2', label: 'Mula Kuliah Sesi II', date: '11 Jan 2026' },
    { id: '3', label: 'Cuti Pertengahan Semester', date: '22 - 28 Mac 2026' },
    { id: '4', label: 'Peperiksaan Akhir Semester', date: '26 Apr - 16 Mei 2026' },
    { id: '5', label: 'Cuti Akhir Semester', date: 'Mula 17 Mei 2026' },
  ]);

useEffect(() => {
    const fetchData = async () => {
      try {
        // Kita tambah timestamp di hujung link untuk paksa Google bagi data paling segar (bypass cache)
        const timestamp = new Date().getTime();
        const urlH = `https://docs.google.com/spreadsheets/d/e/2PACX-1vSPWN-2m2uVb53ty4YaUJFCgBq5vzi1zBmXvREspuWlan3FudxTjxP1DvqcNSytiGN30baD-v2t8qzn/pub?gid=0&single=true&output=csv&t=${timestamp}`;
        const urlA = `https://docs.google.com/spreadsheets/d/e/2PACX-1vSPWN-2m2uVb53ty4YaUJFCgBq5vzi1zBmXvREspuWlan3FudxTjxP1DvqcNSytiGN30baD-v2t8qzn/pub?gid=513107008&single=true&output=csv&t=${timestamp}`;

        const [resH, resA] = await Promise.all([
          fetch(urlH),
          fetch(urlA)
        ]);

        if (!resH.ok || !resA.ok) throw new Error("Gagal akses Google Sheets");

        const textH = await resH.text();
        const textA = await resA.text();

        // Debug: Kita hantar data ke console untuk pastikan data sampai
        console.log("Hebahan Raw:", textH);
        console.log("Aktiviti Raw:", textA);

        const dataH = parseCSV(textH);
        const dataA = parseCSV(textA);

        if (dataH.length > 0) {
          setAnnouncements(dataH.map(h => ({
            id: h.id || Math.random().toString(),
            title: h.tajuk || 'Tiada Tajuk',
            date: h.tarikh || '',
            category: 'UMUM',
            content: h.deskripsi || ''
          })));
        }

        if (dataA.length > 0) {
          setActivities(dataA.map(a => ({
            id: a.id || Math.random().toString(),
            title: a.program || 'Aktiviti',
            date: a.tarikh || '',
            time: a.waktu || '',
            location: 'KK Kulim',
            description: a.deskripsi || ''
          })));
        }
      } catch (e) {
        console.error("Error tarik data:", e);
      }
    };
    fetchData();
  }, []);

  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        <Navigation isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-hidden text-left">
          <header className="h-20 bg-white border-b flex items-center justify-between px-4 shrink-0 z-40 relative w-full">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-3 text-slate-500 hover:bg-slate-100 rounded-xl"><Menu size={28} /></button>
            <div className="flex-1 text-center">
              <span className="text-sm font-black text-indigo-600 uppercase block">SISTEM E-PELAJAR</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Kolej Komuniti Kulim</span>
            </div>
            <div className="w-14"></div>
          </header>
          <div className="flex-1 overflow-y-auto no-scrollbar">
            <Routes>
              <Route path="/" element={<DashboardView tasks={[]} notes={[]} onViewChange={() => {}} activities={activities} sessionText="Sesi II 2025/2026" announcements={announcements} importantDates={importantDates} />} />
              <Route path="/akademik" element={<AcademicView />} />
              <Route path="/aktiviti" element={<ActivitiesView activities={activities} />} />
              <Route path="/direktori" element={<DirectoryView />} />
              <Route path="/borang" element={<FormsView />} />
              <Route path="/bantuan" element={<BantuanView />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
