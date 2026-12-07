import { useCallback, useEffect, useMemo, useState } from 'react';
import { BarChart3, CheckCircle2, Mail, ClipboardList, Clock, Eye, Copy, FileBadge, Loader2, LockKeyhole, LogOut, Megaphone, RefreshCw, Save, Search, Send, ShieldCheck, XCircle } from 'lucide-react';
import { BULAN, PROGRAM, formatIC, tarikhMelayu, type Permohonan, type StatusSurat } from '@/data/surat';
import Modal from '@/components/Modal';
import ButangPadam from '@/components/ButangPadam';
import { PanelHebahan, PanelTelegram } from '@/pages/AdminHebahan';
import { PanelBorang, PanelNotifikasiStaf } from '@/pages/AdminBorang';
import PanelStatistik from '@/pages/AdminStatistik';

const KUNCI = 'epelajar_admin_sesi';

interface Sesi {
  token: string;
  nama: string;
}

const bacaSesi = (): Sesi | null => {
  try {
    return JSON.parse(sessionStorage.getItem(KUNCI) || 'null');
  } catch {
    return null;
  }
};

async function api<T>(sesi: Sesi | null, aksi: string, opts: { id?: string; body?: unknown; q?: Record<string, string> } = {}): Promise<T> {
  const q = new URLSearchParams({ aksi, ...(opts.id ? { id: opts.id } : {}), ...(opts.q ?? {}) });
  const r = await fetch(`/api/admin?${q}`, {
    method: opts.body !== undefined ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', ...(sesi ? { Authorization: `Bearer ${sesi.token}` } : {}) },
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(d.error || `Ralat ${r.status}`) as Error & { kod?: number };
    e.kod = r.status;
    throw e;
  }
  return d as T;
}

// ------------------------------------------------------------ Log masuk
function LogMasuk({ onMasuk }: { onMasuk: (s: Sesi) => void }) {
  const [nama, setNama] = useState('');
  const [kata, setKata] = useState('');
  const [ralat, setRalat] = useState('');
  const [memuat, setMemuat] = useState(false);
  const hantar = async (e: React.FormEvent) => {
    e.preventDefault();
    setMemuat(true);
    setRalat('');
    try {
      const d = await api<Sesi>(null, 'login', { body: { nama, kataLaluan: kata } });
      sessionStorage.setItem(KUNCI, JSON.stringify(d));
      onMasuk(d);
    } catch (err) {
      setRalat((err as Error).message);
    } finally {
      setMemuat(false);
    }
  };
  return (
    <section className="kontena grid min-h-[60vh] place-items-center py-16">
      <form onSubmit={hantar} className="kad w-full max-w-sm space-y-4 p-8">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><LockKeyhole size={22} /></span>
        <div>
          <h1 className="text-xl font-extrabold text-ink-900">Log Masuk Staf HEP</h1>
          <p className="text-sm text-slate-500">Pengurusan surat pengesahan pelajar.</p>
        </div>
        <label className="block text-sm font-bold text-slate-700">Nama anda
          <input value={nama} onChange={(e) => setNama(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-[15px] outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100" placeholder="cth: En. Khairul" required />
        </label>
        <label className="block text-sm font-bold text-slate-700">Kata laluan
          <input type="password" value={kata} onChange={(e) => setKata(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-[15px] outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100" autoComplete="current-password" required />
        </label>
        {ralat && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{ralat}</p>}
        <button disabled={memuat} className="btn-pejal w-full !py-3 disabled:opacity-60">{memuat ? <Loader2 size={18} className="animate-spin" /> : 'Log Masuk'}</button>
      </form>
    </section>
  );
}

// ------------------------------------------------------------ Panel butiran
const LENCANA: Record<StatusSurat, string> = {
  MENUNGGU: 'border-amber-200 bg-amber-50 text-amber-700',
  LULUS: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  DITOLAK: 'border-red-200 bg-red-50 text-red-700',
};

interface InfoEmel {
  sedia: boolean;
  dari: string;
}

function Butiran({ p, sesi, emel, onKemaskini, onTutup, onPadam }: { p: Permohonan; sesi: Sesi; emel: InfoEmel; onKemaskini: (p: Permohonan) => void; onTutup: () => void; onPadam: () => void }) {
  const [b, setB] = useState(() => ({ ...p, bulan: p.tamat.split(' ')[0], tahun: p.tamat.split(' ')[1] }));
  const [ralat, setRalat] = useState('');
  const [sibuk, setSibuk] = useState('');
  const [sebab, setSebab] = useState('');
  const [modTolak, setModTolak] = useState(false);
  const [sahLulus, setSahLulus] = useState(false);
  const [disalin, setDisalin] = useState(false);
  const [maklumEmel, setMaklumEmel] = useState(true);
  const bolehEmel = emel.sedia && Boolean(p.emel);
  const bolehUbah = p.status !== 'LULUS';
  const berubah = ['nama', 'ic', 'matrik', 'program', 'semester', 'telefon', 'emel', 'tujuan'].some((k) => String(b[k as keyof typeof b] ?? '') !== String(p[k as keyof Permohonan] ?? '')) || `${b.bulan} ${b.tahun}` !== p.tamat;

  const jalan = async (aksi: string, body: unknown) => {
    setSibuk(aksi);
    setRalat('');
    try {
      const d = await api<Permohonan>(sesi, aksi, { id: p.id, body });
      onKemaskini(d);
      return true;
    } catch (e) {
      setRalat((e as Error).message);
      return false;
    } finally {
      setSibuk('');
    }
  };

  const simpanUbah = () =>
    jalan('kemaskini', { butiran: { nama: b.nama, ic: b.ic, matrik: b.matrik, program: b.program, semester: Number(b.semester), tamat: `${b.bulan} ${b.tahun}`, telefon: b.telefon, emel: b.emel, tujuan: b.tujuan } });

  const lihatPdf = async () => {
    setSibuk('pdf');
    try {
      const r = await fetch(`/api/admin?aksi=pdf&id=${p.id}`, { headers: { Authorization: `Bearer ${sesi.token}` } });
      if (!r.ok) throw new Error('Gagal menjana PDF');
      const url = URL.createObjectURL(await r.blob());
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setSibuk('');
    }
  };

  const pautanStatus = `${location.origin}${location.pathname}#/surat/${p.id}`;
  const mesejPelajar =
    p.status === 'LULUS'
      ? `Salam ${p.nama}, surat pengesahan pelajar anda telah DILULUSKAN. Muat turun di: ${pautanStatus}`
      : p.status === 'DITOLAK'
        ? `Salam ${p.nama}, permohonan surat pengesahan pelajar anda tidak diluluskan. Sebab: ${p.sebabTolak}. Semak: ${pautanStatus}`
        : `Salam ${p.nama}, berkenaan permohonan surat pengesahan pelajar anda: `;

  const medan = 'mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-400 disabled:bg-slate-50 disabled:text-slate-600';

  return (
    <Modal tajuk={p.nama} onTutup={onTutup} lebar="max-w-2xl" lencana={<span className={`lencana ${LENCANA[p.status]}`}>{p.status}</span>}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 text-xs text-slate-500 sm:grid-cols-2">
          <p>Dihantar: <b className="text-slate-700">{new Date(p.dihantar).toLocaleString('ms-MY')}</b></p>
          {p.diproses && <p>Diproses: <b className="text-slate-700">{new Date(p.diproses).toLocaleString('ms-MY')} ({p.diprosesOleh})</b></p>}
          {p.ruj && <p className="sm:col-span-2">No. rujukan: <b className="text-slate-700">{p.ruj}</b> · Tarikh surat: <b className="text-slate-700">{tarikhMelayu(p.tarikhSurat!)}</b></p>}
          <p className="sm:col-span-2">Tujuan: <b className="text-slate-700">{p.tujuan}</b></p>
        </div>

        <fieldset disabled={!bolehUbah} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="text-xs font-bold text-slate-600 sm:col-span-2">Nama<input value={b.nama} onChange={(e) => setB({ ...b, nama: e.target.value.toUpperCase() })} className={medan} /></label>
          <label className="text-xs font-bold text-slate-600">No. KP<input value={b.ic} onChange={(e) => setB({ ...b, ic: formatIC(e.target.value) })} className={medan} /></label>
          <label className="text-xs font-bold text-slate-600">No. matrik<input value={b.matrik} onChange={(e) => setB({ ...b, matrik: e.target.value.toUpperCase() })} className={medan} /></label>
          <label className="text-xs font-bold text-slate-600 sm:col-span-2">Program
            <input value={b.program} onChange={(e) => setB({ ...b, program: e.target.value.toUpperCase() })} list="senarai-program" className={medan} />
            <datalist id="senarai-program">{PROGRAM.map((x) => <option key={x} value={x} />)}</datalist>
          </label>
          <label className="text-xs font-bold text-slate-600">Semester
            <select value={b.semester} onChange={(e) => setB({ ...b, semester: Number(e.target.value) })} className={medan}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}</select>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs font-bold text-slate-600">Tamat (bulan)<select value={b.bulan} onChange={(e) => setB({ ...b, bulan: e.target.value })} className={medan}>{BULAN.map((m) => <option key={m}>{m}</option>)}</select></label>
            <label className="text-xs font-bold text-slate-600">Tahun<input value={b.tahun} onChange={(e) => setB({ ...b, tahun: e.target.value.replace(/\D/g, '').slice(0, 4) })} className={medan} inputMode="numeric" /></label>
          </div>
          <label className="text-xs font-bold text-slate-600">Telefon<input value={b.telefon} onChange={(e) => setB({ ...b, telefon: e.target.value })} className={medan} /></label>
          <label className="text-xs font-bold text-slate-600">Emel<input type="email" value={b.emel ?? ''} onChange={(e) => setB({ ...b, emel: e.target.value.trim() })} className={medan} placeholder="Tiada — isi untuk hantar surat" /></label>
          <label className="text-xs font-bold text-slate-600 sm:col-span-2">Tujuan<input value={b.tujuan} onChange={(e) => setB({ ...b, tujuan: e.target.value })} className={medan} /></label>
        </fieldset>
        {!bolehUbah && <p className="text-xs text-slate-500">Surat telah diluluskan — butiran dikunci.</p>}

        {p.status === 'DITOLAK' && p.sebabTolak && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700"><b>Sebab ditolak:</b> {p.sebabTolak}</p>}
        {p.status !== 'MENUNGGU' && (
          p.emelDihantar ? (
            <p className="flex flex-wrap items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              <Mail size={15} /> Emel dihantar ke <b>{p.emel}</b> pada {new Date(p.emelDihantar).toLocaleString('ms-MY')}
            </p>
          ) : (
            <p className="flex flex-wrap items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
              <Mail size={15} /> Belum diemel kepada pelajar.
              {p.emelRalat ? <> Ralat terakhir: {p.emelRalat}</> : !p.emel ? ' Tiada alamat emel dalam permohonan.' : !emel.sedia ? ' Emel belum dikonfigurasi.' : ''}
            </p>
          )
        )}
        {ralat && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{ralat}</p>}

        {modTolak && (
          <div className="rounded-xl border border-red-200 bg-red-50/60 p-4">
            <label className="text-sm font-bold text-red-800">Sebab tidak diluluskan (akan dilihat pelajar)
              <textarea value={sebab} onChange={(e) => setSebab(e.target.value)} rows={2} maxLength={300} className="mt-1.5 w-full rounded-lg border border-red-200 bg-white px-3 py-2 text-sm outline-none" placeholder="cth: Nama tidak sepadan dengan rekod pelajar" />
            </label>
            {bolehEmel && (
              <label className="mt-2 flex items-center gap-2 text-sm text-red-900">
                <input type="checkbox" checked={maklumEmel} onChange={(e) => setMaklumEmel(e.target.checked)} /> Maklumkan pelajar melalui emel ({p.emel})
              </label>
            )}
            <div className="mt-2 flex gap-2">
              <button onClick={async () => (await jalan('tolak', { sebab, hantarEmel: bolehEmel && maklumEmel })) && setModTolak(false)} disabled={!!sibuk} className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-60">Sahkan Tolak</button>
              <button onClick={() => setModTolak(false)} className="rounded-full px-4 py-2 text-sm font-bold text-slate-600">Batal</button>
            </div>
          </div>
        )}

        {sahLulus && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <p>
              Sahkan surat dengan nombor rujukan baharu{bolehEmel ? <> dan hantar PDF ke <b>{p.emel}</b></> : ''}? Butiran akan dikunci selepas ini.
            </p>
            {!bolehEmel && (
              <p className="mt-1 text-xs text-amber-700">
                {!p.emel ? 'Permohonan ini tiada emel — isi emel pelajar di atas & simpan dahulu jika mahu surat diemel.' : 'Emel belum dikonfigurasi di Vercel — surat tidak akan diemel.'}
              </p>
            )}
            <div className="mt-2 flex flex-wrap gap-2">
              {bolehEmel ? (
                <>
                  <button onClick={async () => (await jalan('lulus', { hantarEmel: true })) && setSahLulus(false)} disabled={!!sibuk} className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-60">
                    {sibuk === 'lulus' ? <><Loader2 size={15} className="animate-spin" /> Menjana & menghantar…</> : <><Mail size={15} /> Ya, Sahkan & Hantar Emel</>}
                  </button>
                  <button onClick={async () => (await jalan('lulus', { hantarEmel: false })) && setSahLulus(false)} disabled={!!sibuk} className="rounded-full px-3 py-2 text-xs font-bold text-emerald-800 underline-offset-2 hover:underline">Sahkan sahaja (tanpa emel)</button>
                </>
              ) : (
                <button onClick={async () => (await jalan('lulus', { hantarEmel: false })) && setSahLulus(false)} disabled={!!sibuk} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-60">{sibuk === 'lulus' ? 'Memproses…' : 'Ya, Sahkan'}</button>
              )}
              <button onClick={() => setSahLulus(false)} className="rounded-full px-4 py-2 text-sm font-bold text-slate-600">Batal</button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {bolehUbah && berubah && <button onClick={simpanUbah} disabled={!!sibuk} className="btn-garis !py-2"><Save size={15} /> Simpan Pembetulan</button>}
          {p.status !== 'LULUS' && !berubah && (
            <button onClick={() => { setSahLulus(true); setModTolak(false); }} className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700">{bolehEmel ? <Mail size={16} /> : <CheckCircle2 size={16} />} {bolehEmel ? 'Sahkan & Hantar Emel' : 'Sahkan'}</button>
          )}
          {p.status === 'MENUNGGU' && !berubah && (
            <button onClick={() => { setModTolak(true); setSahLulus(false); }} className="inline-flex items-center gap-2 rounded-full border-2 border-red-500 px-5 py-1.5 text-sm font-bold text-red-600 hover:bg-red-50"><XCircle size={16} /> Tolak</button>
          )}
          {p.status !== 'MENUNGGU' && bolehEmel && !berubah && (
            <button onClick={() => jalan('emel-semula', {})} disabled={!!sibuk} className="btn-garis !py-2">
              {sibuk === 'emel-semula' ? <Loader2 size={15} className="animate-spin" /> : <Mail size={15} />} {p.emelDihantar ? 'Hantar Semula Emel' : 'Hantar Emel'}
            </button>
          )}
          {p.status === 'LULUS' && <button onClick={lihatPdf} disabled={!!sibuk} className="btn-pejal !py-2">{sibuk === 'pdf' ? <Loader2 size={15} className="animate-spin" /> : <Eye size={15} />} Lihat Surat PDF</button>}
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(mesejPelajar);
                setDisalin(true);
                setTimeout(() => setDisalin(false), 2000);
              } catch {
                /* abaikan */
              }
            }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 px-4 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50"
            title="Salin mesej status + pautan untuk dihantar kepada pelajar"
          >
            <Copy size={15} /> {disalin ? 'Disalin!' : 'Salin Mesej Pelajar'}
          </button>
          <ButangPadam
            amaran={p.status === 'LULUS' ? `Surat ${p.ruj} telah dikeluarkan — selepas dipadam, kod QR pada surat tersebut akan dipaparkan sebagai "tidak dapat disahkan".` : `Permohonan ${p.nama} akan dipadam.`}
            onPadam={async () => {
              await api(sesi, 'padam', { id: p.id, body: {} });
              onPadam();
            }}
          />
        </div>
      </div>
    </Modal>
  );
}

// ------------------------------------------------------------ Papan pemuka
const TAB: ('MENUNGGU' | 'LULUS' | 'DITOLAK' | 'SEMUA')[] = ['MENUNGGU', 'LULUS', 'DITOLAK', 'SEMUA'];

export default function Admin() {
  const [sesi, setSesi] = useState<Sesi | null>(bacaSesi);
  const [data, setData] = useState<Permohonan[]>([]);
  const [emel, setEmel] = useState<InfoEmel>({ sedia: false, dari: '' });
  const [ujiEmel, setUjiEmel] = useState('');
  const [memuat, setMemuat] = useState(false);
  const [ralat, setRalat] = useState('');
  const [tab, setTab] = useState<(typeof TAB)[number]>('MENUNGGU');
  const [q, setQ] = useState('');
  const [pilih, setPilih] = useState<Permohonan | null>(null);

  const keluar = useCallback(() => {
    sessionStorage.removeItem(KUNCI);
    setSesi(null);
    setData([]);
  }, []);

  const [panel, setPanel] = useState<'surat' | 'borang' | 'hebahan' | 'telegram' | 'statistik'>('surat');
  const [tgAktif, setTgAktif] = useState(false);
  const apiS = useCallback(
    async <T,>(aksi: string, opts?: { id?: string; body?: unknown; q?: Record<string, string> }) => {
      try {
        return await api<T>(sesi, aksi, opts);
      } catch (e) {
        if ((e as { kod?: number }).kod === 401) keluar();
        throw e;
      }
    },
    [sesi, keluar],
  );
  useEffect(() => {
    if (!sesi) return;
    apiS<{ sedia: boolean; channelInfo?: { bolehPost: boolean } }>('telegram-status')
      .then((d) => setTgAktif(Boolean(d.sedia && d.channelInfo?.bolehPost)))
      .catch(() => {});
  }, [sesi, apiS]);

  const muat = useCallback(async () => {
    if (!sesi) return;
    setMemuat(true);
    setRalat('');
    try {
      const d = await api<{ senarai: Permohonan[]; emel?: InfoEmel }>(sesi, 'senarai');
      setData(d.senarai);
      if (d.emel) setEmel(d.emel);
    } catch (e) {
      if ((e as { kod?: number }).kod === 401) keluar();
      else setRalat((e as Error).message);
    } finally {
      setMemuat(false);
    }
  }, [sesi, keluar]);

  useEffect(() => {
    muat();
  }, [muat]);

  const kiraan = useMemo(() => ({
    MENUNGGU: data.filter((d) => d.status === 'MENUNGGU').length,
    LULUS: data.filter((d) => d.status === 'LULUS').length,
    DITOLAK: data.filter((d) => d.status === 'DITOLAK').length,
    SEMUA: data.length,
  }), [data]);

  const senarai = useMemo(() => {
    const k = q.trim().toLowerCase();
    return data.filter((d) => (tab === 'SEMUA' || d.status === tab) && (!k || `${d.nama} ${d.ic} ${d.matrik} ${d.ruj ?? ''}`.toLowerCase().includes(k)));
  }, [data, tab, q]);

  if (!sesi) return <LogMasuk onMasuk={setSesi} />;

  return (
    <section className="kontena py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-600"><ShieldCheck size={14} /> Staf HEP · {sesi.nama}</p>
          <h1 className="text-2xl font-extrabold text-ink-900">Panel Staf HEP</h1>
        </div>
        <div className="flex gap-2">
          {panel === 'surat' && <button onClick={muat} className="btn-garis !py-2"><RefreshCw size={15} className={memuat ? 'animate-spin' : ''} /> Muat semula</button>}
          <button onClick={keluar} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100"><LogOut size={15} /> Keluar</button>
        </div>
      </div>

      <div className="no-scrollbar mb-6 flex gap-1 overflow-x-auto border-b border-slate-200">
        {([
          ['surat', FileBadge, 'Surat Pengesahan'],
          ['borang', ClipboardList, 'Borang'],
          ['hebahan', Megaphone, 'Hebahan & Aktiviti'],
          ['telegram', Send, 'Telegram'],
          ['statistik', BarChart3, 'Statistik'],
        ] as const).map(([k, I, l]) => (
          <button key={k} onClick={() => setPanel(k)} className={`-mb-px flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold transition ${panel === k ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-ink-900'}`}>
            <I size={16} /> {l}
            {k === 'surat' && kiraan.MENUNGGU > 0 && <span className="rounded-full bg-amber-500 px-2 text-xs text-white">{kiraan.MENUNGGU}</span>}
          </button>
        ))}
      </div>

      {panel === 'statistik' && <PanelStatistik api={apiS} />}
      {panel === 'hebahan' && <PanelHebahan api={apiS} telegramAktif={tgAktif} />}
      {panel === 'borang' && <PanelBorang api={apiS} token={sesi.token} />}
      {panel === 'telegram' && (
        <>
          <PanelTelegram api={apiS} onStatus={setTgAktif} />
          <PanelNotifikasiStaf api={apiS} namaStaf={sesi.nama} />
        </>
      )}

      {panel === 'surat' && (<>

      <div className={`mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border px-4 py-3 text-sm ${emel.sedia ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
        <Mail size={16} className="shrink-0" />
        {emel.sedia ? (
          <span>Emel aktif — surat dihantar dari <b>{emel.dari}</b></span>
        ) : (
          <span>Emel belum dikonfigurasi. Tetapkan <code>EMEL_PENGIRIM</code> & <code>EMEL_APP_PASSWORD</code> di Vercel untuk menghantar surat ke emel pelajar.</span>
        )}
        {emel.sedia && (
          <button
            onClick={async () => {
              setUjiEmel('…');
              try {
                await api(sesi, 'emel-uji', { body: {} });
                setUjiEmel(`Emel ujian dihantar ke ${emel.dari} ✓`);
              } catch (e) {
                setUjiEmel((e as Error).message);
              }
            }}
            className="ml-auto rounded-full border border-emerald-300 bg-white px-3 py-1 text-xs font-bold hover:bg-emerald-100"
          >
            Uji Emel
          </button>
        )}
        {ujiEmel && <span className="w-full text-xs font-semibold">{ujiEmel}</span>}
      </div>

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {TAB.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition ${tab === t ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'}`}>
              {t === 'MENUNGGU' && <Clock size={14} />}{t.charAt(0) + t.slice(1).toLowerCase()}
              <span className={`rounded-full px-2 text-xs ${tab === t ? 'bg-white/20' : 'bg-slate-100'}`}>{kiraan[t]}</span>
            </button>
          ))}
        </div>
        <label className="relative w-full lg:max-w-xs">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama / KP / matrik / ruj" className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-400" />
        </label>
      </div>

      {ralat && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{ralat}</p>}

      <div className="kad overflow-hidden">
        {senarai.length === 0 ? (
          <p className="p-12 text-center text-sm text-slate-500">{memuat ? 'Memuatkan…' : 'Tiada permohonan.'}</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {senarai.map((d) => (
              <li key={d.id}>
                <button onClick={() => setPilih(d)} className="grid w-full grid-cols-1 gap-1 px-5 py-4 text-left transition hover:bg-slate-50 sm:grid-cols-[minmax(0,1fr)_170px_120px] sm:items-center sm:gap-4">
                  <span className="min-w-0">
                    <span className="block truncate font-bold text-ink-900">{d.nama}</span>
                    <span className="block truncate text-xs text-slate-500">{d.ic} · {d.matrik} · Sem {d.semester} · {d.tujuan}</span>
                  </span>
                  <span className="text-xs text-slate-500">{new Date(d.dihantar).toLocaleString('ms-MY', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  <span className={`lencana w-fit ${LENCANA[d.status]}`}>{d.status}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      </>)}

      {pilih && (
        <Butiran
          key={pilih.id + pilih.status + (pilih.diproses ?? '')}
          p={pilih}
          sesi={sesi}
          emel={emel}
          onTutup={() => setPilih(null)}
          onPadam={() => {
            setData((xs) => xs.filter((x) => x.id !== pilih.id));
            setPilih(null);
          }}
          onKemaskini={(baru) => {
            setPilih(baru);
            setData((xs) => xs.map((x) => (x.id === baru.id ? baru : x)));
          }}
        />
      )}
    </section>
  );
}
