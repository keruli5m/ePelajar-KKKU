import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Loader2, Minus, RefreshCw, Table2, BarChart3 } from 'lucide-react';
import { BORANG_DALAMAN } from '@/data/borangDalaman';
import { fmt } from '@/lib/statistik';

type Api = <T>(aksi: string, opts?: { id?: string; body?: unknown; q?: Record<string, string> }) => Promise<T>;
type Pecahan = { label: string; nilai: number }[];

interface Data {
  pengunjung: {
    kad: Record<'uvHariIni' | 'uvSemalam' | 'uvBulanIni' | 'uvBulanLepas' | 'uvJumlah' | 'pvJumlah' | 'pvBulanIni' | 'sesiBulanIni' | 'sesiJumlah', number>;
    harian: { tarikh: string; pelawat: number; paparan: number; sesi: number }[];
    halaman: Pecahan;
    peranti: Pecahan;
    rujukan: Pecahan;
    jam: number[];
    skop: 'bulan' | 'jumlah';
    bulan: string;
    mula: string | null;
  };
  permohonan: {
    surat: { jumlah: number; status: Record<string, number> };
    borang: { jumlah: number; status: Record<string, number>; ikutBorang: { id: string; tajuk: string; jumlah: number; status: Record<string, number> }[] };
  };
  hebahan: number;
  staf: number;
}

const WARNA = '#3f42b4'; // brand indigo — satu siri sahaja
const BLN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const tarikhPendek = (t: string) => `${Number(t.slice(8, 10))} ${BLN[Number(t.slice(5, 7)) - 1]}`;
const namaBulan = (b: string) => `${BLN[Number(b.slice(5, 7)) - 1]} ${b.slice(0, 4)}`;

const NAMA_HALAMAN: Record<string, string> = {
  '/': 'Laman Utama',
  '/borang': 'Borang & Dokumen',
  '/jadual': 'Jadual Kelas & Takwim',
  '/aktiviti': 'Aktiviti & Program',
  '/direktori': 'Direktori Pegawai',
  '/kalkulator': 'Kalkulator HPNM',
  '/bantuan': 'Bantuan & Aduan',
  '/surat-pengesahan': 'Mohon Surat Pengesahan',
  '/surat': 'Status Surat Pengesahan',
  '/sahkan': 'Pengesahan QR Surat',
  '/permohonan': 'Status Permohonan Borang',
  ...Object.fromEntries(BORANG_DALAMAN.map((b) => [`/borang/${b.id}`, b.tajuk.replace(/^Borang /, 'Isi: ')])),
};
const namaHalaman = (l: string) => NAMA_HALAMAN[l] ?? l;

// Tick paksi yang bulat: 0, 5, 10… / 0, 20, 40…
function skalaBulat(maks: number) {
  if (maks <= 0) return { atas: 4, ticks: [0, 1, 2, 3, 4] };
  const kasar = maks / 4;
  const p = 10 ** Math.floor(Math.log10(kasar));
  const langkah = [1, 2, 5, 10].map((x) => x * p).find((x) => x >= kasar) ?? 10 * p;
  const l = Math.max(1, langkah);
  const atas = Math.ceil(maks / l) * l;
  return { atas, ticks: Array.from({ length: Math.round(atas / l) + 1 }, (_, i) => i * l) };
}

function Perubahan({ kini, lepas, label }: { kini: number; lepas: number; label: string }) {
  if (!lepas && !kini) return <span className="text-[11px] text-slate-400">Tiada data {label}</span>;
  if (!lepas) return <span className="text-[11px] text-slate-400">Baharu berbanding {label}</span>;
  const pct = Math.round(((kini - lepas) / lepas) * 100);
  const I = pct > 0 ? ArrowUpRight : pct < 0 ? ArrowDownRight : Minus;
  const w = pct > 0 ? 'text-emerald-700' : pct < 0 ? 'text-rose-700' : 'text-slate-500';
  return (
    <span className={`inline-flex items-center gap-0.5 text-[11px] font-bold ${w}`}>
      <I size={13} /> {pct > 0 ? '+' : ''}{pct}% <span className="font-medium text-slate-400">vs {label} ({fmt(lepas)})</span>
    </span>
  );
}

