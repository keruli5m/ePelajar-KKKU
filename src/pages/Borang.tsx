import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, ChevronRight, ClipboardList, Download, ExternalLink, FileText, Search, Send, BookOpen } from 'lucide-react';
import { BORANG, type KategoriBorang } from '@/data/portal';
import { borangDalaman } from '@/data/borangDalaman';
import { SENARAI_KELAS, SESI_JADUAL } from '@/data/akademik';
import KepalaHalaman from '@/components/KepalaHalaman';
import TajukSeksyen from '@/components/TajukSeksyen';

const KATEGORI: ('Semua' | KategoriBorang)[] = ['Semua', 'Akademik', 'Bantuan', 'Aktiviti', 'Pentadbiran', 'Kemudahan', 'Aduan', 'Panduan'];

export default function BorangPage() {
  const [q, setQ] = useState('');
  const [kat, setKat] = useState<(typeof KATEGORI)[number]>('Semua');

  const senarai = useMemo(
    () =>
      BORANG.filter(
        (b) =>
          (kat === 'Semua' || b.kategori === kat) &&
          `${b.tajuk} ${b.keterangan}`.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [q, kat],
  );

  return (
    <>
      <KepalaHalaman ikon={ClipboardList} tajuk="Borang & Dokumen" sub="Pusat permohonan surat, bantuan dan borang rasmi pelajar Kolej Komuniti Kulim.">
        <div className="mt-7 flex max-w-xl items-center rounded-full bg-white p-1.5 pl-5 shadow-2xl">
          <Search size={18} className="text-brand-600" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari borang…" className="flex-1 bg-transparent px-3 py-2 text-sm text-ink-900 outline-none" aria-label="Cari borang" />
        </div>
      </KepalaHalaman>

      <section className="kontena pt-10">
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
          {KATEGORI.map((k) => (
            <button key={k} onClick={() => setKat(k)} className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-semibold transition ${kat === k ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'}`}>
              {k}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {senarai.map((b) => (
            <article key={b.id} className="kad flex flex-col p-6 transition hover:shadow-xl">
              <div className="flex items-start justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${b.jenis === 'telegram' ? 'bg-sky-50 text-sky-600' : 'bg-brand-50 text-brand-600'}`}>
                  {b.jenis === 'telegram' ? <Send size={21} /> : b.jenis === 'pdf' ? <BookOpen size={21} /> : <FileText size={21} />}
                </span>
                <span className="lencana border-slate-200 bg-slate-50 text-slate-500">{b.kategori}</span>
              </div>
              <h3 className="mt-4 text-base font-extrabold text-ink-900">{b.tajuk}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-500">{b.keterangan}</p>
              {b.jenis === 'dalaman' && borangDalaman(b.url.split('/').pop() || '')?.ditutup && (
                <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold leading-relaxed text-amber-800">🔒 {borangDalaman(b.url.split('/').pop() || '')!.ditutup}</p>
              )}
              <a href={b.url} {...(b.jenis === 'dalaman' ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className={`mt-5 w-full ${b.jenis === 'telegram' ? 'inline-flex items-center justify-center gap-2 rounded-full bg-[#229ED9] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110' : 'btn-pejal'}`}>
                {b.jenis === 'telegram' ? <>Mohon via Telegram <Send size={15} /></> : b.jenis === 'dalaman' ? <>{borangDalaman(b.url.split('/').pop() || '')?.ditutup ? 'Lihat Makluman' : 'Mohon Sekarang'} <ChevronRight size={15} /></> : b.jenis === 'pdf' ? <>Muat Turun PDF <Download size={15} /></> : <>Buka Borang <ExternalLink size={15} /></>}
              </a>
            </article>
          ))}
        </div>
        {senarai.length === 0 && (
          <div className="kad border-dashed p-12 text-center text-slate-500">Tiada borang sepadan dengan carian anda.</div>
        )}
      </section>

      <section className="kontena pt-16">
        <TajukSeksyen ikon={CalendarDays} tajuk="Dokumen Jadual Waktu" sub={`Muat turun jadual waktu kelas rasmi (PDF) bagi ${SESI_JADUAL}.`} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SENARAI_KELAS.map((k) => (
            <a key={k.id} href={k.pdf} target="_blank" rel="noopener noreferrer" className="kad flex items-center justify-between gap-2 p-4 text-sm font-bold text-ink-900 transition hover:border-brand-300 hover:text-brand-700">
              <span>Jadual {k.nama}</span>
              <Download size={16} className="text-brand-600" />
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Mahu lihat jadual terus dalam portal? <Link to="/jadual" className="font-bold text-brand-700 underline">Buka Jadual & Takwim</Link>
        </p>
      </section>
    </>
  );
}
