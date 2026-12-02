import { useMemo, useState } from 'react';
import { ChevronRight, ExternalLink, FileText, Search, Send } from 'lucide-react';
import { TOPIK, borangById, stafById } from '@/data/portal';
import Ikon from '@/components/Ikon';

const CADANGAN = ['bantuan-kewangan', 'kaunseling', 'rumah-sewa', 'surat-pengesahan', 'peperiksaan', 'aduan'];

export default function HabInformasi({ awal }: { awal?: string }) {
  const [aktif, setAktif] = useState(awal && TOPIK.some((t) => t.id === awal) ? awal : TOPIK[0].id);
  const [cari, setCari] = useState('');

  const senarai = useMemo(() => {
    const q = cari.trim().toLowerCase();
    if (!q) return TOPIK;
    return TOPIK.filter((t) =>
      [t.tajuk, t.ringkas, t.pengenalan, ...t.langkah].join(' ').toLowerCase().includes(q),
    );
  }, [cari]);

  const topik = TOPIK.find((t) => t.id === aktif)!;

  const pilih = (id: string) => {
    setAktif(id);
    if (window.innerWidth < 1024) {
      document.getElementById('hab-butiran')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <div className="kad mb-5 flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
        <label className="relative w-full lg:max-w-sm">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-600" />
          <input
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Cari topik / panduan…"
            className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-4 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">Cadangan topik:</span>
          {CADANGAN.map((id) => {
            const t = TOPIK.find((x) => x.id === id)!;
            return (
              <button key={id} onClick={() => pilih(id)} className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${aktif === id ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'}`}>
                {t.tajuk.split(' (')[0]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[340px_1fr]">
        <ul className="space-y-2 lg:max-h-[620px] lg:overflow-y-auto lg:pr-1">
          {senarai.length === 0 && <li className="kad p-4 text-sm text-slate-500">Tiada topik sepadan.</li>}
          {senarai.map((t) => (
            <li key={t.id}>
              <button
                onClick={() => pilih(t.id)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                  t.id === aktif ? 'border-brand-300 bg-brand-50 shadow-sm' : 'border-slate-200 bg-white hover:border-brand-200'
                }`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${t.id === aktif ? 'bg-brand-600 text-white' : 'bg-slate-100 text-ink-800'}`}>
                  <Ikon nama={t.ikon} size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-sm font-bold ${t.id === aktif ? 'text-brand-800' : 'text-ink-900'}`}>{t.tajuk}</span>
                  <span className="block truncate text-xs text-slate-500">{t.ringkas}</span>
                </span>
                <ChevronRight size={16} className="shrink-0 text-slate-400" />
              </button>
            </li>
          ))}
        </ul>

        <article id="hab-butiran" className="kad min-w-0 scroll-mt-24 border-t-4 border-t-brand-600 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Ikon nama={topik.ikon} size={24} />
            </span>
            <div>
              <h3 className="text-xl font-extrabold text-ink-900">{topik.tajuk}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{topik.pengenalan}</p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">Langkah</p>
            <ol className="space-y-3">
              {topik.langkah.map((l, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-700">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-900 text-xs font-bold text-white">{i + 1}</span>
                  <span className="pt-0.5">{l}</span>
                </li>
              ))}
            </ol>
          </div>

          {(topik.borang?.length || topik.pautan?.length) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {topik.borang?.map((id) => {
                const b = borangById(id);
                return (
                  <a key={id} href={b.url} {...(b.jenis === 'dalaman' ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="btn-pejal">
                    {b.jenis === 'telegram' ? <Send size={16} /> : <FileText size={16} />} {b.tajuk}
                  </a>
                );
              })}
              {topik.pautan?.map((p) => (
                <a key={p.url} href={p.url} {...(p.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="btn-garis">
                  {p.label} {p.url.startsWith('http') && <ExternalLink size={14} />}
                </a>
              ))}
            </div>
          )}

          {topik.staf?.length ? (
            <div className="mt-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">Pegawai untuk dihubungi</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {topik.staf.map((id) => {
                  const s = stafById(id)!;
                  return (
                    <a key={id} href={`https://t.me/${s.telegram}`} target="_blank" rel="noopener noreferrer" className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-sky-300 hover:bg-sky-50">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-500 text-white"><Send size={16} /></span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-ink-900">{s.nama}</span>
                        {topik.stafNota?.[id] && <span className="mt-0.5 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700">{topik.stafNota[id]}</span>}
                        <span className="block truncate text-xs text-slate-500">{s.jawatan}</span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          ) : null}
        </article>
      </div>
    </div>
  );
}
