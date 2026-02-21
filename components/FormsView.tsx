
import React, { useState } from 'react';
import { 
  ClipboardList, 
  FileText, 
  HandHeart, 
  Home, 
  CalendarCheck, 
  IdCard, 
  ExternalLink, 
  Search,
  ChevronRight,
  Info,
  X,
  Send,
  User,
  Hash,
  Phone,
  MessageSquare,
  MessageCircle
} from 'lucide-react';

interface FormItem {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  category: string;
  url?: string; // Pautan Google Form atau WhatsApp
}

const FormsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedForm, setSelectedForm] = useState<FormItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    matrix: '',
    program: '',
    phone: '',
    reason: '',
    extra: '' // Field tambahan dinamik
  });

  const forms: FormItem[] = [
    {
      id: 'surat-pengesahan',
      title: 'Surat Pengesahan Pelajar',
      description: 'Borang permohonan surat rasmi pengesahan status pelajar untuk urusan luar.',
      icon: FileText,
      color: 'bg-blue-50 text-blue-600',
      category: 'Akademik',
      url: 'https://forms.gle/4DyRmdfCPX6iB74s6'
    },
    {
      id: 'bantuan-zakat',
      title: 'Bantuan Zakat Pelajar',
      description: 'Borang permohonan bantuan zakat khusus untuk pelajar yang layak.',
      icon: HandHeart,
      color: 'bg-emerald-50 text-emerald-600',
      category: 'Bantuan',
      url: 'https://forms.gle/YN6XGM4xp614EbUb7'
    },
    {
      id: 'pelepasan-kuliah',
      title: 'Borang Pelepasan Kuliah',
      description: 'Bagi pelajar yang mewakili kolej dalam aktiviti luar atau tugasan rasmi.',
      icon: CalendarCheck,
      color: 'bg-amber-50 text-amber-600',
      category: 'Aktiviti',
      url: 'https://forms.gle/juqcVop6KvBfwz2Y8'
    },
    {
      id: 'kad-matrik',
      title: 'Permohonan Kad Matrik (Gantian)',
      description: 'Borang gantian kad matrik yang hilang, rosak atau permohonan baru.',
      icon: IdCard,
      color: 'bg-rose-50 text-rose-600',
      category: 'Pentadbiran',
      url: 'https://forms.gle/18fnyaiUer3mtasp6'
    },
    {
      id: 'rumah-sewa',
      title: 'Permohonan Rumah Sewa',
      description: 'Hubungi En. Anas untuk permohonan menduduki atau menyewa rumah sewa seliaan kolej.',
      icon: Home,
      color: 'bg-indigo-50 text-indigo-600',
      category: 'Kemudahan',
      url: 'https://wa.me/60125833368?text=Salam%20En.%20Anas%2C%20saya%20nak%20mohon%20rumah%20sewa.'
    }
  ];

  const filteredForms = forms.filter(f => 
    f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFormAction = (form: FormItem) => {
    if (form.url) {
      window.open(form.url, '_blank');
    } else {
      setSelectedForm(form);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedForm) return;

    const subject = encodeURIComponent(`Permohonan: ${selectedForm.title} - ${formData.name}`);
    const body = encodeURIComponent(
      `BUTIRAN PERMOHONAN BORANG DIGITAL\n` +
      `----------------------------------\n` +
      `Jenis Borang: ${selectedForm.title}\n\n` +
      `Nama: ${formData.name}\n` +
      `No. Matrik: ${formData.matrix}\n` +
      `No. Tel: ${formData.phone}\n\n` +
      `Dihantar melalui Portal ePelajar KK Kulim.`
    );

    window.location.href = `mailto:khairulanwar@kkkulim.edu.my?subject=${subject}&body=${body}`;
    setSelectedForm(null);
    setFormData({ name: '', matrix: '', program: '', phone: '', reason: '', extra: '' });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">BORANG DIGITAL</h1>
        <p className="text-slate-500 font-medium">Pusat permohonan surat dan borang rasmi Kolej Komuniti Kulim.</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Cari borang..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-4 py-2 rounded-xl">
          <Info size={14} />
          {filteredForms.length} Borang Tersedia
        </div>
      </div>

      {/* Forms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredForms.map(form => (
          <div 
            key={form.id}
            className="group bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:shadow-indigo-50 hover:border-indigo-200 transition-all flex flex-col"
          >
            <div className="flex items-start justify-between mb-6">
              <div className={`p-4 rounded-2xl ${form.color} group-hover:scale-110 transition-transform`}>
                <form.icon size={28} />
              </div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest px-3 py-1 bg-slate-50 rounded-lg">
                {form.category}
              </span>
            </div>

            <div className="flex-1 space-y-3">
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {form.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                {form.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-50">
              <button 
                onClick={() => handleFormAction(form)}
                className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold transition-all shadow-lg ${
                  form.id === 'rumah-sewa' 
                    ? 'bg-green-500 text-white hover:bg-green-600 shadow-green-100' 
                    : form.url 
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100' 
                      : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-100'
                }`}
              >
                {form.id === 'rumah-sewa' ? 'Mohon via WhatsApp' : form.url ? 'Buka Borang (GForm)' : 'Buka Borang Digital'}
                {form.id === 'rumah-sewa' ? <MessageCircle size={18} /> : form.url ? <ExternalLink size={18} /> : <ChevronRight size={18} />}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Borang Digital (Hanya untuk borang tanpa URL GForm/WhatsApp jika ada) */}
      {selectedForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${selectedForm.color}`}>
                  <selectedForm.icon size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 uppercase leading-none">{selectedForm.title}</h2>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Permohonan Melalui Emel</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedForm(null)}
                className="p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                    <User size={12} /> Nama Penuh
                  </label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-sm" placeholder="cth: Ahmad Bin Abu" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                    <Hash size={12} /> No. Matrik
                  </label>
                  <input required type="text" value={formData.matrix} onChange={e => setFormData({...formData, matrix: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-sm" placeholder="cth: 02SKE22F1XXX" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                  <Phone size={12} /> No. Telefon
                </label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-sm" placeholder="cth: 011..." />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setSelectedForm(null)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  Hantar (Buka Emel) <Send size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {filteredForms.length === 0 && (
        <div className="py-20 text-center space-y-4 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
          <div className="inline-flex p-4 bg-slate-50 rounded-full text-slate-400">
            <ClipboardList size={32} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">Borang Tidak Dijumpai</h3>
            <p className="text-slate-500">Tiada borang yang sepadan dengan carian anda.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormsView;
