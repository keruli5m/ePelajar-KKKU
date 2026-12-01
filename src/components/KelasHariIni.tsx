import { useEffect, useState } from 'react';
import { Clock, MapPin, User } from 'lucide-react';
import { HARI, JADUAL_KELAS, SENARAI_KELAS, SESI_JADUAL, SESI_TAKWIM } from '@/data/akademik';
import { hariJadual } from '@/lib/data';

const KUNCI = 'epelajar_kelas_saya';

export function useKelasSaya() {
  const [kelas, setKelas] = useState<string>(() => {
    try {
      const simpan = localStorage.getItem(KUNCI);
      return simpan && JADUAL_KELAS[simpan] ? simpan : SENARAI_KELAS[0].id;
    } catch {
      return SENARAI_KELAS[0].id;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(KUNCI, kelas);
    } catch {
      /* abaikan */
    }
  }, [kelas]);
  return [kelas, setKelas] as const;
}

// Semak kelas untuk hari tertentu (lalai: hari ini; Jumaat/Sabtu → Ahad)
export default function KelasHariIni({ ringkas = false }: { ringkas?: boolean }) {
  const [kelas, setKelas] = useKelasSaya();
  const hariIni = hariJadual();
  const [hari, setHari] = useState<string>(hariIni ?? 'AHAD');
  const slot = JADUAL_KELAS[kelas]?.[hari] ?? [];

  return (
    <div className="kad p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Semak Kelas</p>
          <h3 className="text-lg font-extrabold text-ink-900">
            {hari === hariIni ? 'Kelas Hari Ini' : `Kelas Hari ${hari.charAt(0) + hari.slice(1).toLowerCase()}`}
          </h3>
          {!hariIni && <p className="text-xs text-slate-500">Hari ini cuti hujung minggu — memaparkan jadual pilihan.</p>}
          {SESI_JADUAL !== SESI_TAKWIM && (
            <p className="mt-1 inline-block rounded-md bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800">
              Jadual {SESI_JADUAL} — jadual {SESI_TAKWIM} belum dikemas kini.
            </p>
          )}
        </div>
        <select
          value={kelas}
          onChange={(e) => setKelas(e.target.value)}
          className="rounded-full border-2 border-brand-600 bg-white px-4 py-2 text-sm font-bold text-brand-700 outline-none"
          aria-label="Pilih kelas"
        >
          {SENARAI_KELAS.map((k) => (
            <option key={k.id} value={k.id}>{k.nama}</option>
          ))}
        </select>
      </div>

      <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto">
        {HARI.map((h) => (
          <button
            key={h}
            onClick={() => setHari(h)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
              h === hari ? 'bg-ink-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {h.slice(0, 3)}
            {h === hariIni && <span className="ml-1 text-brand-400">•</span>}
          </button>
        ))}
      </div>

      <ol className="mt-4 space-y-2.5">
        {slot.length === 0 && <li className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">Tiada kelas.</li>}
        {slot.map((s, i) => (
          <li key={i} className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
            <div className="w-24 shrink-0 text-xs font-bold text-brand-700">
              <Clock size={13} className="mb-0.5 inline" /> {s.time}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold leading-snug text-ink-900">{s.subject}</p>
              {!ringkas && (
                <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                  {s.lecturer && <span className="inline-flex items-center gap-1"><User size={12} /> {s.lecturer}</span>}
                  {s.location && <span className="inline-flex items-center gap-1"><MapPin size={12} /> {s.location}</span>}
                </p>
              )}
              {ringkas && s.location && <p className="mt-0.5 text-xs text-slate-500">{s.location}</p>}
              {s.nota && <p className="mt-0.5 text-xs italic text-amber-700">{s.nota}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
