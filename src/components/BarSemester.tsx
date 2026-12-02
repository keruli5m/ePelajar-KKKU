import { useState } from 'react';
import { CalendarRange } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SESI_TAKWIM } from '@/data/akademik';
import { kemajuanSemester, type SegmenSemester } from '@/lib/data';

// Bar kemajuan semester bersegmen — Minggu 1 hingga 14 (termasuk cuti) dengan label setiap minggu
export default function BarSemester() {
  const k = kemajuanSemester();
  const [pilih, setPilih] = useState<SegmenSemester | null>(null);
  const info = pilih ?? k.segmen.find((s) => s.kini) ?? null;
  const n = k.segmen.length;

  return (
    <div className="kad col-span-3 p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><CalendarRange size={21} /></span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Status Kuliah Semasa · {SESI_TAKWIM}</p>
            <p className="text-xl font-extrabold leading-tight text-brand-700 sm:text-2xl">{k.tajuk}</p>
          </div>
        </div>
        <p className="text-sm text-slate-500">
          <b className="tabular-nums text-ink-900">{k.peratus}%</b> semester kuliah berlalu · {k.perincian}
        </p>
      </div>

      {/* Bar bersegmen */}
      <div className="mt-5" onMouseLeave={() => setPilih(null)}>
        <div
          className="bar-semester grid gap-[3px] rounded-full p-[3px]"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={k.peratus}
          aria-label={`Kemajuan semester ${k.peratus}%`}
        >
          {k.segmen.map((s, i) => (
            <button
              key={s.tarikh}
              type="button"
              onMouseEnter={() => setPilih(s)}
              onFocus={() => setPilih(s)}
              onClick={() => setPilih(s)}
              aria-label={`${s.nama}, ${s.tarikh}`}
              className={`relative h-5 overflow-hidden sm:h-6 ${i === 0 ? 'rounded-l-full' : ''} ${i === n - 1 ? 'rounded-r-full' : ''} ${s.cuti ? 'segmen-cuti' : 'bg-white/70'} ${s.kini ? 'ring-2 ring-oren-500 ring-offset-1 ring-offset-slate-200' : ''}`}
            >
              {s.isi > 0 && (
                <span
                  className={`isi-semester absolute inset-y-0 left-0 ${s.cuti ? 'isi-cuti' : ''} ${s.kini ? 'isi-gerak' : ''}`}
                  style={{ width: `${s.isi * 100}%` }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Label setiap minggu */}
        <div className="mt-1.5 grid gap-[3px] px-[3px]" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {k.segmen.map((s) => (
            <span
              key={s.tarikh}
              className={`text-center text-[10px] font-bold tabular-nums sm:text-xs ${s.kini ? 'text-oren-600' : s.cuti ? 'text-amber-700/80' : s.isi === 1 ? 'text-brand-700' : 'text-slate-400'}`}
            >
              {s.cuti ? <><span className="sm:hidden">C</span><span className="hidden sm:inline">Cuti</span></> : <><span className="hidden sm:inline">M</span>{s.label}</>}
            </span>
          ))}
        </div>
      </div>

      {/* Butiran minggu dipilih / semasa */}
      <div className="mt-4 flex flex-wrap items-start justify-between gap-3 border-t border-slate-100 pt-3 text-sm">
        {info ? (
          <p className="min-w-0 text-slate-600">
            <b className="text-ink-900">{info.nama}</b> <span className="text-slate-400">({info.tarikh})</span>
            {info.aktiviti.length > 0 && <> — {info.aktiviti.join(' · ')}</>}
          </p>
        ) : (
          <p className="text-slate-500">Sentuh mana-mana minggu untuk lihat aktiviti takwim.</p>
        )}
        <Link to="/jadual?tab=takwim" className="shrink-0 text-xs font-bold text-brand-600 hover:underline">Takwim penuh →</Link>
      </div>
    </div>
  );
}
