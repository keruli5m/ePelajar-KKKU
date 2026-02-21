
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Announcement } from '../types';
import { 
  Search, 
  Calendar, 
  ChevronRight, 
  ArrowLeft,
  X,
} from 'lucide-react';

interface Props {
  announcements: Announcement[];
}

const NoticeBoardView: React.FC<Props> = ({ announcements }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  
  const filtered = announcements.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (a.content && a.content.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-8 animate-in fade-in duration-500 overflow-x-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Link to="/" className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Papan Kenyataan</h1>
        </div>
      </div>

      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input type="text" placeholder="Cari hebahan..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-[1.5rem] outline-none shadow-sm focus:ring-4 focus:ring-indigo-500/10 transition-all" />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map(ann => (
          <div key={ann.id} onClick={() => setSelectedAnnouncement(ann)} className="group relative flex items-stretch bg-white rounded-[2rem] border border-slate-100 overflow-hidden cursor-pointer hover:bg-slate-50/50 transition-colors">
            <div className="flex-1 p-6 md:p-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase">{ann.category}</span>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400"><Calendar size={14} /> {ann.date}</div>
                </div>
                <h4 className="font-bold text-slate-900 text-lg md:text-2xl group-hover:text-indigo-600">{ann.title}</h4>
                <p className="text-sm text-slate-500 line-clamp-2">{ann.content}</p>
              </div>
            </div>
            <div className="flex items-center px-4 md:px-6 bg-slate-50/30 border-l border-slate-50 gap-3 relative z-10">
              <ChevronRight size={20} className="text-slate-300 hidden md:block" />
            </div>
          </div>
        ))}
      </div>

      {selectedAnnouncement && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[85vh] relative z-[1001]">
            <div className="flex justify-between items-start mb-8 gap-4">
                <h2 className="text-xl md:text-3xl font-black uppercase text-slate-900">{selectedAnnouncement.title}</h2>
                <button onClick={() => setSelectedAnnouncement(null)} className="p-3 bg-slate-50 text-slate-400 rounded-full"><X size={20}/></button>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-8 text-slate-600 whitespace-pre-line leading-relaxed italic">{selectedAnnouncement.content}</div>
            <button onClick={() => setSelectedAnnouncement(null)} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs">Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticeBoardView;
