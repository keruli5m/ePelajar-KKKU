import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Pencil, Plus, RefreshCw, Send, Trash2, XCircle } from 'lucide-react';
import { KATEGORI_HEBAHAN, type InputHebahan, type ItemHebahan } from '@/data/hebahan';
import Modal from '@/components/Modal';

export interface SesiAdmin {
  token: string;
  nama: string;
}

type Api = <T>(aksi: string, opts?: { id?: string; body?: unknown }) => Promise<T>;

const KOSONG: InputHebahan = { tajuk: '', kategori: 'UMUM', kandungan: '', tarikh: '', aktiviti: false, masa: '', lokasi: '' };
const medan = 'mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100';

// ------------------------------------------------------------ Borang hebahan
function BorangHebahan({ api, asal, onSiap, onTutup, telegramAktif }: {
  api: Api; asal: ItemHebahan | null; onSiap: (mesej: string) => void; onTutup: () => void; telegramAktif: boolean;
}) {
  const [b, setB] = useState<InputHebahan>(asal ? { ...KOSONG, ...asal } : KOSONG);
  const [hantarTg, setHantarTg] = useState(!asal && telegramAktif);
  const [ralat, setRalat] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const set = (k: keyof InputHebahan) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setB((x) => ({ ...x, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value }));

  const simpan = async () => {
    setSibuk(true);
    setRalat('');
    try {
      const d = await api<{ hebahan: ItemHebahan; amaran: string }>('hebahan-simpan', { body: { id: asal?.id, data: b, telegram: hantarTg } });
      onSiap(d.amaran || (hantarTg ? 'Hebahan diterbitkan & dihantar ke Telegram.' : asal ? 'Hebahan dikemas kini.' : 'Hebahan diterbitkan.'));
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setSibuk(false);
    }
  };

  return (
    <Modal tajuk={asal ? 'Sunting Hebahan' : 'Hebahan Baharu'} onTutup={onTutup} lebar="max-w-2xl" tanpaKaki>
      <div className="space-y-4">
        <label className="block text-xs font-bold text-slate-600">Tajuk
          <input value={b.tajuk} onChange={set('tajuk')} className={medan} maxLength={150} placeholder="cth: Program Kerjaya bersama PERKESO" />
        </label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs font-bold text-slate-600">Kategori
            <select value={b.kategori} onChange={set('kategori')} className={medan}>
              {KATEGORI_HEBAHAN.map((k) => <option key={k}>{k}</option>)}
            </select>
          </label>
          <label className="block text-xs font-bold text-slate-600">Tarikh
            <input value={b.tarikh} onChange={set('tarikh')} className={medan} placeholder="cth: 15 Februari 2027 (Isnin)" />
          </label>
          <label className="block text-xs font-bold text-slate-600">Masa (pilihan)
            <input value={b.masa} onChange={set('masa')} className={medan} placeholder="cth: 9.00 pagi – 12.00 tengah hari" />
          </label>
          <label className="block text-xs font-bold text-slate-600">Lokasi (pilihan)
            <input value={b.lokasi} onChange={set('lokasi')} className={medan} placeholder="cth: Dewan Kuliah" />
          </label>
        </div>
        <label className="block text-xs font-bold text-slate-600">Butiran
          <textarea value={b.kandungan} onChange={set('kandungan')} rows={6} maxLength={3000} className={medan} placeholder="Penerangan, sasaran peserta, pautan pendaftaran, dll." />
        </label>
        <label className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 text-sm text-slate-700">
          <input type="checkbox" checked={b.aktiviti} onChange={set('aktiviti')} className="h-5 w-5 accent-brand-600" />
          Papar juga dalam senarai <b>Aktiviti & Program</b>
        </label>
        {!asal?.telegram?.mesejId && (
          <label className={`flex items-center gap-3 rounded-lg border p-3 text-sm ${telegramAktif ? 'border-sky-200 bg-sky-50 text-sky-900' : 'border-slate-200 text-slate-400'}`}>
            <input type="checkbox" checked={hantarTg} disabled={!telegramAktif} onChange={(e) => setHantarTg(e.target.checked)} className="h-5 w-5 accent-sky-600" />
            <span><b>Hantar notifikasi ke channel Telegram</b>{!telegramAktif && ' (Telegram belum disambung)'}</span>
          </label>
        )}
        {asal?.telegram?.mesejId && <p className="text-xs text-sky-700">Hebahan ini telah dihantar ke Telegram — suntingan akan mengemas kini mesej di channel juga.</p>}
        {ralat && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{ralat}</p>}
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button onClick={onTutup} className="rounded-full px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100">Batal</button>
          <button onClick={simpan} disabled={sibuk} className="btn-pejal disabled:opacity-60">
            {sibuk ? <Loader2 size={16} className="animate-spin" /> : hantarTg ? <Send size={15} /> : <CheckCircle2 size={15} />}
            {asal ? 'Simpan' : hantarTg ? 'Terbit & Hantar' : 'Terbit'}
          </button>
        </div>
      </div>
    </Modal>
  );
}

