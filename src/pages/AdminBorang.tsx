import { useCallback, useEffect, useMemo, useState } from 'react';
import { BellRing, Copy, ExternalLink, Loader2, Paperclip, RefreshCw, Search, Trash2 } from 'lucide-react';
import Modal from '@/components/Modal';
import ButangPadam from '@/components/ButangPadam';
import { BORANG_DALAMAN, borangDalaman, LABEL_STATUS, paparNilai, type PermohonanBorang, type StatusBorang } from '@/data/borangDalaman';

type Api = <T>(aksi: string, opts?: { id?: string; body?: unknown }) => Promise<T>;

const LENCANA: Record<StatusBorang, string> = {
  MENUNGGU: 'border-amber-200 bg-amber-50 text-amber-700',
  DILULUSKAN: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  DITOLAK: 'border-red-200 bg-red-50 text-red-700',
  SELESAI: 'border-sky-200 bg-sky-50 text-sky-700',
};

// ------------------------------------------------------------ Butiran permohonan
function Butiran({ p, api, token, onKemaskini, onTutup, onPadam }: {
  p: PermohonanBorang; api: Api; token: string; onKemaskini: (p: PermohonanBorang) => void; onTutup: () => void; onPadam: () => void;
}) {
  const def = borangDalaman(p.borang);
  const [catatan, setCatatan] = useState(p.catatan || '');
  const [sibuk, setSibuk] = useState('');
  const [ralat, setRalat] = useState('');
  const [disalin, setDisalin] = useState(false);

  const tukar = async (status: StatusBorang) => {
    setSibuk(status);
    setRalat('');
    try {
      onKemaskini(await api<PermohonanBorang>('borang-kemaskini', { body: { id: p.id, status, catatan } }));
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setSibuk('');
    }
  };

  const lihatFail = async () => {
    setSibuk('fail');
    try {
      const r = await fetch(`/api/admin?aksi=borang-fail&id=${p.id}`, { headers: { Authorization: `Bearer ${token}` } });
      if (!r.ok) throw new Error('Gagal memuat turun lampiran');
      const url = URL.createObjectURL(await r.blob());
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setSibuk('');
    }
  };

  const pautanStatus = `${location.origin}${location.pathname}#/permohonan/${p.id}`;
  const mesej = `Salam ${p.jawapan.nama}, status permohonan "${def?.tajuk}" anda: ${LABEL_STATUS[p.status]}.${p.catatan ? ` Catatan: ${p.catatan}.` : ''} Semak: ${pautanStatus}`;

  return (
    <Modal tajuk={p.jawapan.nama || '—'} onTutup={onTutup} lebar="max-w-2xl" lencana={<span className={`lencana ${LENCANA[p.status]}`}>{LABEL_STATUS[p.status]}</span>}>
      <p className="mb-4 text-sm font-bold text-brand-700">{def?.tajuk}</p>
      <dl className="divide-y divide-slate-100 rounded-xl border border-slate-200 text-sm">
        {def?.medan.filter((m) => m.jenis !== 'fail').map((m) => (
          <div key={m.id} className="grid grid-cols-[150px_minmax(0,1fr)] gap-3 px-4 py-2.5">
            <dt className="text-slate-500">{m.label}</dt>
            <dd className="whitespace-pre-line font-semibold text-ink-900">{paparNilai(m, p.jawapan[m.id] || '')}</dd>
          </div>
        ))}
        {p.fail && (
          <div className="grid grid-cols-[150px_minmax(0,1fr)] gap-3 px-4 py-2.5">
            <dt className="text-slate-500">Lampiran</dt>
            <dd>
              <button onClick={lihatFail} disabled={!!sibuk} className="inline-flex items-center gap-1.5 font-bold text-brand-700 hover:underline">
                {sibuk === 'fail' ? <Loader2 size={14} className="animate-spin" /> : <Paperclip size={14} />} {p.fail.nama} ({(p.fail.saiz / 1024).toFixed(0)} KB)
              </button>
            </dd>
          </div>
        )}
      </dl>
      <p className="mt-3 text-xs text-slate-500">
        Dihantar {new Date(p.dihantar).toLocaleString('ms-MY')}
        {p.dikemaskini && ` · Dikemas kini ${new Date(p.dikemaskini).toLocaleString('ms-MY')} oleh ${p.oleh}`}
      </p>

      <label className="mt-5 block text-sm font-bold text-slate-700">Catatan untuk pelajar (dipaparkan di halaman status)
        <textarea value={catatan} onChange={(e) => setCatatan(e.target.value)} rows={3} maxLength={500} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-normal outline-none focus:border-brand-400" placeholder="cth: Sila ambil kad di kaunter HEP pada hari Khamis. / Sebab tidak diluluskan…" />
      </label>
      {ralat && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{ralat}</p>}

      <div className="mt-4 flex flex-wrap gap-2">
        {(['DILULUSKAN', 'SELESAI', 'DITOLAK', 'MENUNGGU'] as StatusBorang[]).map((s) => (
          <button
            key={s}
            onClick={() => tukar(s)}
            disabled={!!sibuk}
            className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-sm font-bold transition disabled:opacity-50 ${p.status === s ? LENCANA[s] : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {sibuk === s && <Loader2 size={14} className="animate-spin" />} {s === 'MENUNGGU' ? 'Tanda Menunggu' : LABEL_STATUS[s]}
          </button>
        ))}
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(mesej);
              setDisalin(true);
              setTimeout(() => setDisalin(false), 2000);
            } catch {
              /* abaikan */
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-100"
        >
          <Copy size={14} /> {disalin ? 'Disalin!' : 'Salin Mesej Pelajar'}
        </button>
        <ButangPadam
          amaran={`Permohonan ${p.jawapan.nama} (${def?.tajuk}) akan dipadam dari portal.${p.fail ? ' Salinan lampiran dalam chat Telegram staf tidak terjejas.' : ''}`}
          onPadam={async () => {
            await api('borang-padam', { body: { id: p.id } });
            onPadam();
          }}
        />
      </div>
      <p className="mt-2 text-xs text-slate-500">Catatan disimpan bersama status yang dipilih.</p>
    </Modal>
  );
}

// ------------------------------------------------------------ Panel borang
export function PanelBorang({ api, token }: { api: Api; token: string }) {
  const [data, setData] = useState<PermohonanBorang[]>([]);
  const [memuat, setMemuat] = useState(false);
  const [ralat, setRalat] = useState('');
  const [jenis, setJenis] = useState('SEMUA');
  const [status, setStatus] = useState<'SEMUA' | StatusBorang>('MENUNGGU');
  const [q, setQ] = useState('');
  const [pilih, setPilih] = useState<PermohonanBorang | null>(null);

  const muat = useCallback(async () => {
    setMemuat(true);
    setRalat('');
    try {
      setData((await api<{ senarai: PermohonanBorang[] }>('borang-senarai')).senarai);
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setMemuat(false);
    }
  }, [api]);
  useEffect(() => {
    muat();
  }, [muat]);

  const senarai = useMemo(() => {
    const k = q.trim().toLowerCase();
    return data.filter(
      (d) =>
        (jenis === 'SEMUA' || d.borang === jenis) &&
        (status === 'SEMUA' || d.status === status) &&
        (!k || Object.values(d.jawapan).join(' ').toLowerCase().includes(k)),
    );
  }, [data, jenis, status, q]);

  const menunggu = data.filter((d) => d.status === 'MENUNGGU').length;

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
        <select value={jenis} onChange={(e) => setJenis(e.target.value)} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold outline-none">
          <option value="SEMUA">Semua borang</option>
          {BORANG_DALAMAN.map((b) => <option key={b.id} value={b.id}>{b.tajuk.replace('Borang ', '')}</option>)}
        </select>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
          {(['MENUNGGU', 'DILULUSKAN', 'SELESAI', 'DITOLAK', 'SEMUA'] as const).map((s) => (
            <button key={s} onClick={() => setStatus(s)} className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold ${status === s ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600'}`}>
              {s === 'SEMUA' ? 'Semua' : LABEL_STATUS[s]}{s === 'MENUNGGU' && menunggu ? ` (${menunggu})` : ''}
            </button>
          ))}
        </div>
        <label className="relative flex-1 lg:max-w-xs">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama / matrik" className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-brand-400" />
        </label>
        <button onClick={muat} className="btn-garis !py-2"><RefreshCw size={15} className={memuat ? 'animate-spin' : ''} /></button>
      </div>
      {ralat && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{ralat}</p>}
      <div className="kad overflow-hidden">
        {senarai.length === 0 ? (
          <p className="p-12 text-center text-sm text-slate-500">{memuat ? 'Memuatkan…' : 'Tiada permohonan.'}</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {senarai.map((d) => {
              const def = borangDalaman(d.borang);
              return (
                <li key={d.id}>
                  <button onClick={() => setPilih(d)} className="grid w-full grid-cols-1 gap-1 px-5 py-4 text-left transition hover:bg-slate-50 sm:grid-cols-[minmax(0,1fr)_170px_130px] sm:items-center sm:gap-4">
                    <span className="min-w-0">
                      <span className="block truncate font-bold text-ink-900">{d.jawapan.nama} {d.fail && <Paperclip size={13} className="inline text-slate-400" />}</span>
                      <span className="block truncate text-xs text-slate-500">
                        {def?.tajuk.replace('Borang ', '')} · {def?.ringkasan.map((id) => paparNilai(def.medan.find((m) => m.id === id), d.jawapan[id] || '')).join(' · ')}
                      </span>
                    </span>
                    <span className="text-xs text-slate-500">{new Date(d.dihantar).toLocaleString('ms-MY', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                    <span className={`lencana w-fit ${LENCANA[d.status]}`}>{LABEL_STATUS[d.status]}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {pilih && (
        <Butiran
          key={pilih.id + pilih.status + (pilih.dikemaskini ?? '')}
          p={pilih}
          api={api}
          token={token}
          onTutup={() => setPilih(null)}
          onPadam={() => {
            setData((xs) => xs.filter((x) => x.id !== pilih.id));
            setPilih(null);
          }}
          onKemaskini={(b) => {
            setPilih(b);
            setData((xs) => xs.map((x) => (x.id === b.id ? b : x)));
          }}
        />
      )}
    </div>
  );
}

// ------------------------------------------------------------ Notifikasi staf
interface StafTg {
  chatId: number;
  nama: string;
  sejak: string;
}

export function PanelNotifikasiStaf({ api, namaStaf }: { api: Api; namaStaf: string }) {
  const [senarai, setSenarai] = useState<StafTg[]>([]);
  const [pautan, setPautan] = useState('');
  const [ralat, setRalat] = useState('');
  const [sibuk, setSibuk] = useState(false);

  const muat = useCallback(async () => {
    try {
      setSenarai((await api<{ senarai: StafTg[] }>('staf-senarai')).senarai);
    } catch (e) {
      setRalat((e as Error).message);
    }
  }, [api]);
  useEffect(() => {
    muat();
  }, [muat]);

  const jana = async () => {
    setSibuk(true);
    setRalat('');
    try {
      setPautan((await api<{ pautan: string }>('staf-kod', { body: { nama: namaStaf } })).pautan);
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setSibuk(false);
    }
  };

  const [uji, setUji] = useState('');
  const hantarUji = async () => {
    setUji('Menghantar…');
    try {
      const d = await api<{ dihantar: number }>('staf-uji', { body: {} });
      setUji(`Mesej ujian dihantar kepada ${d.dihantar} staf. Semak Telegram anda.`);
    } catch (e) {
      setUji((e as Error).message);
    }
  };

  const buang = async (s: StafTg) => {
    await api('staf-buang', { body: { chatId: s.chatId } }).catch(() => {});
    muat();
  };

  return (
    <div className="kad mt-6 p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600"><BellRing size={20} /></span>
        <div>
          <h3 className="font-extrabold text-ink-900">Notifikasi permohonan baharu</h3>
          <p className="text-sm text-slate-500">Staf berdaftar akan menerima mesej Telegram daripada bot setiap kali pelajar menghantar borang atau permohonan surat. Lampiran pelajar juga dihantar ke sini.</p>
        </div>
      </div>

      <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
        {senarai.length === 0 && <li className="p-4 text-sm text-slate-500">Belum ada staf berdaftar.</li>}
        {senarai.map((s) => (
          <li key={s.chatId} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
            <span>
              <b className="text-ink-900">{s.nama}</b>
              <span className="block text-xs text-slate-500">Sejak {new Date(s.sejak).toLocaleDateString('ms-MY')}</span>
            </span>
            <button onClick={() => buang(s)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label={`Buang ${s.nama}`}><Trash2 size={16} /></button>
          </li>
        ))}
      </ul>

      {senarai.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button onClick={hantarUji} className="btn-garis !py-1.5 text-xs"><BellRing size={14} /> Hantar Notifikasi Ujian</button>
          {uji && <span className="text-xs font-semibold text-slate-600">{uji}</span>}
        </div>
      )}
      {ralat && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{ralat}</p>}
      {pautan ? (
        <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
          <p className="font-bold">Buka pautan ini di telefon/komputer yang ada Telegram kau, kemudian tekan <i>Start</i>:</p>
          <a href={pautan} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 break-all rounded-full bg-[#229ED9] px-4 py-2 font-bold text-white hover:brightness-110">
            Daftar sebagai {namaStaf} <ExternalLink size={14} />
          </a>
          <p className="mt-2 text-xs">Pautan sah 15 minit dan boleh digunakan sekali. Selepas itu, tekan "Semak" untuk lihat senarai dikemas kini.</p>
          <button onClick={muat} className="mt-2 text-xs font-bold underline">Semak</button>
        </div>
      ) : (
        <button onClick={jana} disabled={sibuk} className="btn-pejal mt-4 !py-2 disabled:opacity-60">
          {sibuk ? <Loader2 size={15} className="animate-spin" /> : <BellRing size={15} />} Daftar Telegram Saya untuk Notifikasi
        </button>
      )}
    </div>
  );
}
