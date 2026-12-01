import { useMemo, useState } from 'react';
import { Building2, Search, Send, Users } from 'lucide-react';
import { DIREKTORI, type JenisStaf } from '@/data/portal';
import KepalaHalaman from '@/components/KepalaHalaman';

const TAB: ('SEMUA' | JenisStaf)[] = ['SEMUA', 'HEP', 'PENYELARAS', 'JPP'];
const LABEL: Record<JenisStaf, string> = { HEP: 'Pegawai HEP', PENYELARAS: 'Penyelaras', JPP: 'Perwakilan Pelajar' };
const WARNA: Record<JenisStaf, string> = {
  HEP: 'border-brand-200 bg-brand-50 text-brand-700',
  PENYELARAS: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  JPP: 'border-amber-200 bg-amber-50 text-amber-700',
};

const inisial = (nama: string) =>
  nama
    .replace(/^(En\.|Pn\.|Cik|Dr\.)\s*/i, '')
    .split(' ')
    .filter((w) => !['bin', 'binti'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export default function Direktori() {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<(typeof TAB)[number]>('SEMUA');

  const senarai = useMemo(
    () =>
      DIREKTORI.filter(
        (s) => (tab === 'SEMUA' || s.jenis === tab) && `${s.nama} ${s.jawatan}`.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [q, tab],
  );

  // Kumpulan ikut jenis untuk paparan "carta"
  const kumpulan = (['HEP', 'PENYELARAS', 'JPP'] as JenisStaf[])
    .map((j) => ({ jenis: j, ahli: senarai.filter((s) => s.jenis === j) }))
    .filter((k) => k.ahli.length);

  return (
    <>
      <KepalaHalaman ikon={Users} tajuk="Direktori & Carta Organisasi" sub="Hubungi pegawai Unit Pembangunan Pelajar dan perwakilan pelajar terus melalui Telegram.">
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <div className="flex max-w-md flex-1 items-center rounded-full bg-white p-1.5 pl-5 shadow-2xl">
            <Search size={18} className="text-brand-600" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama atau jawatan…" className="flex-1 bg-transparent px-3 py-2 text-sm text-ink-900 outline-none" aria-label="Cari pegawai" />
          </div>
          <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-white/10 p-1">
            {TAB.map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${tab === t ? 'bg-brand-600 text-white' : 'text-slate-300 hover:text-white'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </KepalaHalaman>

      <section className="kontena space-y-12 pt-10">
        {kumpulan.map((k) => (
          <div key={k.jenis}>
            <div className="mb-5 flex items-center gap-3">
              <span className={`lencana ${WARNA[k.jenis]}`}>{k.jenis}</span>
              <h2 className="font-extrabold text-ink-900">{LABEL[k.jenis]}</h2>
              <span className="h-px flex-1 bg-slate-200" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {k.ahli.map((s) => (
                <article key={s.id} className="kad flex flex-col p-6 transition hover:shadow-xl">
                  <div className="flex items-start gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-ink-800 to-ink-700 text-lg font-extrabold text-white">{inisial(s.nama)}</span>
                    <div className="min-w-0">
                      <h3 className="font-extrabold leading-snug text-ink-900">{s.nama}</h3>
                      <p className="mt-1 text-sm font-semibold text-brand-700">{s.jawatan}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                        <Building2 size={12} /> {s.unit}
                      </p>
                    </div>
                  </div>
                  <a href={`https://t.me/${s.telegram}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-600">
                    <Send size={15} /> Mesej Telegram
                  </a>
                </article>
              ))}
            </div>
          </div>
        ))}
        {kumpulan.length === 0 && <div className="kad p-12 text-center text-slate-500">Tiada pegawai sepadan.</div>}
      </section>
    </>
  );
}
