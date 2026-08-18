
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
import { Analytics } from '@vercel/analytics/react';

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

// Pinned Official Items for Sesi I 2026/2027
const PINNED_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'pinned-ann-1',
    title: 'Program TW1ST untuk Pelajar Semester 1',
    date: '20 Ogos 2026 (Khamis)',
    category: 'PROGRAM',
    content: 'Program TW1ST (Together We Strive Towards Success) bagi pendedahan awal dan orientasi akademik pelajar baharu.\n\n• Tarikh: 20 Ogos 2026 (Khamis)\n• Waktu: 8.00 pagi hingga 1.00 tengah hari\n• Lokasi: Akan dimaklumkan\n• Sasaran: Pelajar Semester 1 sahaja'
  },
  {
    id: 'pinned-ann-2',
    title: 'Ceramah Maulidur Rasul',
    date: '20 Ogos 2026 (Khamis)',
    category: 'KEROHANIAN',
    content: 'Ceramah Maulidur Rasul sempena memperingati keputeraan Nabi Muhammad SAW bagi menyemai nilai sahsiah dan rohani pelajar.\n\n• Tarikh: 20 Ogos 2026 (Khamis)\n• Waktu: Jam 2.00 petang\n• Lokasi: Akan dimaklumkan\n• Sasaran: Semua pelajar beragama Islam sahaja'
  },
  {
    id: 'pinned-ann-3',
    title: 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 x Akademi Kenegaraan Negara',
    date: '24 - 26 Ogos 2026',
    category: 'KEM SISWA',
    content: 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 anjuran bersama Akademi Kenegaraan Malaysia bagi memupuk jati diri, daya kepimpinan, dan semangat patriotisme siswa.\n\n• Tarikh: 24 hingga 26 Ogos 2026\n• Waktu: Akan dimaklumkan\n• Lokasi: Akan dimaklumkan\n• Sasaran: Pelajar Semester 1 sahaja'
  }
];

const PINNED_ACTIVITIES: Activity[] = [
  {
    id: 'pinned-act-1',
    title: 'Program TW1ST untuk Pelajar Semester 1',
    date: '20 Ogos 2026 (Khamis)',
    time: '8.00 pagi - 1.00 tengah hari',
    location: 'Akan dimaklumkan',
    description: 'Program TW1ST (Together We Strive Towards Success) memberi bimbingan dan pendedahan awal pengajian kepada pelajar baharu Semester 1. Sasaran: Pelajar Semester 1 sahaja.'
  },
  {
    id: 'pinned-act-2',
    title: 'Ceramah Maulidur Rasul',
    date: '20 Ogos 2026 (Khamis)',
    time: '2.00 petang',
    location: 'Akan dimaklumkan',
    description: 'Ceramah Maulidur Rasul sempena sambutan Maulidur Rasul peringkat kolej bagi memantapkan sahsiah dan kefahaman ibadah. Sasaran: Semua pelajar beragama Islam sahaja.'
  },
  {
    id: 'pinned-act-3',
    title: 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 x Akademi Kenegaraan Negara',
    date: '24 - 26 Ogos 2026',
    time: 'Akan dimaklumkan',
    location: 'Akan dimaklumkan',
    description: 'Kem Minggu Transformasi Siswa Sesi I 2026/2027 dengan kerjasama Akademi Kenegaraan Malaysia bagi memupuk jati diri, disiplin dan kepimpinan mahasiswa baharu. Sasaran: Pelajar Semester 1 sahaja.'
  }
];

// Helper normalizer for deduplication
const normalizeKey = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '');

