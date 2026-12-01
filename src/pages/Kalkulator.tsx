import { useMemo, useState } from 'react';
import { Calculator, Info, Plus, RotateCcw, Trash2 } from 'lucide-react';
import KepalaHalaman from '@/components/KepalaHalaman';

// Nilai mata gred rujukan. Sahkan dengan Arahan Peperiksaan & Kaedah Penilaian terkini.
const GRED: [string, number][] = [
  ['A', 4.0], ['A-', 3.67], ['B+', 3.33], ['B', 3.0], ['B-', 2.67], ['C+', 2.33],
  ['C', 2.0], ['C-', 1.67], ['D+', 1.33], ['D', 1.0], ['E', 0.67], ['F', 0.0],
];
const NILAI = Object.fromEntries(GRED);

interface Kursus {
  id: number;
  nama: string;
  kredit: number;
  gred: string;
}

let seq = 4;
const baru = (): Kursus => ({ id: ++seq, nama: '', kredit: 2, gred: 'A' });
const AWAL: Kursus[] = [
  { id: 1, nama: '', kredit: 2, gred: 'A' },
  { id: 2, nama: '', kredit: 2, gred: 'A' },
  { id: 3, nama: '', kredit: 2, gred: 'A' },
  { id: 4, nama: '', kredit: 2, gred: 'A' },
];

const tahap = (n: number) =>
  n >= 3.5 ? { t: 'Cemerlang', w: 'text-emerald-600' } : n >= 3.0 ? { t: 'Kepujian', w: 'text-sky-600' } : n >= 2.0 ? { t: 'Lulus', w: 'text-amber-600' } : { t: 'Perlu perhatian', w: 'text-brand-600' };

export default function Kalkulator() {
  const [kursus, setKursus] = useState<Kursus[]>(AWAL);
  const [hpnmLepas, setHpnmLepas] = useState('');
  const [kreditLepas, setKreditLepas] = useState('');

  const kira = useMemo(() => {
    const jumKredit = kursus.reduce((a, k) => a + (k.kredit || 0), 0);
    const jumMata = kursus.reduce((a, k) => a + (k.kredit || 0) * NILAI[k.gred], 0);
    const pnm = jumKredit ? jumMata / jumKredit : 0;
    const h = parseFloat(hpnmLepas);
    const kl = parseFloat(kreditLepas);
    const adaLepas = !isNaN(h) && !isNaN(kl) && kl > 0 && h >= 0 && h <= 4;
    const hpnm = adaLepas ? (h * kl + jumMata) / (kl + jumKredit) : pnm;
    return { jumKredit, jumMata, pnm, hpnm, adaLepas };
  }, [kursus, hpnmLepas, kreditLepas]);

  const kemas = (id: number, d: Partial<Kursus>) => setKursus((ks) => ks.map((k) => (k.id === id ? { ...k, ...d } : k)));
  const t = tahap(kira.hpnm);

  return (
    <>
      <KepalaHalaman ikon={Calculator} tajuk="Kalkulator PNM & HPNM" sub="Kira anggaran Purata Nilai Mata semester (PNM) dan Himpunan Purata Nilai Mata (HPNM) anda." />

      <section className="kontena grid grid-cols-1 gap-6 pt-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="kad p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-ink-900">Kursus Semester Ini</h2>
            <button onClick={() => setKursus(AWAL)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-700"><RotateCcw size={13} /> Set semula</button>
          </div>

          <div className="hidden grid-cols-[minmax(0,1fr)_96px_120px_36px] gap-3 px-1 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 sm:grid">
            <span>Nama Kursus (pilihan)</span><span>Kredit</span><span>Gred</span><span />
          </div>
          <div className="space-y-3">
            {kursus.map((k, i) => (
              <div key={k.id} className="grid grid-cols-[minmax(0,1fr)_64px_92px_32px] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_96px_120px_36px] sm:gap-3">
                <input value={k.nama} onChange={(e) => kemas(k.id, { nama: e.target.value })} placeholder={`Kursus ${i + 1}`} className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100" aria-label={`Nama kursus ${i + 1}`} />
                <select value={k.kredit} onChange={(e) => kemas(k.id, { kredit: Number(e.target.value) })} className="min-w-0 rounded-xl border border-slate-200 bg-white px-2 py-2.5 text-sm font-bold outline-none" aria-label="Kredit">
                  {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                <select value={k.gred} onChange={(e) => kemas(k.id, { gred: e.target.value })} className="min-w-0 rounded-xl border border-slate-200 bg-white px-2 py-2.5 text-sm font-bold text-brand-700 outline-none" aria-label="Gred">
                  {GRED.map(([g, n]) => <option key={g} value={g}>{g} ({n.toFixed(2)})</option>)}
                </select>
                <button onClick={() => setKursus((ks) => ks.filter((x) => x.id !== k.id))} disabled={kursus.length <= 1} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-brand-50 hover:text-brand-600 disabled:opacity-30" aria-label="Buang kursus">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setKursus((ks) => [...ks, baru()])} className="btn-garis mt-4"><Plus size={15} /> Tambah Kursus</button>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="font-extrabold text-ink-900">Semester Lepas (pilihan)</h3>
            <p className="text-xs text-slate-500">Isi untuk mengira HPNM terkumpul. Kosongkan jika ini semester pertama.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-bold text-slate-600">HPNM semasa
                <input type="number" step="0.01" min="0" max="4" value={hpnmLepas} onChange={(e) => setHpnmLepas(e.target.value)} placeholder="cth: 3.45" className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-brand-400" />
              </label>
              <label className="text-xs font-bold text-slate-600">Jumlah kredit terkumpul
                <input type="number" min="0" value={kreditLepas} onChange={(e) => setKreditLepas(e.target.value)} placeholder="cth: 18" className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-brand-400" />
              </label>
            </div>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="hero-latar overflow-hidden rounded-3xl p-6 text-white shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-300">PNM Semester Ini</p>
            <p className="mt-1 text-5xl font-extrabold tabular-nums">{kira.pnm.toFixed(2)}</p>
            <div className="my-5 h-px bg-white/10" />
            <p className="text-xs font-bold uppercase tracking-widest text-slate-300">HPNM {kira.adaLepas ? 'Terkumpul' : '(sama dengan PNM)'}</p>
            <p className="mt-1 text-3xl font-extrabold tabular-nums text-sun-400">{kira.hpnm.toFixed(2)}</p>
            <p className={`mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-extrabold ${t.w}`}>{t.t}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-center text-xs">
              <div className="rounded-xl bg-white/5 p-3"><p className="text-lg font-extrabold">{kira.jumKredit}</p>Jumlah kredit</div>
              <div className="rounded-xl bg-white/5 p-3"><p className="text-lg font-extrabold">{kira.jumMata.toFixed(2)}</p>Mata kredit</div>
            </div>
          </div>
          <div className="kad flex gap-3 p-4 text-xs leading-relaxed text-slate-500">
            <Info size={16} className="mt-0.5 shrink-0 text-brand-600" />
            <p>Anggaran sahaja. PNM = jumlah (kredit × nilai mata) ÷ jumlah kredit. Nilai mata gred adalah rujukan umum — keputusan rasmi tetap di CCMS dan Arahan Peperiksaan kolej.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
