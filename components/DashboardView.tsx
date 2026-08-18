
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { View, Announcement, ImportantDate, QuickLink, Activity } from '../types';
import ActivityModal from './ActivityModal';
import {
  GraduationCap,
  Calendar,
  ClipboardList,
  MessageCircle,
  ChevronRight,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  RotateCw
} from 'lucide-react';
import { analyticsTracker } from '../services/analyticsTracker';

interface Props {
  tasks: any[];
  notes: any[];
  onViewChange: (view: View) => void;
  activities: Activity[];
  announcements: Announcement[];
  importantDates: ImportantDate[];
  onRefresh: () => void;
  isRefreshing: boolean;
}

const DashboardView: React.FC<Props> = ({
  activities,
  announcements,
  importantDates,
  onRefresh,
  isRefreshing
}) => {
  // Selection/Detail States
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  
  // Helper function to get Malay day and formatted date
  const getMalayDay = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const days = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
    return days[date.getDay()];
  };

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return '';
    // If it looks like a range, has Malay month or day names or brackets, return as is
    if (
      dateStr.includes(' - ') || 
      dateStr.includes('–') || 
      dateStr.includes('hingga') ||
      dateStr.includes('(') ||
      dateStr.includes('Ogos') ||
      dateStr.includes('Jun') ||
      dateStr.includes('Julai') ||
      dateStr.includes('Sep') ||
      dateStr.includes('Okt') ||
      dateStr.includes('Nov') ||
      dateStr.includes('Dis') ||
      dateStr.includes('Jan') ||
      dateStr.includes('Feb') ||
      dateStr.includes('Mac') ||
      dateStr.includes('Apr') ||
      dateStr.includes('Mei')
    ) {
      return dateStr;
    }

    const date = new Date(dateStr);
    // Check if date is valid
    if (isNaN(date.getTime())) return dateStr;

    const months = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogos', 'Sep', 'Okt', 'Nov', 'Dis'];
    const day = getMalayDay(dateStr);
    return `${day}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const quickLinks: QuickLink[] = [
    { id: 'ccms', title: 'CCMS', description: 'Sistem Pengurusan Kolej Komuniti', link: 'https://app.mypolycc.edu.my/ccms/', external: true, icon: GraduationCap, color: 'text-blue-600' },
    { id: 'jadual', title: 'Jadual Waktu', description: 'Semak jadual kuliah semester ini', link: '/akademik', external: false, icon: Calendar, color: 'text-emerald-600' },
    { id: 'borang', title: 'Borang', description: 'Muat turun borang rasmi pelajar', link: '/borang', external: false, icon: ClipboardList, color: 'text-amber-600' },
    { id: 'aduan', title: 'e-Aduan', description: 'Salurkan aduan atau cadangan', link: '/bantuan', external: false, icon: MessageCircle, color: 'text-rose-600' },
  ];

  return (
    <div className="min-h-full pb-12 animate-in fade-in duration-500 relative">
      {/* Hero Section */}
      <div className="px-4 lg:px-8 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-[2.5rem] p-10 md:p-20 text-center flex flex-col items-center shadow-2xl">
            <div className="relative z-10 space-y-6 max-w-4xl">
              <h1 className="text-[1.8rem] md:text-[3.6rem] font-black text-white tracking-tight leading-tight uppercase">SELAMAT DATANG KE PORTAL E-PELAJAR KKKULIM</h1>
              <p className="text-indigo-100/70 text-base md:text-xl font-medium mx-auto">
                Akses pantas kepada maklumat akademik, hal ehwal pelajar dan aktiviti Kolej Komuniti Kulim.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-4 mt-8 relative z-20">
                <div className="flex items-center gap-2 relative">
                    <div 
                      className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all border backdrop-blur-md bg-white/10 text-indigo-200 border-white/20"
                    >
                      SESI I 2026/2027
                    </div>
                    <button 
                      onClick={onRefresh}
                      disabled={isRefreshing}
                      className="p-2.5 rounded-full bg-white/10 text-indigo-200 border border-white/20 hover:bg-white/20 transition-all active:scale-95"
                      title="Refresh Data"
                    >
                      <RotateCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
                    </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 space-y-12">
        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map(link => (
            <Link key={link.id} to={link.link} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col group">
              <div className={`${link.color} mb-4`}><link.icon size={24} /></div>
              <h3 className="text-base font-bold text-slate-900 mb-1">{link.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{link.description}</p>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            {/* Announcements */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight">Hebahan Terkini</h2>
                  <Link to="/papan-kenyataan" className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-indigo-600">
                    Lihat Semua <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
              <div className="space-y-4">
                {announcements.slice(0, 3).map(ann => (
                  <div 
                    key={ann.id} 
                    onClick={() => {
                      setSelectedAnnouncement(ann);
                      analyticsTracker.trackEvent({
                        type: 'announcement_view',
                        label: `Hebahan: ${ann.title}`,
                        details: ann.category,
                        path: '/'
                      });
                    }} 
                    className="group relative flex items-stretch bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 transition-all overflow-hidden cursor-pointer"
                  >
                    <div className="flex-1 p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2 py-0.5 rounded-md text-[9px] font-black bg-slate-100 text-slate-600 uppercase">{ann.category}</span>
                        <div className="text-xs text-slate-400 font-bold">{formatDisplayDate(ann.date)}</div>
                      </div>
                      <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 truncate">{ann.title}</h4>
                    </div>
                    <div className="flex items-center px-4 md:px-6 border-l border-slate-50 gap-3 relative z-10">
                      <ChevronRight size={20} className="text-slate-300" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Activities */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight">Aktiviti Pelajar</h2>
                  <Link to="/aktiviti" className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-amber-600">
                    Lihat Semua <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activities.slice(0, 4).map(act => (
                  <div 
                    key={act.id} 
                    onClick={() => {
                      setSelectedActivity(act);
                      analyticsTracker.trackEvent({
                        type: 'activity_view',
                        label: `Aktiviti: ${act.title}`,
                        details: `${act.time} @ ${act.location}`,
                        path: '/'
                      });
                    }} 
                    className="group relative flex flex-col bg-white rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all overflow-hidden cursor-pointer"
                  >
                    <div className="flex-1 p-8">
                      <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl w-fit mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors"><Sparkles size={24} /></div>
                      <h3 className="text-lg md:text-2xl font-black text-slate-900 mb-4 group-hover:text-amber-600 leading-tight">{act.title}</h3>
                      <div className="text-slate-500 text-xs font-bold uppercase pt-6 border-t border-slate-50 space-y-2">
                        {act.date && <div className="flex items-center gap-2"><Calendar size={14} className="text-amber-500" /> {act.date.includes('-') ? formatDisplayDate(act.date) : act.date}</div>}
                        <div className="flex items-center gap-2"><Clock size={14} className="text-amber-500" /> {act.time}</div>
                        <div className="flex items-center gap-2"><MapPin size={14} className="text-amber-500" /> {act.location}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-10">
            {/* Important Dates */}
            <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden h-fit">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-lg font-black uppercase flex items-center gap-2 tracking-tight"><Calendar size={20} className="text-indigo-400" /> Tarikh Penting</h2>
              </div>
              <div className="space-y-8 ml-1.5 border-l-2 border-indigo-500/30 pl-8">
                {importantDates.map(date => (
                  <div key={date.id} className="relative group">
                    <div className="absolute -left-[35px] top-1.5 w-3 h-3 rounded-full bg-indigo-400"></div>
                    <div className="flex justify-between items-start relative z-10">
                      <div><h4 className="font-bold text-white mb-1">{date.label}</h4><p className="text-[10px] font-black text-indigo-300/60 uppercase">{date.date}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* --- MODALS --- */}

      {/* Detail Modal */}
      {selectedAnnouncement && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] p-10 shadow-2xl relative">
            <h2 className="text-2xl md:text-3xl font-black uppercase text-slate-900 mb-6">{selectedAnnouncement.title}</h2>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-8 text-slate-600 italic whitespace-pre-line">{selectedAnnouncement.content}</div>
            <button onClick={() => setSelectedAnnouncement(null)} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs">Tutup</button>
          </div>
        </div>
      )}

      <ActivityModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} />
    </div>
  );
};

export default DashboardView;
