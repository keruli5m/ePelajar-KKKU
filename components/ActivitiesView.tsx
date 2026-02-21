
import React, { useState } from 'react';
import { Activity } from '../types';
import ActivityModal from './ActivityModal';
import { 
  Search, 
  Clock, 
  MapPin, 
  Sparkles,
  Calendar
} from 'lucide-react';

interface Props {
  activities: Activity[];
}

const ActivitiesView: React.FC<Props> = ({ activities }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const filtered = activities.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-full pb-20 animate-in slide-in-from-right duration-500 overflow-x-hidden">
      <div className="bg-amber-500 px-4 lg:px-8 py-10 md:py-16 text-white relative overflow-hidden">
        <div className="absolute -top-10 -right-10 p-10 opacity-10 pointer-events-none scale-75 md:scale-100"><Sparkles size={240} /></div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-center md:text-left">
          <div>
            <h1 className="text-2xl md:text-5xl font-black uppercase tracking-tight">AKTIVITI</h1>
            <p className="text-amber-50 text-xs md:text-lg font-medium">Program pembangunan pelajar Kolej Komuniti Kulim.</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 -mt-8 relative z-20">
        <div className="relative max-w-xl mb-12 shadow-2xl rounded-[1.5rem] md:rounded-[2.5rem]">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input type="text" placeholder="Cari aktiviti..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-14 pr-8 py-5 bg-white border border-slate-200 rounded-[1.5rem] md:rounded-[2.5rem] outline-none" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(activity => (
            <div key={activity.id} onClick={() => setSelectedActivity(activity)} className="group relative flex flex-col bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-2xl transition-all overflow-hidden cursor-pointer hover:bg-slate-50/50">
              <div className="flex-1 p-8">
                <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl w-fit mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors shadow-sm"><Sparkles size={24} /></div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-6 leading-tight group-hover:text-amber-600 transition-colors">{activity.title}</h3>
                <div className="space-y-3 pt-6 border-t border-slate-50 font-bold text-slate-500 text-[10px] md:text-sm uppercase tracking-widest">
                  {activity.date && <div className="flex items-center gap-3"><Calendar size={16} className="text-amber-500" /> <span className="text-amber-600/70">{activity.date}</span></div>}
                  <div className="flex items-center gap-3"><Clock size={16} className="text-amber-500" /> <span className="text-amber-600/70">{activity.time}</span></div>
                  <div className="flex items-center gap-3"><MapPin size={16} className="text-amber-500" /> <span className="text-amber-600/70 line-clamp-1">{activity.location}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ActivityModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} />
    </div>
  );
};

export default ActivitiesView;