function Kad({ label, nilai, sub }: { label: string; nilai: number | string; sub?: React.ReactNode }) {
  return (
    <div className="kad p-5">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tabular-nums text-ink-900 sm:text-3xl">{typeof nilai === 'number' ? fmt(nilai) : nilai}</p>
      {sub && <div className="mt-1">{sub}</div>}
    </div>
  );
}

function KotakCarta({ tajuk, sub, children, aksi }: { tajuk: string; sub?: string; children: React.ReactNode; aksi?: React.ReactNode }) {
  return (
    <div className="kad min-w-0 p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold text-ink-900">{tajuk}</h3>
          {sub && <p className="text-xs text-slate-500">{sub}</p>}
        </div>
        {aksi}
      </div>
      {children}
    </div>
  );
}

// Carta lajur satu siri dengan tooltip hover + paparan jadual
function CartaLajur({ data, tinggi = 200, labelX, tooltip }: {
  data: { x: string; y: number }[];
  tinggi?: number;
  labelX: (x: string, i: number) => string | null;
  tooltip: (i: number) => React.ReactNode;
}) {
  const [aktif, setAktif] = useState<number | null>(null);
  const { atas, ticks } = skalaBulat(Math.max(...data.map((d) => d.y), 0));
  const n = data.length;
  return (
    <div className="flex gap-2">
      {/* paksi Y */}
      <div className="relative w-8 shrink-0 text-right text-[10px] tabular-nums text-slate-500" style={{ height: tinggi }}>
        {ticks.map((t) => (
          <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${100 - (t / atas) * 100}%` }}>{fmt(t)}</span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="relative" style={{ height: tinggi }} onMouseLeave={() => setAktif(null)}>
          {ticks.map((t) => (
            <div key={t} className={`absolute inset-x-0 h-px ${t === 0 ? 'bg-slate-300' : 'bg-slate-100'}`} style={{ top: `${100 - (t / atas) * 100}%` }} />
          ))}
          <div className="absolute inset-0 flex items-end">
            {data.map((d, i) => (
              <div
                key={d.x}
                className="relative flex h-full flex-1 cursor-default items-end justify-center"
                onMouseEnter={() => setAktif(i)}
                onClick={() => setAktif(i)}
              >
                {aktif === i && <div className="absolute inset-y-0 left-1/2 w-full max-w-[32px] -translate-x-1/2 rounded bg-slate-100/70" />}
                <div
                  className="relative w-full max-w-[24px] rounded-t-[4px]"
                  style={{ height: `${(d.y / atas) * 100}%`, background: WARNA, marginInline: n > 40 ? 0.5 : 1, minHeight: d.y > 0 ? 2 : 0 }}
                />
              </div>
            ))}
          </div>
          {aktif !== null && (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg"
              style={{ left: `${Math.min(Math.max(((aktif + 0.5) / n) * 100, 12), 88)}%`, top: 0 }}
            >
              {tooltip(aktif)}
            </div>
          )}
        </div>
        <div className="relative mt-1.5 h-4 text-[10px] text-slate-500">
          {data.map((d, i) => {
            const l = labelX(d.x, i);
            return l ? (
              <span key={d.x} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${((i + 0.5) / n) * 100}%` }}>{l}</span>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}

// Bar mendatar dengan nilai di hujung
function BarMendatar({ data, nama = (l: string) => l, kosong = 'Belum ada data.' }: { data: Pecahan; nama?: (l: string) => string; kosong?: string }) {
  const maks = Math.max(...data.map((d) => d.nilai), 1);
  const jumlah = data.reduce((a, d) => a + d.nilai, 0);
  if (!data.length) return <p className="py-6 text-center text-sm text-slate-400">{kosong}</p>;
  return (
    <ul className="space-y-2.5">
      {data.map((d) => (
        <li key={d.label} className="group" title={`${nama(d.label)}: ${fmt(d.nilai)} (${Math.round((d.nilai / jumlah) * 100)}%)`}>
          <div className="mb-1 flex justify-between gap-3 text-xs">
            <span className="truncate font-semibold text-slate-700">{nama(d.label)}</span>
            <span className="shrink-0 tabular-nums text-slate-500">
              <b className="text-ink-900">{fmt(d.nilai)}</b> · {Math.round((d.nilai / jumlah) * 100)}%
            </span>
          </div>
          <div className="h-2.5 rounded-r-[4px] bg-slate-100">
            <div className="h-full rounded-r-[4px] transition-all group-hover:opacity-80" style={{ width: `${(d.nilai / maks) * 100}%`, background: WARNA, minWidth: 2 }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Togol<T extends string | number>({ nilai, pilihan, onUbah }: { nilai: T; pilihan: [T, string][]; onUbah: (v: T) => void }) {
  return (
    <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5">
      {pilihan.map(([v, l]) => (
        <button key={String(v)} onClick={() => onUbah(v)} className={`rounded-full px-3 py-1 text-xs font-bold transition ${nilai === v ? 'bg-brand-600 text-white' : 'text-slate-500 hover:text-ink-900'}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

const METRIK = { pelawat: 'Pelawat unik', paparan: 'Paparan halaman', sesi: 'Lawatan' } as const;
type Metrik = keyof typeof METRIK;

const LABEL_SURAT: Record<string, string> = { MENUNGGU: 'Menunggu', LULUS: 'Diluluskan', DITOLAK: 'Ditolak' };
const LABEL_BORANG: Record<string, string> = { MENUNGGU: 'Menunggu', DILULUSKAN: 'Diluluskan', DITOLAK: 'Ditolak', SELESAI: 'Selesai' };

export default function PanelStatistik({ api }: { api: Api }) {
  const [hari, setHari] = useState(30);
  const [skop, setSkop] = useState<'bulan' | 'jumlah'>('bulan');
  const [metrik, setMetrik] = useState<Metrik>('pelawat');
  const [jadual, setJadual] = useState(false);
  const [data, setData] = useState<Data | null>(null);
  const [memuat, setMemuat] = useState(false);
  const [ralat, setRalat] = useState('');

  const muat = useCallback(async () => {
    setMemuat(true);
    setRalat('');
    try {
      setData(await api<Data>('statistik', { q: { hari: String(hari), skop } }));
    } catch (e) {
      setRalat((e as Error).message);
    } finally {
      setMemuat(false);
    }
  }, [api, hari, skop]);
  useEffect(() => {
    muat();
  }, [muat]);

  const p = data?.pengunjung;
  const siri = useMemo(() => (p ? p.harian.map((d) => ({ x: d.tarikh, y: d[metrik] })) : []), [p, metrik]);
  const jumlahJulat = useMemo(() => siri.reduce((a, d) => a + d.y, 0), [siri]);

  if (!data || !p) {
    return (
      <div className="kad grid place-items-center p-12 text-sm text-slate-500">
        {ralat ? <p className="text-rose-600">{ralat}</p> : <Loader2 className="animate-spin text-brand-600" />}
      </div>
    );
  }

  const k = p.kad;
  const langkahLabel = hari <= 7 ? 1 : hari <= 30 ? 5 : 15;
  const skopLabel = skop === 'bulan' ? namaBulan(p.bulan) : 'Keseluruhan';
  const jamPuncak = p.jam.indexOf(Math.max(...p.jam));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Dikira tanpa nama (tiada IP / data peribadi). {p.mula ? `Rekod bermula ${new Date(p.mula).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' })}.` : 'Belum ada lawatan direkodkan.'}
        </p>
        <button onClick={muat} className="btn-garis !py-2"><RefreshCw size={15} className={memuat ? 'animate-spin' : ''} /> Muat semula</button>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Kad label="Pelawat Hari Ini" nilai={k.uvHariIni} sub={<Perubahan kini={k.uvHariIni} lepas={k.uvSemalam} label="semalam" />} />
        <Kad label="Pelawat Bulan Ini" nilai={k.uvBulanIni} sub={<Perubahan kini={k.uvBulanIni} lepas={k.uvBulanLepas} label="bulan lepas" />} />
        <Kad label="Jumlah Pelawat Unik" nilai={k.uvJumlah} sub={<span className="text-[11px] text-slate-400">Sejak rekod bermula</span>} />
        <Kad label="Jumlah Paparan Halaman" nilai={k.pvJumlah} sub={<span className="text-[11px] text-slate-400">{fmt(k.pvBulanIni)} bulan ini</span>} />
        <Kad label="Lawatan Bulan Ini" nilai={k.sesiBulanIni} sub={<span className="text-[11px] text-slate-400">{fmt(k.sesiJumlah)} keseluruhan</span>} />
        <Kad label="Halaman / Lawatan" nilai={k.sesiJumlah ? (k.pvJumlah / k.sesiJumlah).toFixed(1) : '–'} sub={<span className="text-[11px] text-slate-400">Purata keseluruhan</span>} />
        <Kad label="Hebahan Aktif" nilai={data.hebahan} sub={<span className="text-[11px] text-slate-400">Dalam pangkalan data</span>} />
        <Kad label="Staf Notifikasi" nilai={data.staf} sub={<span className="text-[11px] text-slate-400">Berdaftar di bot Telegram</span>} />
      </div>

      {/* Trend harian */}
      <KotakCarta
        tajuk={`${METRIK[metrik]} harian`}
        sub={`${hari} hari terakhir · jumlah ${fmt(jumlahJulat)}`}
        aksi={
          <div className="flex flex-wrap items-center gap-2">
            <Togol<Metrik> nilai={metrik} pilihan={Object.entries(METRIK) as [Metrik, string][]} onUbah={setMetrik} />
            <Togol<number> nilai={hari} pilihan={[[7, '7H'], [30, '30H'], [90, '90H']]} onUbah={setHari} />
            <button onClick={() => setJadual((j) => !j)} className="rounded-full border border-slate-200 p-1.5 text-slate-500 hover:text-ink-900" title={jadual ? 'Papar carta' : 'Papar jadual'} aria-label={jadual ? 'Papar carta' : 'Papar jadual'}>
              {jadual ? <BarChart3 size={15} /> : <Table2 size={15} />}
            </button>
          </div>
        }
      >
        {jadual ? (
          <div className="max-h-80 overflow-auto rounded-lg border border-slate-100">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr><th className="px-3 py-2 text-left">Tarikh</th><th className="px-3 py-2 text-right">Pelawat</th><th className="px-3 py-2 text-right">Lawatan</th><th className="px-3 py-2 text-right">Paparan</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {[...p.harian].reverse().map((d) => (
                  <tr key={d.tarikh}><td className="px-3 py-1.5">{tarikhPendek(d.tarikh)} {d.tarikh.slice(0, 4)}</td><td className="px-3 py-1.5 text-right">{fmt(d.pelawat)}</td><td className="px-3 py-1.5 text-right">{fmt(d.sesi)}</td><td className="px-3 py-1.5 text-right">{fmt(d.paparan)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <CartaLajur
            data={siri}
            labelX={(x, i) => ((siri.length - 1 - i) % langkahLabel === 0 ? tarikhPendek(x) : null)}
            tooltip={(i) => {
              const d = p.harian[i];
              return (
                <>
                  <p className="mb-1 font-bold text-ink-900">{tarikhPendek(d.tarikh)} {d.tarikh.slice(0, 4)}</p>
                  {(Object.keys(METRIK) as Metrik[]).map((m) => (
                    <p key={m} className={`flex justify-between gap-4 ${m === metrik ? 'font-bold text-ink-900' : 'text-slate-500'}`}><span>{METRIK[m]}</span><span className="tabular-nums">{fmt(d[m])}</span></p>
                  ))}
                </>
              );
            }}
          />
        )}
      </KotakCarta>

      {/* Pecahan */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-extrabold text-ink-900">Pecahan Trafik · {skopLabel}</h3>
        <Togol<'bulan' | 'jumlah'> nilai={skop} pilihan={[['bulan', 'Bulan Ini'], ['jumlah', 'Keseluruhan']]} onUbah={setSkop} />
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <KotakCarta tajuk="Halaman paling dilawati" sub="Paparan halaman">
          <BarMendatar data={p.halaman.slice(0, 10)} nama={namaHalaman} />
        </KotakCarta>
        <KotakCarta tajuk="Waktu paling sibuk" sub={p.jam.some(Boolean) ? `Puncak sekitar ${String(jamPuncak).padStart(2, '0')}:00 (waktu Malaysia)` : 'Paparan halaman mengikut jam'}>
          <CartaLajur
            tinggi={160}
            data={p.jam.map((y, h) => ({ x: String(h), y }))}
            labelX={(x) => (Number(x) % 3 === 0 ? `${x.padStart(2, '0')}` : null)}
            tooltip={(i) => (
              <p className="whitespace-nowrap"><b className="text-ink-900">{String(i).padStart(2, '0')}:00–{String(i).padStart(2, '0')}:59</b> · {fmt(p.jam[i])} paparan</p>
            )}
          />
        </KotakCarta>
        <KotakCarta tajuk="Peranti" sub="Lawatan mengikut jenis peranti">
          <BarMendatar data={p.peranti} />
        </KotakCarta>
        <KotakCarta tajuk="Sumber lawatan" sub="Dari mana pelawat datang">
          <BarMendatar data={p.rujukan.slice(0, 10)} />
        </KotakCarta>
      </div>

      {/* Permohonan */}
      <h3 className="pt-2 text-sm font-extrabold text-ink-900">Permohonan dalam portal</h3>
      <div className="grid gap-5 lg:grid-cols-2">
        <KotakCarta tajuk="Surat Pengesahan Pelajar" sub={`${fmt(data.permohonan.surat.jumlah)} permohonan (12 bulan terakhir)`}>
          <BarMendatar
            data={Object.keys(LABEL_SURAT).map((s) => ({ label: s, nilai: data.permohonan.surat.status[s] ?? 0 })).filter((d) => d.nilai)}
            nama={(l) => LABEL_SURAT[l] ?? l}
            kosong="Belum ada permohonan."
          />
        </KotakCarta>
        <KotakCarta tajuk="Borang Dalam Talian" sub={`${fmt(data.permohonan.borang.jumlah)} permohonan (12 bulan terakhir)`}>
          {data.permohonan.borang.jumlah ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="py-2 text-left">Borang</th>
                    {Object.keys(LABEL_BORANG).map((s) => <th key={s} className="px-2 py-2 text-right">{LABEL_BORANG[s]}</th>)}
                    <th className="py-2 text-right">Jumlah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {data.permohonan.borang.ikutBorang.map((b) => (
                    <tr key={b.id}>
                      <td className="py-2 pr-2 font-semibold text-slate-700">{b.tajuk.replace(/^Borang /, '')}</td>
                      {Object.keys(LABEL_BORANG).map((s) => <td key={s} className="px-2 py-2 text-right text-slate-600">{b.status[s] ?? 0}</td>)}
                      <td className="py-2 text-right font-bold text-ink-900">{b.jumlah}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-slate-400">Belum ada permohonan.</p>
          )}
        </KotakCarta>
      </div>
    </div>
  );
}
