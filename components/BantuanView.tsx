
import React from 'react';
import { 
  MessageCircle, 
  AlertTriangle, 
  UserCheck, 
  ExternalLink,
  HeartHandshake,
  ClipboardCheck
} from 'lucide-react';

const BantuanView: React.FC = () => {
  const hepWhatsappLink = "https://wa.me/601112730758?text=Salam/Hi%20En.%20Khairul,%20saya%20[Nama%20Anda],%20[Kelas%20Anda].%0ATujuan:";
  const counselingWhatsappLink = "https://wa.me/601112730758?text=Salam/Hi%20En.%20Khairul,%20saya%20nak%20mohon%20sesi%20kaunseling%20bersama%20kaunselor.%0ANama:%0AKelas:%0ATujuan%20sesi%20kaunseling:";

  return (
    <div className="max-w-6xl mx-auto space-y-6 md:space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <div className="text-left space-y-2 px-1">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 uppercase">Pusat Bantuan</h1>
        <p className="text-slate-500 text-sm md:text-base font-medium">Kami sedia membantu anda melalui saluran rasmi.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        {/* Kad HEP */}
        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 md:p-4 bg-indigo-50 text-indigo-600 rounded-xl md:rounded-2xl group-hover:scale-110 transition-transform">
                <UserCheck className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 text-[8px] font-bold uppercase rounded-full tracking-wider">HEP</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-bold text-slate-900 mb-1">Hal Ehwal Pelajar</h2>
              <p className="text-slate-500 text-xs md:text-base font-medium leading-relaxed">Hubungi pegawai pembangunan untuk bantuan kebajikan, disiplin & urusan pelajar.</p>
            </div>
          </div>
          <div className="mt-6 md:mt-8">
            <a 
              href={hepWhatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-2 w-full py-3.5 md:py-4 bg-green-500 text-white rounded-xl md:rounded-2xl font-bold text-xs md:text-base hover:bg-green-600 transition-all shadow-lg shadow-green-100"
            >
              <MessageCircle size={18} /> WhatsApp HEP
            </a>
          </div>
        </div>

        {/* Kad Kaunseling */}
        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group">
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 md:p-4 bg-rose-50 text-rose-600 rounded-xl md:rounded-2xl group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <span className="px-2.5 py-1 bg-rose-100 text-rose-700 text-[8px] font-bold uppercase rounded-full tracking-wider">Bimbingan</span>
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-bold text-slate-900 mb-1">Kaunseling</h2>
              <p className="text-slate-500 text-xs md:text-base font-medium leading-relaxed">Dapatkan bimbingan dan khidmat nasihat profesional untuk kesejahteraan anda.</p>
            </div>
          </div>
          <div className="mt-6 md:mt-8">
            <a 
              href={counselingWhatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-2 w-full py-3.5 md:py-4 bg-rose-600 text-white rounded-xl md:rounded-2xl font-bold text-xs md:text-base hover:bg-rose-700 transition-all shadow-lg shadow-rose-100"
            >
              <MessageCircle size={18} /> Janji Temu WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Kad Aduan (Mobile Hero Adjusted) */}
      <div className="bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-8 md:p-14 text-white shadow-2xl relative overflow-hidden group">
        <div className="absolute -top-10 -right-10 md:top-0 md:right-0 p-12 text-white/5 pointer-events-none opacity-20 md:opacity-100">
          <AlertTriangle strokeWidth={1} className="w-[180px] h-[180px] md:w-[240px] md:h-[240px]" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-6 md:space-y-8 text-center md:text-left">
          <div className="space-y-3 md:space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <ClipboardCheck size={14} className="text-amber-400" />
              <span className="text-[8px] md:text-xs font-bold uppercase tracking-widest text-white/90">Sistem Aduan Rasmi</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">Borang Aduan</h2>
            <p className="text-slate-400 text-sm md:text-lg font-medium leading-relaxed">Mempunyai masalah fasiliti atau akademik? Suarakan aduan anda secara rasmi untuk tindakan segera.</p>
          </div>
          <div className="pt-2">
            <a href="https://forms.gle/JvS8ZPcraV7DzScP6" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-[1.5rem] md:rounded-[2rem] font-bold text-sm md:text-lg shadow-xl hover:bg-slate-50 transition-all">Buka Borang Aduan <ExternalLink size={18} /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BantuanView;