// ------------------------------------------------------------ Panel hebahan
export function PanelHebahan({ api, telegramAktif }: { api: Api; telegramAktif: boolean }) {
  const [data, setData] = useState<ItemHebahan[]>([]);
  const [memuat, setMemuat] = useState(false);
  const [mesej, setMesej] = useState('');
  const [sunting, setSunting] = useState<ItemHebahan | null | 'baru'>(null);
  const [padam, setPadam] = useState<ItemHebahan | null>(null);

  const muat = useCallback(async () => {
    setMemuat(true);
    try {
      setData((await api<{ senarai: ItemHebahan[] }>('hebahan-senarai')).senarai);
    } catch (e) {
      setMesej((e as Error).message);
    } finally {
      setMemuat(false);
    }
  }, [api]);
  useEffect(() => {
    muat();
  }, [muat]);

  const sahPadam = async () => {
    if (!padam) return;
    try {
      await api('hebahan-padam', { body: { id: padam.id } });
      setMesej('Hebahan dipadam.');
      setPadam(null);
      muat();
    } catch (e) {
      setMesej((e as Error).message);
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">Hebahan di sini dipaparkan di laman utama, halaman Aktiviti, chatbot dan bot Telegram.</p>
        <div className="flex gap-2">
          <button onClick={muat} className="btn-garis !py-2"><RefreshCw size={15} className={memuat ? 'animate-spin' : ''} /></button>
          <button onClick={() => setSunting('baru')} className="btn-pejal !py-2"><Plus size={16} /> Hebahan Baharu</button>
        </div>
      </div>
      {mesej && <p className="mb-4 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">{mesej}</p>}
      <div className="kad overflow-hidden">
        {data.length === 0 ? (
          <p className="p-12 text-center text-sm text-slate-500">{memuat ? 'Memuatkan…' : 'Belum ada hebahan. Tekan "Hebahan Baharu" untuk mula.'}</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {data.map((h) => (
              <li key={h.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-ink-900">{h.tajuk}</p>
                  <p className="truncate text-xs text-slate-500">
                    {h.kategori} · {h.tarikh}{h.aktiviti ? ' · Aktiviti' : ''} · oleh {h.oleh || '—'}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {h.telegram?.mesejId ? (
                    <span className="lencana border-sky-200 bg-sky-50 text-sky-700"><Send size={11} /> Telegram</span>
                  ) : h.telegram?.ralat ? (
                    <span className="lencana border-red-200 bg-red-50 text-red-700" title={h.telegram.ralat}><XCircle size={11} /> Telegram gagal</span>
                  ) : null}
                  <button onClick={() => setSunting(h)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Sunting"><Pencil size={16} /></button>
                  <button onClick={() => setPadam(h)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" aria-label="Padam"><Trash2 size={16} /></button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {sunting && (
        <BorangHebahan
          api={api}
          asal={sunting === 'baru' ? null : sunting}
          telegramAktif={telegramAktif}
          onTutup={() => setSunting(null)}
          onSiap={(m) => {
            setSunting(null);
            setMesej(m);
            muat();
          }}
        />
      )}
      {padam && (
        <Modal tajuk="Padam hebahan?" onTutup={() => setPadam(null)}>
          <p className="text-sm text-slate-700">
            <b>{padam.tajuk}</b> akan dipadam secara kekal dari portal{padam.telegram?.mesejId ? ' dan dari channel Telegram' : ''}. Tindakan ini tidak boleh dibatalkan.
          </p>
          <button onClick={sahPadam} className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2 text-sm font-bold text-white hover:bg-red-700"><Trash2 size={15} /> Padam</button>
        </Modal>
      )}
    </div>
  );
}

// ------------------------------------------------------------ Panel Telegram
interface StatusTg {
  sedia: boolean;
  mesej?: string;
  ralat?: string;
  channel?: string | null;
  webhookDijangka?: string;
  bot?: { username: string; first_name: string };
  webhook?: { url: string; last_error_message?: string };
  channelInfo?: { tajuk: string; ahli: number | null; statusBot: string; bolehPost: boolean };
  channelRalat?: string;
}

export function PanelTelegram({ api, onStatus }: { api: Api; onStatus: (aktif: boolean) => void }) {
  const [s, setS] = useState<StatusTg | null>(null);
  const [sibuk, setSibuk] = useState('');
  const [mesej, setMesej] = useState('');

  const muat = useCallback(async () => {
    setSibuk('muat');
    try {
      const d = await api<StatusTg>('telegram-status');
      setS(d);
      onStatus(Boolean(d.sedia && d.channelInfo?.bolehPost));
    } catch (e) {
      setMesej((e as Error).message);
    } finally {
      setSibuk('');
    }
  }, [api, onStatus]);
  useEffect(() => {
    muat();
  }, [muat]);

  const jalan = async (aksi: string, ok: string) => {
    setSibuk(aksi);
    setMesej('');
    try {
      await api(aksi, { body: {} });
      setMesej(ok);
      muat();
    } catch (e) {
      setMesej((e as Error).message);
    } finally {
      setSibuk('');
    }
  };

  const Baris = ({ ok, tajuk, children }: { ok: boolean; tajuk: string; children?: React.ReactNode }) => (
    <li className="flex gap-3 py-3">
      {ok ? <CheckCircle2 size={20} className="shrink-0 text-emerald-600" /> : <XCircle size={20} className="shrink-0 text-amber-500" />}
      <div className="min-w-0 text-sm">
        <p className="font-bold text-ink-900">{tajuk}</p>
        <div className="text-slate-600">{children}</div>
      </div>
    </li>
  );

  if (!s) return <div className="kad grid place-items-center p-12 text-slate-500"><Loader2 className="animate-spin" /></div>;
  const webhookOk = Boolean(s.webhook?.url && s.webhook.url === s.webhookDijangka);

  return (
    <div className="kad p-6">
      <ul className="divide-y divide-slate-100">
        <Baris ok={s.sedia && !s.ralat} tajuk="Token bot (TELEGRAM_BOT_TOKEN)">
          {!s.sedia ? 'Belum ditetapkan di Vercel.' : s.ralat ? s.ralat : <>Bot: <b>@{s.bot?.username}</b> ({s.bot?.first_name})</>}
        </Baris>
        <Baris ok={Boolean(s.channelInfo?.bolehPost)} tajuk="Channel hebahan (TELEGRAM_CHANNEL)">
          {!s.channel
            ? 'Belum ditetapkan di Vercel (cth. @hepkkkulim).'
            : s.channelRalat
              ? <>Tidak dapat akses <b>{s.channel}</b>: {s.channelRalat}. Pastikan bot ialah admin channel.</>
              : s.channelInfo && (
                  <>
                    <b>{s.channelInfo.tajuk}</b> ({s.channel}) · {s.channelInfo.ahli ?? '?'} ahli ·{' '}
                    {s.channelInfo.bolehPost ? 'bot boleh post ✓' : 'bot TIADA kebenaran "Post Messages"'}
                  </>
                )}
        </Baris>
        <Baris ok={webhookOk} tajuk="Bot soal jawab (webhook)">
          {webhookOk ? <>Aktif: pelajar boleh chat dengan <b>@{s.bot?.username}</b>.</> : 'Belum disambung — tekan "Sambung Bot" di bawah.'}
          {s.webhook?.last_error_message && <p className="text-xs text-red-600">Ralat terakhir: {s.webhook.last_error_message}</p>}
        </Baris>
      </ul>
      {mesej && <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">{mesej}</p>}
      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <button onClick={muat} className="btn-garis !py-2"><RefreshCw size={15} className={sibuk === 'muat' ? 'animate-spin' : ''} /> Semak semula</button>
        {s.sedia && !s.ralat && (
          <button onClick={() => jalan('telegram-sambung', 'Bot disambung. Cuba hantar /start kepada bot.')} disabled={!!sibuk} className="btn-pejal !py-2">
            {sibuk === 'telegram-sambung' ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />} {webhookOk ? 'Sambung Semula Bot' : 'Sambung Bot'}
          </button>
        )}
        {s.channelInfo?.bolehPost && (
          <button onClick={() => jalan('telegram-segerak', 'Semua post hebahan di channel telah dikemas kini kepada format terkini (tiada notifikasi baharu dihantar).')} disabled={!!sibuk} className="btn-garis !py-2" title="Kemas kini teks post sedia ada, cth. tambah baris 'Tanya bot 24/7'">
            {sibuk === 'telegram-segerak' ? <Loader2 size={15} className="animate-spin" /> : <RefreshCw size={15} />} Kemas Kini Post Channel
          </button>
        )}
        {s.channelInfo?.bolehPost && (
          <button onClick={() => jalan('telegram-uji', 'Mesej ujian berjaya dihantar ke channel (dan dipadam semula).')} disabled={!!sibuk} className="btn-garis !py-2">
            Uji Channel
          </button>
        )}
      </div>
    </div>
  );
}
