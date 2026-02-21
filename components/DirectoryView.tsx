
import React, { useState, useEffect } from 'react';
import { 
  User, 
  Search, 
  Building2, 
  Send
} from 'lucide-react';

interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  telegram: string; 
  type: 'HEP' | 'PENYELARAS' | 'JPP';
}

const DirectoryView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'SEMUA' | 'HEP' | 'PENYELARAS' | 'JPP'>('SEMUA');
  const [staffList, setStaffList] = useState<Staff[]>([]);

  useEffect(() => {
    // Tukar key kepada v4 untuk memastikan data nama terkini dimuatkan
    const savedData = localStorage.getItem('kk_directory_v4');
    if (savedData) setStaffList(JSON.parse(savedData));
    else {
      const initialData: Staff[] = [
        { id: '1', name: 'En. Khairulanwar bin Harun', role: 'Pegawai Pembangunan Pelajar', department: 'Unit Pembangunan Pelajar', telegram: 'khairulxnwar', type: 'HEP' },
        { id: '2', name: 'Pn. Faezah binti Dol', role: 'Penyelaras Pembangunan Pelajar / JPP', department: 'Unit Pembangunan Pelajar', telegram: 'FaezaDol', type: 'HEP' },
        { id: '3', name: 'Pn. Nurul Atiqah binti Mohamad', role: 'Penyelaras Sukan & Insurans', department: 'Unit Pembangunan Pelajar', telegram: 'tqamohd', type: 'PENYELARAS' },
        { id: '4', name: 'En. Anas bin Harun', role: 'Penyelaras Disiplin / Rumah Sewa', department: 'Unit Pembangunan Pelajar', telegram: 'anasharunace', type: 'PENYELARAS' },
        { id: '5', name: 'Pn. Norsyariza Hanim binti Mohd Sabri', role: 'Penyelaras Bantuan Kewangan / OKU', department: 'Unit Pembangunan Pelajar', telegram: 'Shanemsabri', type: 'PENYELARAS' },
        { id: '6', name: 'Pn. Suriati binti Ahmad Suhaimi', role: 'Penyelaras Bakat Seni / BRiSK', department: 'Unit Pembangunan Pelajar', telegram: 'suriati87', type: 'PENYELARAS' },
        { id: '7', name: "Nur Il'lia Marissa binti Nor Redzuan", role: 'Yang Di-Pertua JPP', department: 'JPP 2024/2025', telegram: 'iliamarisaa', type: 'JPP' },
        { id: '8', name: 'Irdinia Batrisya binti Che Hussin', role: 'Naib Yang Di-Pertua JPP', department: 'JPP 2024/2025', telegram: 'luvlydyna', type: 'JPP' },
      ];
      setStaffList(initialData);
      localStorage.setItem('kk_directory_v4', JSON.stringify(initialData));
    }
  }, []);

  const filteredData = staffList.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch && (activeTab === 'SEMUA' || item.type === activeTab);
  });

  const getBadgeStyle = (type: string) => {
    switch(type) {
      case 'HEP': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'PENYELARAS': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'JPP': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-6 md:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">Direktori</h1>
          <p className="text-slate-500 text-sm font-medium">Hubungi pegawai & perwakilan pelajar melalui Telegram.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white p-4 md:p-6 rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 shadow-sm">
        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Cari nama..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none text-sm font-bold" />
        </div>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full lg:w-auto overflow-x-auto no-scrollbar">
          {(['SEMUA', 'HEP', 'PENYELARAS', 'JPP'] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 lg:flex-none px-4 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredData.map((item) => (
          <div key={item.id} className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 p-8 md:p-10 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden flex flex-col">
            <div className="flex-grow space-y-4">
              <div className="flex items-start justify-between">
                <div className="p-3 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <User size={32} />
                </div>
                <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest border flex items-center gap-1.5 h-fit ${getBadgeStyle(item.type)}`}>
                  {item.type}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  {item.role}
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 text-slate-500 rounded-full text-[10px] font-bold">
                  <Building2 size={12} /> {item.department}
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-100">
              <a 
                href={`https://t.me/${item.telegram}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center gap-2 w-full py-4 bg-sky-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-sky-600 transition-all shadow-lg shadow-sky-100"
              >
                <Send size={16} /> Mesej Telegram
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DirectoryView;
