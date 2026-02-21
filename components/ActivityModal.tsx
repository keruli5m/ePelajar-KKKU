
import React from 'react';
import { X, Clock, MapPin, Sparkles, Info, Calendar } from 'lucide-react';
import { Activity } from '../types';

interface ActivityModalProps {
  activity: Activity | null;
  onClose: () => void;
}

const ActivityModal: React.FC<ActivityModalProps> = ({ activity, onClose }) => {
  if (!activity) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col">
        {/* Header Section */}
        <div className="bg-amber-500 p-8 md:p-12 text-white relative shrink-0">
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-2.5 bg-white/10 rounded-full transition-all hover:bg-white/20 hover:scale-110 active:scale-95"
          >
            <X size={20} />
          </button>
          <div className="flex flex-col gap-4">
            <div className="p-3 bg-white/20 text-white rounded-2xl w-fit">
              <Sparkles size={32} />
            </div>
            <h2 className="text-xl md:text-3xl font-black uppercase leading-tight tracking-tight">
              {activity.title}
            </h2>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-12 bg-white overflow-y-auto flex-1 space-y-8 no-scrollbar">
          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            {activity.date && (
              <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100/50">
                <div className="p-3 bg-white text-amber-600 rounded-xl shadow-sm">
                  <Calendar size={20} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tarikh Program</p>
                  <p className="font-bold text-slate-900 text-sm md:text-base">{activity.date}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100/50">
              <div className="p-3 bg-white text-amber-600 rounded-xl shadow-sm">
                <Clock size={20} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Waktu Program</p>
                <p className="font-bold text-slate-900 text-sm md:text-base">{activity.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100/50">
              <div className="p-3 bg-white text-amber-600 rounded-xl shadow-sm">
                <MapPin size={20} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Lokasi Program</p>
                <p className="font-bold text-slate-900 text-sm md:text-base line-clamp-1">{activity.location}</p>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Info size={18} className="text-amber-500" />
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Deskripsi Aktiviti</h4>
            </div>
            <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
              <p className="text-slate-600 leading-relaxed text-sm md:text-base font-medium whitespace-pre-line italic">
                {activity.description || "Tiada deskripsi tambahan disediakan untuk program ini. Sila hubungi pihak penganjur untuk maklumat lanjut."}
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="w-full py-5 md:py-6 bg-slate-900 text-white rounded-[1.5rem] md:rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-xl shadow-slate-100 hover:bg-slate-800 transition-all active:scale-[0.98]"
          >
            Tutup Butiran
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActivityModal;
