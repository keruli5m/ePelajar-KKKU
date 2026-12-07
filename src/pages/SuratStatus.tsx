import { useCallback, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Copy, Download, Eye, FileBadge, Loader2, RefreshCw, Send, XCircle } from 'lucide-react';
import KepalaHalaman from '@/components/KepalaHalaman';
import { tarikhMelayu, type PermohonanAwam } from '@/data/surat';
import { PAUTAN } from '@/data/portal';

export function useSurat(id?: string) {
  const [data, setData] = useState<PermohonanAwam | null>(null);
  const [ralat, setRalat] = useState('');
  const [memuat, setMemuat] = useState(true);
  const muat = useCallback(async () => {
    if (!id) return;
    setMemuat(true);
    setRalat('');
    try {
      const r = await fetch(`/api/surat?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Tidak dapat menyemak permohonan.');
      setData(d);
    } catch (e) {
      setRalat((e as Error).message);
      setData(null);
    } finally {
      setMemuat(false);
    }
  }, [id]);
  useEffect(() => {
    muat();
  }, [muat]);
  return { data, ralat, memuat, muat };
}

const GAYA = {
  MENUNGGU: { ikon: Clock, label: 'Sedang disemak', warna: 'border-amber-200 bg-amber-50 text-amber-800', sub: 'Permohonan anda sedang menunggu semakan staf HEP. Sila semak semula halaman ini kemudian.' },
  LULUS: { ikon: CheckCircle2, label: 'Diluluskan', warna: 'border-emerald-200 bg-emerald-50 text-emerald-800', sub: 'Surat anda sedia untuk dimuat turun.' },
  DITOLAK: { ikon: XCircle, label: 'Tidak diluluskan', warna: 'border-red-200 bg-red-50 text-red-800', sub: 'Sila semak sebab di bawah dan hantar permohonan baharu jika perlu.' },
} as const;

export default function SuratStatus() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { data, ralat, memuat, muat } = useSurat(id);
  const [disalin, setDisalin] = useState(false);
  const pautan = `${location.origin}${location.pathname}#/surat/${id}`;

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(pautan);
      setDisalin(true);
      setTimeout(() => setDisalin(false), 2000);
    } catch {
      /* abaikan */
    }
  };

  const g = data ? GAYA[data.status] : null;

  return (
    <>
      <KepalaHalaman ikon={FileBadge} tajuk="Status Surat Pengesahan" sub="Semak status permohonan dan muat turun surat yang telah diluluskan." />
      <section className="kontena max-w-3xl pt-10">
        {params.get('baru') && data && (
          <div className="kad mb-5 border-l-4 border-l-emerald-500 p-5">
            <p className="font-extrabold text-ink-900">Permohonan berjaya dihantar ✓</p>
            <p className="mt-1 text-sm text-slate-600">Simpan pautan halaman ini untuk menyemak status dan memuat turun surat kemudian.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <code className="flex-1 truncate rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700">{pautan}</code>
              <button onClick={salin} className="btn-garis !py-1.5"><Copy size={14} /> {disalin ? 'Disalin!' : 'Salin pautan'}</button>
            </div>
          </div>
        )}

        {memuat && !data && <div className="kad grid place-items-center p-16 text-slate-500"><Loader2 className="animate-spin" /></div>}
        {ralat && (
          <div className="kad p-8 text-center">
            <p className="font-bold text-ink-900">{ralat}</p>
            <Link to="/surat-pengesahan" className="btn-pejal mt-5">Buat permohonan baharu</Link>
          </div>
        )}

        {data && g && (
          <div className="kad overflow-hidden">
            <div className={`flex items-center gap-3 border-b px-6 py-4 ${g.warna}`}>
              <g.ikon size={22} />
              <div className="flex-1">
                <p className="font-extrabold">{g.label}</p>
                <p className="text-sm opacity-90">{g.sub}</p>
              </div>
              <button onClick={muat} className="rounded-full p-2 hover:bg-black/5" aria-label="Muat semula"><RefreshCw size={16} className={memuat ? 'animate-spin' : ''} /></button>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 p-6 text-sm sm:grid-cols-2">
              {[
                ['Nama', data.nama],
                ['No. kad pengenalan', data.icBertopeng],
                ['Program', data.program],
                ['Semester / tamat', `Semester ${data.semester} · ${data.tamat}`],
                ['Tarikh mohon', tarikhMelayu(data.dihantar)],
                ...(data.ruj ? [['No. rujukan', data.ruj]] : []),
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{k}</dt>
                  <dd className="mt-0.5 font-semibold text-ink-900">{v}</dd>
                </div>
              ))}
            </dl>

            {data.status === 'DITOLAK' && data.sebabTolak && (
              <div className="mx-6 mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <p className="font-bold">Sebab:</p>
                <p>{data.sebabTolak}</p>
              </div>
            )}

            {data.status === 'LULUS' && data.emelDihantar && data.emelBertopeng && (
              <p className="mx-6 mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                📧 Surat telah dihantar ke emel <b>{data.emelBertopeng}</b>. Semak juga folder <i>Spam</i> / <i>Promotions</i>.
              </p>
            )}
            {data.status === 'MENUNGGU' && data.emelBertopeng && (
              <p className="mx-6 mb-4 text-sm text-slate-500">Surat akan dihantar ke <b>{data.emelBertopeng}</b> selepas diluluskan.</p>
            )}
            <div className="flex flex-wrap gap-3 border-t border-slate-100 p-6">
              {data.status === 'LULUS' && (
                <>
                  <a href={`/api/surat?id=${data.id}&pdf=1`} className="btn-pejal"><Download size={16} /> Muat Turun Surat (PDF)</a>
                  <a href={`/api/surat?id=${data.id}&pdf=1&papar=1`} target="_blank" rel="noopener noreferrer" className="btn-garis"><Eye size={16} /> Lihat</a>
                </>
              )}
              {data.status === 'DITOLAK' && <Link to="/surat-pengesahan" className="btn-pejal">Mohon semula</Link>}
              <a href={PAUTAN.telegramHep} target="_blank" rel="noopener noreferrer" className="btn-garis"><Send size={16} /> Hubungi HEP (Telegram)</a>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
