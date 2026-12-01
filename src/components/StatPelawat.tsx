import { Users } from 'lucide-react';
import { fmt, useRingkasanPelawat } from '@/lib/statistik';

// Kiraan pelawat unik awam — papan pemuka & footer
export default function StatPelawat({ gaya = 'kad' }: { gaya?: 'kad' | 'kaki' }) {
  const d = useRingkasanPelawat();
  const item = [
    ['Hari Ini', d?.hariIni],
    ['Bulan Ini', d?.bulanIni],
    ['Jumlah Pelawat', d?.jumlah],
  ] as const;

  if (gaya === 'kaki') {
    return (
      <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white"><Users size={14} className="text-oren-500" /> Statistik Pengunjung</p>
        <dl className="grid grid-cols-3 gap-2 text-center">
          {item.map(([l, n]) => (
            <div key={l}>
              <dt className="text-[10px] uppercase tracking-wide text-slate-400">{l}</dt>
              <dd className="mt-0.5 font-extrabold tabular-nums text-white">{n == null ? '–' : fmt(n)}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div className="kad mt-4 flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3 sm:w-56 sm:shrink-0">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Users size={21} /></span>
        <div>
          <p className="text-sm font-extrabold text-ink-900">Statistik Pengunjung</p>
          <p className="text-[11px] text-slate-400">Pelawat unik portal ini</p>
        </div>
      </div>
      <dl className="grid flex-1 grid-cols-3 divide-x divide-slate-100 text-center">
        {item.map(([l, n]) => (
          <div key={l} className="px-2">
            <dd className="text-lg font-extrabold tabular-nums text-brand-700 sm:text-2xl">{n == null ? '–' : fmt(n)}</dd>
            <dt className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">{l}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
