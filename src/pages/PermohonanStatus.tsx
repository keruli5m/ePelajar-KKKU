import { useCallback, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ClipboardList, Clock, Copy, Loader2, RefreshCw, Send, XCircle } from 'lucide-react';
import KepalaHalaman from '@/components/KepalaHalaman';
import { borangDalaman, LABEL_STATUS, paparNilai, type PermohonanBorangAwam, type StatusBorang } from '@/data/borangDalaman';
import { tarikhMelayu } from '@/data/surat';
import { PAUTAN } from '@/data/portal';

const GAYA: Record<StatusBorang, { ikon: typeof Clock; warna: string; sub: string }> = {
  MENUNGGU: { ikon: Clock, warna: 'border-amber-200 bg-amber-50 text-amber-800', sub: 'Permohonan anda sedang menunggu semakan staf HEP.' },
  DILULUSKAN: { ikon: CheckCircle2, warna: 'border-emerald-200 bg-emerald-50 text-emerald-800', sub: 'Permohonan anda telah diluluskan. Sila rujuk catatan di bawah.' },
  DITOLAK: { ikon: XCircle, warna: 'border-red-200 bg-red-50 text-red-800', sub: 'Permohonan anda tidak diluluskan. Sila rujuk sebab di bawah.' },
  SELESAI: { ikon: CheckCircle2, warna: 'border-sky-200 bg-sky-50 text-sky-800', sub: 'Permohonan anda telah selesai diproses.' },
};

export default function PermohonanStatus() {
  const { id = '' } = useParams();
  const [params] = useSearchParams();
  const [data, setData] = useState<PermohonanBorangAwam | null>(null);
  const [ralat, setRalat] = useState('');
  const [memuat, setMemuat] = useState(true);
  const [disalin, setDisalin] = useState(false);
  const pautan = `${location.origin}${location.pathname}#/permohonan/${id}`;

  const muat = useCallback(async () => {
    setMemuat(true);
    setRalat('');
    try {
      const r = await fetch(`/api/borang?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Tidak dapat menyemak permohonan.');
      setData(d);
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setMemuat(false);
    }
  }, [id]);
  useEffect(() => {
    muat();
  }, [muat]);

  const def = data ? borangDalaman(data.borang) : undefined;
  const g = data ? GAYA[data.status] : null;

  return (
    <>
      <KepalaHalaman ikon={ClipboardList} tajuk="Status Permohonan" sub={def?.tajuk || 'Semak status permohonan borang anda.'} />
      <section className="kontena max-w-3xl pt-10">
        {params.get('baru') && data && (
          <div className="kad mb-5 border-l-4 border-l-emerald-500 p-5">
            <p className="font-extrabold text-ink-900">Permohonan berjaya dihantar ✓</p>
            <p className="mt-1 text-sm text-slate-600">Simpan pautan ini untuk menyemak status permohonan anda kemudian.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <code className="flex-1 truncate rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700">{pautan}</code>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(pautan);
                    setDisalin(true);
                    setTimeout(() => setDisalin(false), 2000);
                  } catch {
                    /* abaikan */
                  }
                }}
                className="btn-garis !py-1.5"
              >
                <Copy size={14} /> {disalin ? 'Disalin!' : 'Salin pautan'}
              </button>
            </div>
          </div>
        )}

        {memuat && !data && <div className="kad grid place-items-center p-16 text-slate-500"><Loader2 className="animate-spin" /></div>}
        {ralat && (
          <div className="kad p-8 text-center">
            <p className="font-bold text-ink-900">{ralat}</p>
            <Link to="/borang" className="btn-pejal mt-5">Ke Borang & Dokumen</Link>
          </div>
        )}

        {data && g && (
          <div className="kad overflow-hidden">
            <div className={`flex items-center gap-3 border-b px-6 py-4 ${g.warna}`}>
              <g.ikon size={22} />
              <div className="flex-1">
                <p className="font-extrabold">{LABEL_STATUS[data.status]}</p>
                <p className="text-sm opacity-90">{g.sub}</p>
              </div>
              <button onClick={muat} className="rounded-full p-2 hover:bg-black/5" aria-label="Muat semula"><RefreshCw size={16} className={memuat ? 'animate-spin' : ''} /></button>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 p-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Nama</dt>
                <dd className="mt-0.5 font-semibold text-ink-900">{data.nama}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Tarikh mohon</dt>
                <dd className="mt-0.5 font-semibold text-ink-900">{tarikhMelayu(data.dihantar)}</dd>
              </div>
              {data.ringkasan.map((r) => (
                <div key={r.label} className={r.nilai.length > 60 ? 'sm:col-span-2' : ''}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{r.label}</dt>
                  <dd className="mt-0.5 whitespace-pre-line font-semibold text-ink-900">{paparNilai(def?.medan.find((m) => m.label === r.label), r.nilai)}</dd>
                </div>
              ))}
              {data.adaFail && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">Lampiran</dt>
                  <dd className="mt-0.5 font-semibold text-emerald-700">Diterima ✓</dd>
                </div>
              )}
            </dl>
            {data.catatan && (
              <div className={`mx-6 mb-6 rounded-xl border p-4 text-sm ${data.status === 'DITOLAK' ? 'border-red-200 bg-red-50 text-red-800' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>
                <p className="font-bold">Catatan HEP:</p>
                <p className="whitespace-pre-line">{data.catatan}</p>
              </div>
            )}
            <div className="flex flex-wrap gap-3 border-t border-slate-100 p-6">
              {data.status === 'DITOLAK' && def && <Link to={`/borang/${def.id}`} className="btn-pejal">Mohon semula</Link>}
              <a href={PAUTAN.telegramHep} target="_blank" rel="noopener noreferrer" className="btn-garis"><Send size={16} /> Hubungi HEP (Telegram)</a>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
