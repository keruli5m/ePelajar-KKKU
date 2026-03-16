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
} from 'lucide-react';

import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, requestNotificationPermission, onMessageListener } from './firebase';
import { Announcement, ImportantDate, Activity } from './types';
import DashboardView from './components/DashboardView';
import AcademicView from './components/AcademicView';
import FormsView from './components/FormsView';
import BantuanView from './components/BantuanView';
import ActivitiesView from './components/ActivitiesView';
import DirectoryView from './components/DirectoryView';
import NoticeBoardView from './components/NoticeBoardView';
import AdminPanel from './AdminPanel';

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
  const [notifStatus, setNotifStatus] = useState<'default' | 'granted' | 'denied'>('default');

  const importantDates: ImportantDate[] = [
    { id: '1', label: 'Pendaftaran Pelajar Baharu', date: '4 Jan 2026' },
    { id: '2', label: 'Mula Kuliah Sesi II', date: '11 Jan 2026' },
    { id: '3', label: 'Cuti Pertengahan Semester', date: '22 - 28 Mac 2026' },
    { id: '4', label: 'Peperiksaan Akhir Semester', date: '26 Apr - 16 Mei 2026' },
    { id: '5', label: 'Cuti Akhir Semester', date: 'Mula 17 Mei 2026' },
  ];

  const handleAllowNotification = async () => {
    await requestNotificationPermission();
    setNotifStatus(Notification.permission as any);
  };

  useEffect(() => {
    // Check existing permission status
    if ('Notification' in window) {
      setNotifStatus(Notification.permission as any);
    }

    // Listen for foreground notifications
    onMessageListener().then((payload: any) => {
      alert(`🔔 ${payload.notification.title}\n${payload.notification.body}`);
    });

    // Listen Firestore - Hebahan
    const annQuery = query(collection(db, 'hebahan'), orderBy('date', 'desc'));
    const unsubAnn = onSnapshot(annQuery, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        title: doc.data().title || 'Tiada Tajuk',
        date: doc.data().date || '',
        category: doc.data().category || 'UMUM',
        content: doc.data().content || ''
      }));
      setAnnouncements(data);
    });

    // Listen Firestore - Aktiviti
    const actQuery = query(collection(db, 'aktiviti'), orderBy('date', 'desc'));
    const unsubAct = onSnapshot(actQuery, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        title: doc.data().title || 'Tiada Tajuk',
        date: doc.data().date || '',
        time: doc.data().time || '',
        location: doc.data().location || '',
        description: doc.data().description || ''
      }));
      setActivities(data);
    });

    if (window.innerWidth < 1024) setIsSidebarOpen(false);

    return () => {
      unsubAnn();
      unsubAct();
    };
  }, []);

  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        <Routes>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={
            <>
              <Navigation 
                isSidebarOpen={isSidebarOpen} 
                setIsSidebarOpen={setIsSidebarOpen} 
              />
              <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-hidden">
                <header className="h-20 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between shrink-0 z-40 relative w-full">
                  <div className="flex items-center justify-start w-14">
                    <button 
                      onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                      className="p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-all active:scale-95"
                      aria-label="Menu"
                    >
                      <Menu size={28} />
                    </button>
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center text-center min-w-0 px-2">
                    <span className="text-sm md:text-base font-black text-indigo-600 tracking-tight leading-tight uppercase whitespace-nowrap">SISTEM E-PELAJAR</span>
                    <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 whitespace-nowrap">Kolej Komuniti Kulim</span>
                  </div>
                  <div className="flex items-center gap-2 w-14 justify-end">
                    <button
                      onClick={handleAllowNotification}
                      className="p-2 hover:bg-slate-100 rounded-xl transition-all text-lg"
                      title={notifStatus === 'granted' ? 'Notification dibenarkan' : 'Allow Notification'}
                    >
                      {notifStatus === 'granted' ? '🔔' : '🔕'}
                    </button>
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
                        onRefresh={() => {}}
                        isRefreshing={false}
                      />
                    } />
                    <Route path="/akademik" element={<div className="p-4 lg:p-8"><AcademicView /></div>} />
                    <Route path="/aktiviti" element={<ActivitiesView activities={activities} />} />
                    <Route path="/direktori" element={<DirectoryView />} />
                    <Route path="/borang" element={<div className="p-4 lg:p-8"><FormsView /></div>} />
                    <Route path="/bantuan" element={<div className="p-4 lg:p-8"><BantuanView /></div>} />
                    <Route path="/papan-kenyataan" element={<NoticeBoardView announcements={announcements} />} />
                  </Routes>
                </div>
              </main>
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
