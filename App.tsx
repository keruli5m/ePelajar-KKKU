
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardList as FormsIcon, 
  HeartHandshake as BantuanIcon, 
  Calendar as ActivityIcon,
  Users as DirectoryIcon,
  Menu,
  X,
  GraduationCap,
  RotateCw
} from 'lucide-react';

import { Announcement, ImportantDate, Activity } from './types';
import DashboardView from './components/DashboardView';
import AcademicView from './components/AcademicView';
import FormsView from './components/FormsView';
import BantuanView from './components/BantuanView';
import ActivitiesView from './components/ActivitiesView';
import DirectoryView from './components/DirectoryView';
import NoticeBoardView from './components/NoticeBoardView';

interface NavigationProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Navigation: React.FC<NavigationProps> = ({ isSidebarOpen, setIsSidebarOpen }) => {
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
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside 
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out flex flex-col shadow-xl lg:shadow-none`}
      >
        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-100">
                <GraduationCap size={26} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-slate-800 tracking-tight leading-none">ePelajar</span>
                <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase mt-1">KKKULIM</span>
              </div>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-slate-600 p-1">
              <X size={20} />
            </button>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-1 overflow-y-auto no-scrollbar">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => { if (window.innerWidth < 1024) setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path 
                  ? item.theme === 'amber' 
                    ? 'bg-amber-50 text-amber-700 font-bold' 
                    : 'bg-indigo-50 text-indigo-700 font-bold shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700 font-medium'
              }`}
            >
              <item.icon size={20} className={location.pathname === item.path ? '' : 'text-slate-400'} />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4 text-center">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Portal Sehenti Pelajar</p>
          </div>
        </div>
      </aside>
    </>
  );
};

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [importantDates, setImportantDates] = useState<ImportantDate[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Fungsi Parse CSV Robust (Regex)
  const parseCSV = (csvText: string) => {
    const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length === 0) return [];

    // Ambil header dan bersihkan
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/^"|"$/g, ''));

    return lines.slice(1).map(line => {
      // Regex untuk split CSV handling quotes dan commas dalam quotes
      const values = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(val => 
        val.trim().replace(/^"|"$/g, '').replace(/""/g, '"')
      );

      const entry: any = {};
      headers.forEach((header, index) => {
        entry[header] = values[index] || '';
      });
      return entry;
    });
  };

  const fetchData = async () => {
    setIsRefreshing(true);
    try {
      const timestamp = Date.now();
      // Use corsproxy.io as it is often more reliable for Google Sheets
      const proxyBase = 'https://corsproxy.io/?';
      
      // 1. Fetch Hebahan (Announcements)
      const annTarget = `https://docs.google.com/spreadsheets/d/e/2PACX-1vSPWN-2m2uVb53ty4YaUJFCgBq5vzi1zBmXvREspuWlan3FudxTjxP1DvqcNSytiGN30baD-v2t8qzn/pub?gid=0&single=true&output=csv`;
      // Append timestamp to the target URL *before* encoding to ensure it busts the cache at the source
      const annUrl = `${proxyBase}${encodeURIComponent(`${annTarget}&t=${timestamp}`)}`;
      
      const annRes = await fetch(annUrl, { cache: 'no-store' });
      if (!annRes.ok) throw new Error('Failed to fetch announcements');
      const annText = await annRes.text();
      
      const parsedAnn = parseCSV(annText).map((row: any, index: number) => ({
        id: `ann-${index}`,
        title: row.tajuk || 'Tiada Tajuk',
        date: row.tarikh || '',
        category: row.kategori || 'UMUM',
        content: row.deskripsi || ''
      }));
      setAnnouncements(parsedAnn);

      // 2. Fetch Aktiviti (Activities)
      const actTarget = `https://docs.google.com/spreadsheets/d/e/2PACX-1vSPWN-2m2uVb53ty4YaUJFCgBq5vzi1zBmXvREspuWlan3FudxTjxP1DvqcNSytiGN30baD-v2t8qzn/pub?gid=513107008&single=true&output=csv`;
      const actUrl = `${proxyBase}${encodeURIComponent(`${actTarget}&t=${timestamp}`)}`;
      
      const actRes = await fetch(actUrl, { cache: 'no-store' });
      if (!actRes.ok) throw new Error('Failed to fetch activities');
      const actText = await actRes.text();
      
      const parsedAct = parseCSV(actText).map((row: any, index: number) => ({
        id: `act-${index}`,
        title: row.program || 'Tiada Tajuk',
        date: row.tarikh || '',
        time: row.waktu || '',
        location: row.lokasi || '',
        description: row.deskripsi || ''
      }));
      setActivities(parsedAct);

    } catch (error) {
      console.error('Gagal mengambil data:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchData();

    // Set Important Dates (Static)
    const staticDates = [
      { id: '1', label: 'Pendaftaran Pelajar Baharu', date: '4 Jan 2026' },
      { id: '2', label: 'Mula Kuliah Sesi II', date: '11 Jan 2026' },
      { id: '3', label: 'Cuti Pertengahan Semester', date: '22 - 28 Mac 2026' },
      { id: '4', label: 'Peperiksaan Akhir Semester', date: '26 Apr - 16 Mei 2026' },
      { id: '5', label: 'Cuti Akhir Semester', date: 'Mula 17 Mei 2026' },
    ];
    setImportantDates(staticDates);

    // Initial State Fallback (Updated)
    const savedActs = localStorage.getItem('kk_activities_v5');
    const initialActs = savedActs ? JSON.parse(savedActs) : [
      { 
        id: '1', 
        title: "Ceramah Ihya' Ramadhan", 
        date: '8 Mac 2026', 
        time: '10:00 AM - 12:00 PM', 
        location: 'Bilik Persidangan', 
        description: "Ceramah Ihya’ Ramadan merupakan program pengisian rohani yang dianjurkan sempena bulan Ramadan bagi meningkatkan penghayatan ibadah, memperkukuh akhlak serta menyemai nilai integriti dalam kalangan warga kolej. Ceramah ini memberi penekanan kepada hikmah Ramadan, kepentingan puasa, pengurusan masa, serta pembentukan sahsiah diri sebagai pelajar dan penjawat awam yang beretika.\n\nKehadiran adalah diwajibkan kepada semua pelajar beragama Islam dan digalakkan kepada semua staf serta pelajar lain sebagai tanda sokongan dan pengukuhan ukhuwah warga kolej." 
      }
    ];
    setActivities(initialActs);
    localStorage.setItem('kk_activities_v5', JSON.stringify(initialActs));
    
    const savedAnn = localStorage.getItem('kk_announcements_v4');
    const initialAnn = savedAnn ? JSON.parse(savedAnn) : [
      { 
        id: '2', 
        title: "Tatacara pemakaian pelajar kekal", 
        date: '23 Feb 2026', 
        category: 'HEP', 
        content: "Tatacara pemakaian pelajar kekal walaupun cuaca panas di bulan Ramadan" 
      },
      { 
        id: '1', 
        title: "Kuliah PdP 'Online' Sempena Tahun Baru Cina 2026", 
        date: '15 - 16 Feb 2026', 
        category: 'AKADEMIK', 
        content: "Pelaksanaan kaedah Penyampaian Pengajaran dan Pembelajaran secara dalam talian (PdPDT) akan diadakan pada 15–16 Februari 2026 (Ahad–Isnin) sempena sambutan Tahun Baharu Cina 2026. Semua pensyarah dikehendaki menjalankan sesi PdP secara dalam talian sama ada secara segerak (synchronous) atau tidak segerak (asynchronous) melalui platform CIDOS selaras dengan garis panduan yang berkuat kuasa. Pelaksanaan ini bertujuan memastikan kesinambungan proses pembelajaran tanpa menjejaskan takwim akademik." 
      }
    ];
    setAnnouncements(initialAnn);
    localStorage.setItem('kk_announcements_v4', JSON.stringify(initialAnn));

    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  }, []);

  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        <Navigation 
          isSidebarOpen={isSidebarOpen} 
          setIsSidebarOpen={setIsSidebarOpen} 
        />
        <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-hidden">
          
          {/* HEADER */}
          <header className="h-20 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between shrink-0 z-40 relative w-full">
            
            {/* KIRI: Toggle Sidebar */}
            <div className="flex items-center justify-start w-14">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-all active:scale-95"
                aria-label="Menu"
              >
                <Menu size={28} />
              </button>
            </div>
            
            {/* TENGAH: Teks Identiti Sistem */}
            <div className="flex-1 flex flex-col items-center justify-center text-center min-w-0 px-2">
              <span className="text-sm md:text-base font-black text-indigo-600 tracking-tight leading-tight uppercase whitespace-nowrap">SISTEM E-PELAJAR</span>
              <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 whitespace-nowrap">Kolej Komuniti Kulim</span>
            </div>

            {/* KANAN: Kosong */}
            <div className="flex justify-end w-14">
            </div>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar">
            <Routes>
              <Route path="/" element={
                <DashboardView 
                  tasks={[]} notes={[]} onViewChange={() => {}} 
                  activities={activities}
                  announcements={announcements}
                  importantDates={importantDates}
                  onRefresh={fetchData}
                  isRefreshing={isRefreshing}
                />
              } />
              <Route path="/akademik" element={<div className="p-4 lg:p-8"><AcademicView /></div>} />
              <Route path="/aktiviti" element={
                <ActivitiesView activities={activities} />
              } />
              <Route path="/direktori" element={<DirectoryView />} />
              <Route path="/borang" element={<div className="p-4 lg:p-8"><FormsView /></div>} />
              <Route path="/bantuan" element={<div className="p-4 lg:p-8"><BantuanView /></div>} />
              <Route path="/papan-kenyataan" element={
                <NoticeBoardView announcements={announcements} />
              } />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
