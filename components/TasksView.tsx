
import React, { useState, useEffect } from 'react';
import { ProgramActivity } from '../types';
import { 
  Clock, 
  MapPin, 
  Calendar, 
  ChevronRight, 
  Image as ImageIcon,
  Search,
  X,
  Info
} from 'lucide-react';

const TasksView: React.FC = () => {
  const [activities, setActivities] = useState<ProgramActivity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<ProgramActivity | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('program_activities');
    if (stored) {
      setActivities(JSON.parse(stored));
    } else {
      const initial: ProgramActivity[] = [
        {
          id: '1',
          title: 'Kursus Kepimpinan Pelajar 2024',
          date: '25 Mei 2024',
          time: '8:30 AM - 5:00 PM',
          location: 'Dewan Serbaguna KK Kulim',
          description: 'Program ini bertujuan memantapkan sahsiah dan kemahiran kepimpinan dalam kalangan pemimpin pelajar Kolej Komuniti Kulim.',
          category: 'Pembangunan Pelajar',
          organizer: 'Unit HEP'
        },
        {
          id: '2',
          title: 'Hari Keusahawanan & Kerjaya',
          date: '12 Jun 2024',
          time: '9:00 AM - 4:00 PM',
          location: 'Dataran Kejat',
          description: 'Peluang untuk pelajar memasarkan produk kreatif masing-masing.',
          category: 'Keusahawanan',
          organizer: 'Unit Keusahawanan'
        }
      ];
      setActivities(initial);
      localStorage.setItem('program_activities', JSON.stringify(initial));
    }
  }, []);

  const filteredActivities = activities.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">AKTIVITI & PROGRAM</h1>
          <p className="text-slate-500 font-medium italic">Senarai aktiviti pelajar.</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Cari program..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-6 py-4 bg-white border-2 border-slate-100 rounded-[1.5rem] focus:border-indigo-500 outline-none transition-all shadow-sm"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredActivities.length > 0 ? filteredActivities.map(activity => (
          <div 
            key={activity.id}
            className="relative h-full"
          >
            {/* Main Card Content */}
            <div 
              onClick={() => setSelectedActivity(activity)}
              className="h-full bg-white rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col overflow-hidden cursor-pointer relative z-10"
            >
              <div className="h-44 bg-slate-50 flex items-center justify-center text-slate-200 relative">
                <ImageIcon size={64} />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white text-indigo-700 text-[10px] font-black uppercase rounded-lg shadow-sm border border-slate-100">
                    {activity.category}
                  </span>
                </div>
              </div>

              <div className="p-7 space-y-4 flex-1 flex flex-col">
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">{activity.title}</h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{activity.organizer}</p>
                </div>

                <div className="space-y-3 py-3 border-y border-slate-50 flex-1">
                  <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                    <Calendar size={18} className="text-indigo-500" />
                    {activity.date}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                    <Clock size={18} className="text-indigo-500" />
                    {activity.time}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                    <MapPin size={18} className="text-indigo-500" />
                    <span className="line-clamp-1">{activity.location}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-center gap-2 w-full py-3.5 bg-slate-50 text-slate-700 rounded-2xl font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all text-sm">
                    Lihat Butiran <ChevronRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-24 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="inline-flex p-5 bg-slate-50 rounded-3xl text-slate-300 mb-4">
              <Calendar size={48} />
            </div>
            <p className="text-slate-400 font-bold uppercase tracking-widest">Tiada rekod program ditemui</p>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedActivity && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="h-40 bg-indigo-600 relative p-10 flex items-end">
              <button onClick={() => setSelectedActivity(null)} className="absolute top-8 right-8 p-3 bg-white/20 hover:bg-white/40 text-white rounded-full transition-all">
                <X size={24} />
              </button>
              <h2 className="text-3xl font-black text-white uppercase">{selectedActivity.title}</h2>
            </div>
            <div className="p-10 space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl"><Calendar size={24} /></div>
                  <div><p className="text-[10px] font-black text-slate-400 uppercase">Tarikh</p><p className="font-bold">{selectedActivity.date}</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl"><Clock size={24} /></div>
                  <div><p className="text-[10px] font-black text-slate-400 uppercase">Masa</p><p className="font-bold">{selectedActivity.time}</p></div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-black text-slate-900 uppercase flex items-center gap-2"><Info size={18} className="text-indigo-600" /> Butiran</h4>
                <p className="text-slate-600 leading-relaxed font-medium">{selectedActivity.description}</p>
              </div>
              <button onClick={() => setSelectedActivity(null)} className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-bold hover:bg-slate-800 transition-all">Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksView;