const mergeAnnouncements = (pinned: Announcement[], fetched: Announcement[]): Announcement[] => {
  const seen = new Set<string>();
  const merged: Announcement[] = [];

  pinned.forEach(item => {
    const key = `${normalizeKey(item.title)}_${normalizeKey(item.date)}`;
    seen.add(key);
    merged.push(item);
  });

  fetched.forEach(item => {
    if (!item.title || item.title === 'Tiada Tajuk') return;
    const key = `${normalizeKey(item.title)}_${normalizeKey(item.date)}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(item);
    }
  });

  return merged;
};

const mergeActivities = (pinned: Activity[], fetched: Activity[]): Activity[] => {
  const seen = new Set<string>();
  const merged: Activity[] = [];

  pinned.forEach(item => {
    const key = `${normalizeKey(item.title)}_${normalizeKey(item.date || '')}`;
    seen.add(key);
    merged.push(item);
  });

  fetched.forEach(item => {
    if (!item.title || item.title === 'Tiada Tajuk') return;
    const key = `${normalizeKey(item.title)}_${normalizeKey(item.date || '')}`;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(item);
    }
  });

  return merged;
};

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activities, setActivities] = useState<Activity[]>(PINNED_ACTIVITIES);
  const [announcements, setAnnouncements] = useState<Announcement[]>(PINNED_ANNOUNCEMENTS);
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
      const annUrl = `${proxyBase}${encodeURIComponent(`${annTarget}&t=${timestamp}`)}`;
      
      let fetchedAnn: Announcement[] = [];
      try {
        const annRes = await fetch(annUrl, { cache: 'no-store' });
        if (annRes.ok) {
          const annText = await annRes.text();
          fetchedAnn = parseCSV(annText).map((row: any, index: number) => ({
            id: `ann-${index}`,
            title: row.tajuk || row['tajuk hebahan'] || 'Tiada Tajuk',
            date: row.tarikh || row['tarikh hebahan'] || '',
            category: row.kategori || 'UMUM',
            content: row.deskripsi || row['deskripsi hebahan'] || ''
          }));
        }
      } catch (e) {
        console.warn('Gagal memuat turun hebahan dari Google Sheets, menggunakan data rasmi:', e);
      }
      
      const mergedAnn = mergeAnnouncements(PINNED_ANNOUNCEMENTS, fetchedAnn);
      setAnnouncements(mergedAnn);
      localStorage.setItem('kk_announcements_v8', JSON.stringify(mergedAnn));

      // 2. Fetch Aktiviti (Activities)
      const actTarget = `https://docs.google.com/spreadsheets/d/e/2PACX-1vSPWN-2m2uVb53ty4YaUJFCgBq5vzi1zBmXvREspuWlan3FudxTjxP1DvqcNSytiGN30baD-v2t8qzn/pub?gid=513107008&single=true&output=csv`;
      const actUrl = `${proxyBase}${encodeURIComponent(`${actTarget}&t=${timestamp}`)}`;
      
      let fetchedAct: Activity[] = [];
      try {
        const actRes = await fetch(actUrl, { cache: 'no-store' });
        if (actRes.ok) {
          const actText = await actRes.text();
          fetchedAct = parseCSV(actText).map((row: any, index: number) => ({
            id: `act-${index}`,
            title: row.program || row.tajuk || 'Tiada Tajuk',
            date: row.tarikh || '',
            time: row.waktu || 'Akan dimaklumkan',
            location: row.lokasi || 'Akan dimaklumkan',
            description: row.deskripsi || ''
          }));
        }
      } catch (e) {
        console.warn('Gagal memuat turun aktiviti dari Google Sheets, menggunakan data rasmi:', e);
      }
      
      const mergedAct = mergeActivities(PINNED_ACTIVITIES, fetchedAct);
      setActivities(mergedAct);
      localStorage.setItem('kk_activities_v8', JSON.stringify(mergedAct));

    } catch (error) {
      console.error('Gagal mengambil data:', error);
      setAnnouncements(PINNED_ANNOUNCEMENTS);
      setActivities(PINNED_ACTIVITIES);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    // Set Important Dates (Static - Sesi I 2026/2027)
    const staticDates: ImportantDate[] = [
      { id: '1', label: 'Pendaftaran Pelajar Baharu / Aktiviti Suai Kenal', date: '21–27 Jun 2026' },
      { id: '2', label: 'Mula Kuliah Sesi I', date: '28 Jun 2026' },
      { id: '3', label: 'Cuti Pertengahan Semester', date: '30 Ogos–5 September 2026' },
      { id: '4', label: 'Minggu Ulang Kaji', date: '11–17 Oktober 2026' },
      { id: '5', label: 'Peperiksaan Akhir Semester', date: '18 Oktober–7 November 2026' },
      { id: '6', label: 'Cuti Akhir Semester', date: '8–21 November 2026' },
    ];
    setImportantDates(staticDates);
    localStorage.setItem('kk_dates_v8', JSON.stringify(staticDates));

    // Load initial cached or pinned data
    const savedAnn = localStorage.getItem('kk_announcements_v8');
    if (savedAnn) {
      try {
        const parsed = JSON.parse(savedAnn);
        setAnnouncements(mergeAnnouncements(PINNED_ANNOUNCEMENTS, parsed));
      } catch {
        setAnnouncements(PINNED_ANNOUNCEMENTS);
      }
    } else {
      setAnnouncements(PINNED_ANNOUNCEMENTS);
    }

    const savedActs = localStorage.getItem('kk_activities_v8');
    if (savedActs) {
      try {
        const parsed = JSON.parse(savedActs);
        setActivities(mergeActivities(PINNED_ACTIVITIES, parsed));
      } catch {
        setActivities(PINNED_ACTIVITIES);
      }
    } else {
      setActivities(PINNED_ACTIVITIES);
    }

    // Initial live fetch
    fetchData();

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
      <Analytics />
    </Router>
  );
};

export default App;
