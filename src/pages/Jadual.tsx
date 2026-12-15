import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CalendarDays, Download, ExternalLink, GraduationCap, MapPin, Printer, User } from 'lucide-react';
import { HARI, JADUAL_KELAS, SENARAI_KELAS, SESI_JADUAL, SESI_TAKWIM, TAKWIM, TAKWIM_PDF } from '@/data/akademik';
import { PAUTAN } from '@/data/portal';
import { hariJadual, statusTakwim } from '@/lib/data';
import KepalaHalaman from '@/components/KepalaHalaman';
import { useKelasSaya } from '@/components/KelasHariIni';

// Lajur: pagi awal, pagi lewat (10.15 / 11.15), petang
// Lajur: pagi (8.00/9.00), tengah hari (10.15/11.15), petang (2.00)
const LAJUR = [['8.00', '9.00'], ['10.15', '11.15'], ['2.00']];

export default function Jadual() {
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState<'kelas' | 'takwim'>(params.get('tab') === 'takwim' ? 'takwim' : 'kelas');
  const [kelas, setKelas] = useKelasSaya();
  const hariIni = hariJadual();
  const status = statusTakwim();

  useEffect(() => {
    const k = params.get('kelas');
    if (k && JADUAL_KELAS[k]) {
      setKelas(k);
      setTab('kelas');
      params.delete('kelas');
      setParams(params, { replace: true });
    }
  }, [params, setParams, setKelas]);

  const info = SENARAI_KELAS.find((k) => k.id === kelas)!;
  const jadual = JADUAL_KELAS[kelas];

  return (
    <>
      <KepalaHalaman ikon={CalendarDays} tajuk="Jadual & Takwim" sub={`Takwim akademik ${SESI_TAKWIM} dan jadual waktu kelas.`}>
        <div className="mt-7 flex flex-wrap gap-2">
          {(['kelas', 'takwim'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm font-bold transition ${tab === t ? 'bg-brand-600 text-white' : 'bg-white/10 text-slate-200 hover:bg-white/20'}`}>
              {t === 'kelas' ? 'Jadual Kelas' : 'Takwim Akademik'}
            </button>
          ))}
          <a href={PAUTAN.ccms} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-bold text-slate-200 hover:bg-white/20">
            <GraduationCap size={15} /> Semak Keputusan (CCMS) <ExternalLink size={13} />
          </a>
        </div>
      </KepalaHalaman>

      {tab === 'kelas' ? (
        <section className="kontena pt-8">
          <div className="tiada-cetak no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1">
            {SENARAI_KELAS.map((k) => (
              <button key={k.id} onClick={() => setKelas(k.id)} className={`whitespace-nowrap rounded-xl border-2 px-4 py-2 text-sm font-extrabold transition ${k.id === kelas ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-ink-800 hover:border-brand-300'}`}>
                {k.nama}
              </button>
            ))}
          </div>

          {SESI_JADUAL !== SESI_TAKWIM && (
            <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              <b>Perhatian:</b> Jadual waktu di bawah ialah untuk <b>{SESI_JADUAL}</b>. Jadual {SESI_TAKWIM} belum dikemas kini — sila semak dengan pensyarah atau ketua program.
            </p>
          )}
          <div className="kad overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-600">{SESI_JADUAL}</p>
                <h2 className="text-xl font-extrabold text-ink-900">Jadual Waktu Kelas {info.nama}</h2>
              </div>
              <div className="tiada-cetak flex gap-2">
                <a href={info.pdf} target="_blank" rel="noopener noreferrer" className="btn-garis !py-1.5"><Download size={15} /> PDF Rasmi</a>
                <button onClick={() => window.print()} className="btn-pejal !py-1.5"><Printer size={15} /> Cetak</button>
              </div>
            </div>

            {/* Paparan desktop: grid */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="bg-ink-900 text-left text-xs uppercase tracking-wider text-white">
                    <th className="w-28 px-4 py-3">Hari</th>
                    <th className="px-4 py-3"><div className="grid grid-cols-3 gap-2"><span>Pagi (8.00 – 10.00)</span><span>Tengah hari (10.15 – 1.15)</span><span>Petang (2.00 – 5.00)</span></div></th>
                  </tr>
                </thead>
                <tbody>
                  {HARI.map((h) => (
                    <tr key={h} className={`border-b border-slate-100 align-top ${h === hariIni ? 'bg-brand-50/60' : ''}`}>
                      <td className="px-4 py-4 font-extrabold text-ink-900">
                        {h}
                        {h === hariIni && <span className="mt-1 block text-[10px] font-bold text-brand-600">HARI INI</span>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="grid grid-cols-3 gap-2">
                          {LAJUR.map((mula) => {
                            const slot = (jadual[h] ?? []).filter((x) => mula.some((m) => x.time.startsWith(m + ' ')));
                            return slot.length ? (
                              <div key={mula[0]} className="space-y-2">
                                {slot.map((s) => (
                                  <div key={s.time} className="rounded-xl border border-slate-200 bg-white p-3">
                                    <p className="text-[11px] font-bold text-brand-700">{s.time}</p>
                                    <p className="mt-1 text-[13px] font-bold leading-snug text-ink-900">{s.subject}</p>
                                    {s.lecturer && <p className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500"><User size={11} className="shrink-0" /> {s.lecturer}</p>}
                                    {s.location && <p className="flex items-center gap-1 text-[11px] text-slate-500"><MapPin size={11} className="shrink-0" /> {s.location}</p>}
                                    {s.nota && <p className="mt-1 text-[11px] italic text-amber-700">{s.nota}</p>}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div key={mula[0]} className="grid min-h-16 place-items-center rounded-xl border border-dashed border-slate-200 text-[11px] text-slate-300">—</div>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paparan mudah alih: senarai */}
            <div className="divide-y divide-slate-100 md:hidden">
              {HARI.map((h) => (
                <div key={h} className={`p-4 ${h === hariIni ? 'bg-brand-50/60' : ''}`}>
                  <p className="mb-2 text-sm font-extrabold text-ink-900">{h} {h === hariIni && <span className="text-xs text-brand-600">· Hari ini</span>}</p>
                  <div className="space-y-2">
                    {(jadual[h] ?? []).map((s, i) => (
                      <div key={i} className="rounded-xl border border-slate-200 bg-white p-3">
                        <p className="text-[11px] font-bold text-brand-700">{s.time}</p>
                        <p className="text-sm font-bold text-ink-900">{s.subject}</p>
                        <p className="text-xs text-slate-500">{[s.lecturer, s.location].filter(Boolean).join(' · ')}</p>
                        {s.nota && <p className="text-xs italic text-amber-700">{s.nota}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">Rujuk PDF rasmi sekiranya terdapat perbezaan atau perubahan jadual.</p>
        </section>
      ) : (
        <section className="kontena pt-8">
          <div className="kad mb-6 flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-brand-600 p-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Takwim PdP {SESI_TAKWIM} · Status hari ini</p>
              <p className="text-lg font-extrabold text-ink-900">{status.label}</p>
              <p className="text-sm text-slate-500">{status.perincian}</p>
            </div>
            <div className="tiada-cetak flex flex-wrap gap-2">
              <a href={TAKWIM_PDF} target="_blank" rel="noopener noreferrer" className="btn-pejal"><Download size={15} /> Takwim Rasmi (PDF)</a>
              <button onClick={() => window.print()} className="btn-garis"><Printer size={15} /> Cetak</button>
            </div>
          </div>
          <Link to="/aktiviti?ke=takwim" className="tiada-cetak mb-6 flex items-center justify-between gap-3 rounded-xl border border-brand-100 bg-brand-50 px-5 py-3 text-sm font-semibold text-brand-800 hover:bg-brand-100">
            <span>📅 Lihat juga <b>Takwim Unit Pembangunan Pelajar</b> — perhimpunan, PRK, kem kepimpinan, program Ramadan & cuti umum Kedah</span>
            <span className="shrink-0 font-bold">→</span>
          </Link>

          <div className="kad overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="bg-ink-900 text-left text-xs uppercase tracking-wider text-white">
                    <th className="w-20 px-4 py-3">Minggu</th>
                    <th className="w-52 px-4 py-3">Tarikh</th>
                    <th className="px-4 py-3">Aktiviti</th>
                    <th className="w-48 px-4 py-3">Catatan</th>
                  </tr>
                </thead>
                <tbody>
                  {TAKWIM.map((r, i) => (
                    <tr key={r.date} className={`border-b border-slate-100 align-top ${i === status.indeks ? 'bg-brand-50' : r.isBreak ? 'bg-amber-50/60' : ''}`}>
                      <td className="px-4 py-3 font-extrabold text-ink-900">
                        {r.week || '—'}
                        {i === status.indeks && <span className="mt-1 block text-[10px] font-bold text-brand-600">KINI</span>}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-600">{r.date}</td>
                      <td className="px-4 py-3">
                        <ul className="space-y-1">
                          {r.activities.map((a, j) => (
                            <li key={j} className={j === 0 ? 'font-bold text-ink-900' : 'text-slate-600'}>{a}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500">{r.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
