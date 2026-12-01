import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, GraduationCap, Mail, MapPin, MessageCircle, Send, X } from 'lucide-react';
import { KOLEJ, PAUTAN } from '@/data/portal';

const DASAR = {
  privasi: {
    tajuk: 'Dasar Privasi',
    isi: 'Portal ini tidak mengumpul maklumat peribadi secara terus. Borang permohonan dihantar melalui Google Forms, WhatsApp atau Telegram dan tertakluk kepada dasar privasi platform tersebut. Pilihan paparan (seperti kelas yang dipilih) disimpan dalam pelayar anda sahaja.',
  },
  penafian: {
    tajuk: 'Penafian',
    isi: 'Maklumat dalam portal ini boleh berubah tanpa notis. Jawapan Pembantu AI dijana secara automatik dan mungkin tidak tepat — sila sahkan dengan pegawai Unit Pembangunan Pelajar atau sumber rasmi kolej sebelum membuat keputusan.',
  },
};

export default function Footer() {
  const [dasar, setDasar] = useState<keyof typeof DASAR | null>(null);
  const tahun = new Date().getFullYear();

  return (
    <footer className="tiada-cetak mt-20 bg-ink-900 text-slate-400">
      <div className="kontena grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white">
              <GraduationCap size={22} />
            </span>
            <div className="leading-tight">
              <p className="font-extrabold text-white">ePelajar KK Kulim</p>
              <p className="text-xs">{KOLEJ.nama}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Portal sehenti pelajar untuk borang, jadual, hebahan dan khidmat kebajikan {KOLEJ.unit}.
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" />
              {KOLEJ.unit}, {KOLEJ.nama}, {KOLEJ.negeri}
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-brand-400" />
              <a href={`mailto:${KOLEJ.emel}`} className="break-all hover:text-white">{KOLEJ.emel}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">Perkhidmatan Pelajar</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              ['Borang & Dokumen', '/borang'],
              ['Jadual Kelas & Takwim', '/jadual'],
              ['Aktiviti & Program', '/aktiviti'],
              ['Direktori Pegawai', '/direktori'],
              ['Kalkulator HPNM', '/kalkulator'],
              ['Bantuan & Aduan', '/bantuan'],
            ].map(([l, to]) => (
              <li key={to}>
                <Link to={to} className="flex items-center gap-1.5 hover:text-white">
                  <ChevronRight size={14} className="text-brand-500" /> {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">Pautan Luaran</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              ['Sistem CCMS (Keputusan Peperiksaan)', PAUTAN.ccms],
              ['Borang Aduan Rasmi', PAUTAN.aduan],
            ].map(([l, url]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
                  <ExternalLink size={13} className="text-brand-500" /> {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">Hubungi HEP</h3>
          <div className="space-y-3">
            <a href={PAUTAN.whatsappHep} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-emerald-500/50">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500 text-white"><MessageCircle size={18} /></span>
              <span className="text-sm"><span className="block font-bold text-white">WhatsApp HEP</span>Urusan pelajar & kebajikan</span>
            </a>
            <Link to="/direktori" className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-sky-500/50">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-sky-500 text-white"><Send size={18} /></span>
              <span className="text-sm"><span className="block font-bold text-white">Telegram Pegawai</span>Ikut bidang tugas</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="kontena flex flex-col items-center justify-between gap-3 py-5 text-xs sm:flex-row">
          <p>© {tahun} {KOLEJ.unit}, {KOLEJ.nama}.</p>
          <div className="flex gap-4">
            <button onClick={() => setDasar('privasi')} className="hover:text-white">Dasar Privasi</button>
            <button onClick={() => setDasar('penafian')} className="hover:text-white">Penafian</button>
          </div>
        </div>
      </div>

      {dasar && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setDasar(null)}>
          <div className="kad w-full max-w-lg p-6 text-slate-700" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-ink-900">{DASAR[dasar].tajuk}</h3>
              <button onClick={() => setDasar(null)} className="rounded-full p-1.5 hover:bg-slate-100" aria-label="Tutup"><X size={18} /></button>
            </div>
            <p className="text-sm leading-relaxed">{DASAR[dasar].isi}</p>
            <button onClick={() => setDasar(null)} className="btn-pejal mt-5">Tutup</button>
          </div>
        </div>
      )}
    </footer>
  );
}
