import { useMemo, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { LABEL_JENIS_HEP, SESI_TAKWIM_HEP, TAKWIM_HEP, bulanItemHep, statusItemHep, type JenisTakwimHep } from '@/data/takwimHep';
import TajukSeksyen from '@/components/TajukSeksyen';

const GAYA: Record<JenisTakwimHep, { titik: string; lencana: string }> = {
  aktiviti: { titik: 'bg-brand-600', lencana: 'border-brand-200 bg-brand-50 text-brand-700' },
  cuti: { titik: 'bg-red-600', lencana: 'border-red-200 bg-red-50 text-red-700' },
  akademik: { titik: 'bg-sky-600', lencana: 'border-sky-200 bg-sky-50 text-sky-700' },
};

type Tapis = 'semua' | JenisTakwimHep;

export default function TakwimHep({ atas = false }: { atas?: boolean }) {
  const [tapis, setTapis] = useState<Tapis>('semua');
  const [sorokLepas, setSorokLepas] = useState(true);

  const kumpulan = useMemo(() => {
    const xs = TAKWIM_HEP.map((i) => ({ ...i, status: statusItemHep(i) }))
      .filter((i) => tapis === 'semua' || i.jenis === tapis)
      .filter((i) => !sorokLepas || i.status !== 'lepas');
    const seterusnya = xs.find((i) => i.status === 'akan' && i.jenis === 'aktiviti');
    const m = new Map<string, (typeof xs[number] & { seterusnya: boolean })[]>();
    for (const i of xs) {
      const k = bulanItemHep(i);
      if (!m.has(k)) m.set(k, []);
      m.get(k)!.push({ ...i, seterusnya: i === seterusnya });
    }
    return [...m.entries()];
  }, [tapis, sorokLepas]);

  const bilLepas = TAKWIM_HEP.filter((i) => statusItemHep(i) === 'lepas').length;

  return (
    <section id="takwim-hep" className={`kontena ${atas ? 'pt-8' : 'pt-16'}`}>
      <TajukSeksyen ikon={CalendarCheck} tajuk={`Takwim Unit Pembangunan Pelajar · ${SESI_TAKWIM_HEP}`} />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {(['semua', 'aktiviti', 'cuti', 'akademik'] as Tapis[]).map((t) => (
          <button
            key={t}
            onClick={() => setTapis(t)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${tapis === t ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'}`}
          >
            {t !== 'semua' && <span className={`h-2 w-2 rounded-full ${tapis === t ? 'bg-white' : GAYA[t].titik}`} />}
            {t === 'semua' ? 'Semua' : LABEL_JENIS_HEP[t]}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-xs font-semibold text-slate-600">
          <input type="checkbox" checked={sorokLepas} onChange={(e) => setSorokLepas(e.target.checked)} className="h-4 w-4 accent-brand-600" />
          Sorok yang telah berlalu{bilLepas ? ` (${bilLepas})` : ''}
        </label>
      </div>

      <div className="kad overflow-hidden">
        {kumpulan.length === 0 && <p className="p-10 text-center text-sm text-slate-500">Tiada item untuk paparan ini.</p>}
        {kumpulan.map(([bulan, xs]) => (
          <div key={bulan}>
            <h3 className="border-b border-slate-100 bg-slate-50 px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-ink-900">{bulan}</h3>
            <ul className="divide-y divide-slate-100">
              {xs.map((i) => (
                <li
                  key={i.mula + i.aktiviti}
                  className={`flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:gap-5 ${i.status === 'lepas' ? 'opacity-50' : ''} ${i.status === 'kini' ? 'bg-oren-500/10' : i.seterusnya ? 'bg-brand-50/60' : ''}`}
                >
                  <span className="flex w-56 shrink-0 items-center gap-2 text-xs font-bold text-slate-600">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${GAYA[i.jenis].titik}`} aria-hidden />
                    {i.tarikh}
                  </span>
                  <span className={`flex-1 text-sm ${i.jenis === 'aktiviti' ? 'font-bold text-ink-900' : i.jenis === 'cuti' ? 'font-semibold text-red-700' : 'font-bold uppercase tracking-wide text-sky-700'}`}>
                    {i.aktiviti}
                    {i.status === 'kini' && <span className="ml-2 rounded-full bg-oren-500 px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-white">Sedang berlangsung</span>}
                    {i.seterusnya && <span className="ml-2 rounded-full bg-brand-600 px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-white">Aktiviti seterusnya</span>}
                  </span>
                  <span className="flex shrink-0 flex-wrap items-center gap-2">
                    <span className={`lencana ${GAYA[i.jenis].lencana}`}>{LABEL_JENIS_HEP[i.jenis]}</span>
                    <span className="text-[11px] text-slate-400">{i.catatan}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Rujukan: Takwim PdP Kolej Komuniti Kulim {SESI_TAKWIM_HEP} (disahkan 17/11/2026) dan senarai cuti umum Negeri Kedah 2027. Tarikh aktiviti tertakluk kepada perubahan — hebahan rasmi akan dibuat di portal & channel Telegram HEP.
      </p>
    </section>
  );
}
