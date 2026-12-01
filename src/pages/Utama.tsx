import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, Bell, Bot, BookOpenCheck, Calculator, CalendarDays, ChevronRight, ClipboardList,
  FileText, Gauge, HandCoins, HeartHandshake, Info, Landmark, Megaphone, MessageCircle,
  RefreshCw, Search, Send, ShieldCheck, Users,
} from 'lucide-react';
import { BORANG, DIREKTORI, PAUTAN, TARIKH_PENTING, TOPIK, type Hebahan } from '@/data/portal';
import { SENARAI_KELAS, SESI_JADUAL, SESI_TAKWIM } from '@/data/akademik';
import { statusTakwim, useKandungan } from '@/lib/data';
import TajukSeksyen from '@/components/TajukSeksyen';
import HabInformasi from '@/components/HabInformasi';
import KelasHariIni from '@/components/KelasHariIni';
import Modal from '@/components/Modal';
import StatPelawat from '@/components/StatPelawat';
import gambarHero from '@/assets/hero-kkkulim.webp';

const bukaPembantu = () => window.dispatchEvent(new Event('buka-pembantu'));

// ---------------------------------------------------------------- Carian
interface HasilCarian {
  label: string;
  jenis: string;
  tindakan: () => void;
}

function useIndeksCarian(pergiTopik: (id: string) => void) {
  const nav = useNavigate();
  return useMemo<HasilCarian[]>(
    () => [
      ...[
        ['Borang & Dokumen', '/borang'],
        ['Jadual Kelas & Takwim Akademik', '/jadual'],
        ['Aktiviti & Program', '/aktiviti'],
        ['Direktori Pegawai', '/direktori'],
        ['Kalkulator HPNM', '/kalkulator'],
        ['Bantuan, Kaunseling & Aduan', '/bantuan'],
      ].map(([label, to]) => ({ label, jenis: 'Halaman', tindakan: () => nav(to) })),
      ...TOPIK.map((t) => ({ label: `${t.tajuk} — ${t.ringkas}`, jenis: 'Panduan', tindakan: () => pergiTopik(t.id) })),
      ...BORANG.map((b) => ({ label: b.tajuk, jenis: 'Borang', tindakan: () => (b.jenis === 'dalaman' ? nav(b.url.slice(1)) : window.open(b.url, '_blank', 'noopener')) })),
      ...DIREKTORI.map((s) => ({ label: `${s.nama} (${s.jawatan})`, jenis: 'Pegawai', tindakan: () => window.open(`https://t.me/${s.telegram}`, '_blank', 'noopener') })),
      ...SENARAI_KELAS.map((k) => ({ label: `Jadual kelas ${k.nama}`, jenis: 'Jadual', tindakan: () => nav(`/jadual?kelas=${k.id}`) })),
    ],
    [nav, pergiTopik],
  );
}

function Carian({ pergiTopik }: { pergiTopik: (id: string) => void }) {
  const indeks = useIndeksCarian(pergiTopik);
  const [q, setQ] = useState('');
  const [fokus, setFokus] = useState(false);
  const hasil = useMemo(() => {
    const kata = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!kata.length) return [];
    return indeks.filter((h) => kata.every((k) => h.label.toLowerCase().includes(k))).slice(0, 7);
  }, [q, indeks]);

  const hantar = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasil[0]) hasil[0].tindakan();
    else if (q.trim()) bukaPembantu();
  };

  return (
    <form onSubmit={hantar} className="relative mt-7 max-w-xl">
      <div className="flex items-center rounded-full bg-white p-1.5 pl-5 shadow-2xl shadow-black/30 ring-1 ring-white/20">
        <Search size={18} className="shrink-0 text-brand-600" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFokus(true)}
          onBlur={() => setTimeout(() => setFokus(false), 150)}
          placeholder="Cari perkhidmatan, borang atau pegawai…"
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-ink-900 outline-none placeholder:text-slate-400"
          aria-label="Cari perkhidmatan"
        />
        <button type="submit" className="rounded-full border-2 border-brand-600 px-5 py-1.5 text-sm font-bold text-brand-700 transition hover:bg-brand-600 hover:text-white">
          Cari
        </button>
      </div>
      {fokus && q.trim() && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl bg-white text-ink-900 shadow-2xl ring-1 ring-slate-900/10">
          {hasil.length === 0 ? (
            <button type="button" onMouseDown={bukaPembantu} className="flex w-full items-center gap-3 px-5 py-4 text-left text-sm hover:bg-slate-50">
              <Bot size={18} className="text-brand-600" />
              Tiada padanan. <span className="font-bold text-brand-700">Tanya Pembantu ePelajar →</span>
            </button>
          ) : (
            hasil.map((h, i) => (
              <button key={i} type="button" onMouseDown={h.tindakan} className="flex w-full items-center justify-between gap-3 border-b border-slate-100 px-5 py-3 text-left text-sm last:border-0 hover:bg-brand-50">
                <span className="truncate">{h.label}</span>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">{h.jenis}</span>
              </button>
            ))
          )}
        </div>
      )}
    </form>
  );
}

// ---------------------------------------------------------------- Halaman
const INFO_AM = [
  { ikon: HandCoins, tajuk: 'Bantuan Kewangan & Zakat', sub: 'Bantuan zakat pelajar & sokongan kewangan.', topik: 'bantuan-kewangan' },
  { ikon: HeartHandshake, tajuk: 'Kebajikan & Kaunseling', sub: 'Sesi kaunseling, OKU & kesejahteraan pelajar.', topik: 'kaunseling' },
  { ikon: BookOpenCheck, tajuk: 'Akademik & Peperiksaan', sub: 'Keputusan CCMS, jadual kelas & takwim.', topik: 'peperiksaan' },
  { ikon: FileText, tajuk: 'Surat Pengesahan Pelajar', sub: 'Surat rasmi status pelajar untuk urusan luar.', topik: 'surat-pengesahan' },
];

const warnaKategori = (k: string) => {
  const s = k.toUpperCase();
  if (s.includes('PROGRAM')) return 'border-sky-200 bg-sky-50 text-sky-700';
  if (s.includes('KEROHANIAN')) return 'border-emerald-200 bg-emerald-50 text-emerald-700';
  if (s.includes('KEM')) return 'border-amber-200 bg-amber-50 text-amber-700';
  if (s.includes('PENTING') || s.includes('SEGERA')) return 'border-brand-200 bg-brand-50 text-brand-700';
  return 'border-slate-200 bg-slate-50 text-slate-600';
};

export default function Utama() {
  const { hebahan, memuat, muatSemula, telegram } = useKandungan();
  const [params, setParams] = useSearchParams();
  const [topikAwal, setTopikAwal] = useState<string | undefined>(params.get('topik') ?? undefined);
  const [kunciHab, setKunciHab] = useState(0);
  const [dipilih, setDipilih] = useState<Hebahan | null>(null);
  const habRef = useRef<HTMLElement>(null);
  const status = statusTakwim();

  const pergiTopik = (id: string) => {
    setTopikAwal(id);
    setKunciHab((k) => k + 1);
    requestAnimationFrame(() => habRef.current?.scrollIntoView({ behavior: 'smooth' }));
  };

  useEffect(() => {
    if (params.get('ke') === 'hab') {
      setTimeout(() => habRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
      params.delete('ke');
      setParams(params, { replace: true });
    }
  }, [params, setParams]);

  const ALAT = [
    { ikon: CalendarDays, tajuk: 'Jadual & Takwim', sub: `Jadual ${SENARAI_KELAS.length} kelas & takwim akademik`, lencana: SESI_TAKWIM, to: '/jadual', cta: 'Lihat Jadual' },
    { ikon: ClipboardList, tajuk: 'Borang & Dokumen', sub: 'Permohonan surat, zakat, kad matrik & lain-lain', lencana: `${BORANG.length} borang`, to: '/borang', cta: 'Buka Borang' },
    { ikon: Calculator, tajuk: 'Kalkulator HPNM', sub: 'Kira anggaran PNM & HPNM anda', lencana: 'Alat', to: '/kalkulator', cta: 'Kira Sekarang' },
    { ikon: Users, tajuk: 'Direktori Pegawai', sub: 'Hubungi pegawai HEP & JPP terus melalui Telegram', lencana: `${DIREKTORI.length} kenalan`, to: '/direktori', cta: 'Lihat Direktori' },
    { ikon: HeartHandshake, tajuk: 'Bantuan & Aduan', sub: 'Telegram HEP, kaunseling & aduan rasmi', lencana: 'Kebajikan', to: '/bantuan', cta: 'Dapatkan Bantuan' },
    { ikon: Bot, tajuk: 'Pembantu ePelajar AI', sub: 'Tanya apa sahaja tentang perkhidmatan pelajar', lencana: 'Bantuan 24/7', aksi: bukaPembantu, cta: 'Tanya Sekarang' },
  ];

  const tickerTeks = hebahan.slice(0, 6).map((h) => h.tajuk);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <img src={gambarHero} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[center_40%]" />
        <div className="hero-tindih absolute inset-0" aria-hidden="true" />
        <div className="kontena relative grid grid-cols-1 gap-10 py-12 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:py-20">
          <div>
            <span className="lencana border-white/15 bg-white/5 text-slate-300">
              <Landmark size={12} /> Unit Pembangunan Pelajar · Kolej Komuniti Kulim
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Selamat Datang ke <span className="text-brand-400">e</span>Pelajar <span className="text-sun-400">KKKULIM</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Portal rujukan sehenti yang menghimpunkan borang, jadual kelas, takwim, hebahan dan khidmat kebajikan pelajar Kolej Komuniti Kulim.
            </p>

            <Carian pergiTopik={pergiTopik} />

            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                { ikon: CalendarDays, label: 'Jadual Kelas', to: '/jadual' },
                { ikon: ClipboardList, label: 'Borang & Dokumen', to: '/borang' },
                { ikon: Calculator, label: 'Kalkulator HPNM', to: '/kalkulator' },
                { ikon: Users, label: 'Direktori', to: '/direktori' },
              ].map((b) => (
                <Link key={b.to} to={b.to} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur transition hover:border-brand-400 hover:bg-brand-600/30">
                  <b.ikon size={15} /> {b.label}
                </Link>
              ))}
            </div>

            {hebahan[0] && (
              <button onClick={() => setDipilih(hebahan[0])} className="mt-7 flex w-full max-w-xl items-center gap-3 rounded-full bg-black/30 p-1.5 pr-2 text-left ring-1 ring-white/10 transition hover:ring-brand-400">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-[11px] font-bold uppercase"><Megaphone size={12} /> Hebahan</span>
                <span className="min-w-0 flex-1 truncate text-xs font-semibold">{hebahan[0].tajuk}</span>
                <span className="shrink-0 rounded-full bg-sun-400 px-2.5 py-1 text-[10px] font-extrabold text-ink-900">BUKA →</span>
              </button>
            )}
          </div>

          <aside className="rounded-3xl border border-white/10 bg-ink-800/80 p-5 shadow-2xl backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-slate-200">
                <span className="h-2 w-2 rounded-full bg-brand-500" /> Informasi Am Portal
              </p>
              <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold">HEP KK KULIM</span>
            </div>
            <div className="space-y-3">
              {INFO_AM.map((c) => (
                <button key={c.topik} onClick={() => pergiTopik(c.topik)} className="group flex w-full items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.04] p-4 text-left transition hover:border-brand-500/50 hover:bg-white/[0.08]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition group-hover:bg-brand-600"><c.ikon size={20} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{c.tajuk}</span>
                    <span className="block text-xs text-slate-400">{c.sub}</span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-ink-900 transition group-hover:translate-x-0.5"><ArrowRight size={15} /></span>
                </button>
              ))}
            </div>
          </aside>
        </div>

        {/* Ticker hebahan */}
        {tickerTeks.length > 0 && <div className="relative flex items-center border-t border-white/10 bg-brand-800/90 backdrop-blur">
          <span className="z-10 flex shrink-0 items-center gap-2 bg-brand-900 px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider">
            <Bell size={13} /> Hebahan Rasmi
          </span>
          <div className="relative flex-1 overflow-hidden py-2.5">
            <div className="marquee flex w-max gap-12 whitespace-nowrap pl-6 text-xs font-semibold text-white/90">
              {[...tickerTeks, ...tickerTeks].map((t, i) => (
                <span key={i} className="flex items-center gap-3"><span className="text-sun-400">◆</span>{t}</span>
              ))}
            </div>
          </div>
        </div>}
      </section>

      {/* PAPAN PEMUKA */}
      <section className="kontena -mt-px pt-12">
        <TajukSeksyen ikon={Gauge} tajuk="Papan Pemuka Capaian Pantas" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { nilai: status.minggu ? `Minggu ${status.minggu}` : status.label, label: status.minggu ? 'Status Kuliah Semasa' : 'Status Takwim', sub: status.perincian, warna: 'text-brand-600' },
            { nilai: SENARAI_KELAS.length, label: 'Kelas Berjadual', sub: SESI_JADUAL, warna: 'text-ink-900' },
            { nilai: BORANG.length, label: 'Borang Dalam Talian', sub: 'Portal, Google Form & Telegram', warna: 'text-emerald-600' },
            { nilai: TOPIK.length, label: 'Panduan Pelajar', sub: 'Dalam Hab Informasi', warna: 'text-amber-600' },
          ].map((s) => (
            <div key={s.label} className="kad p-5 text-center">
              <p className={`text-lg font-extrabold leading-tight sm:text-2xl ${s.warna}`}>{s.nilai}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-600">{s.label}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">{s.sub}</p>
            </div>
          ))}
        </div>
        <StatPelawat />

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ALAT.map((a) => {
            const isi = (
              <>
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><a.ikon size={21} /></span>
                  <span className="lencana border-slate-200 bg-white text-slate-500">{a.lencana}</span>
                </div>
                <h3 className="mt-4 text-base font-extrabold text-ink-900">{a.tajuk}</h3>
                <p className="mt-1 flex-1 text-sm text-slate-500">{a.sub}</p>
                <span className="btn-garis mt-5 w-full">{a.cta} <ArrowRight size={15} /></span>
              </>
            );
            return a.to ? (
              <Link key={a.tajuk} to={a.to} className="kad group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-xl">{isi}</Link>
            ) : (
              <button key={a.tajuk} onClick={a.aksi} className="kad group flex flex-col p-6 text-left transition hover:-translate-y-0.5 hover:shadow-xl">{isi}</button>
            );
          })}
        </div>
      </section>

      {/* PENGUMUMAN */}
      <section className="mt-16 border-y border-slate-200 bg-white py-14">
        <div className="kontena">
          <TajukSeksyen
            ikon={Megaphone}
            tajuk="Pengumuman Terkini"
            sub="Hebahan rasmi Unit Pembangunan Pelajar. Dikemas kini terus daripada pangkalan data hebahan kolej."
            kanan={
              <div className="flex items-center gap-2">
                <button onClick={muatSemula} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand-300" aria-label="Muat semula hebahan">
                  <RefreshCw size={13} className={memuat ? 'animate-spin' : ''} /> Muat semula
                </button>
                <Link to="/aktiviti" className="btn-garis !py-1.5 text-xs">Semua <ChevronRight size={14} /></Link>
              </div>
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {hebahan.slice(0, 6).map((h, i) => (
              <button key={h.id} onClick={() => setDipilih(h)} className="kad group flex flex-col p-5 text-left transition hover:border-brand-200 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <span className={`lencana ${warnaKategori(h.kategori)}`}>{h.kategori}</span>
                  {i === 0 && <span className="lencana border-emerald-200 bg-emerald-50 text-emerald-700">● Terkini</span>}
                </div>
                <h3 className="mt-3 line-clamp-2 text-base font-extrabold uppercase leading-snug text-ink-900 group-hover:text-brand-700">{h.tajuk}</h3>
                {h.kandungan && <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-500">{h.kandungan.split('\n')[0]}</p>}
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-500"><CalendarDays size={13} className="text-brand-500" /> {h.tarikh || '—'}</span>
                  <span className="font-bold text-slate-700">HEP KK KULIM</span>
                </div>
              </button>
            ))}
          </div>
          {hebahan.length === 0 && (
            <div className="kad border-dashed p-10 text-center">
              <Megaphone size={28} className="mx-auto text-slate-300" />
              <p className="mt-3 font-bold text-ink-900">Tiada pengumuman buat masa ini</p>
              <p className="mt-1 text-sm text-slate-500">Hebahan dan aktiviti akan datang akan dipaparkan di sini.{telegram?.channel ? ' Sertai channel Telegram untuk notifikasi segera.' : ''}</p>
              {telegram?.channel && (
                <a href={telegram.channel} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-4 py-2 text-sm font-bold text-white hover:brightness-110">
                  <Send size={15} /> Sertai Channel Hebahan
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* HAB INFORMASI */}
      <section ref={habRef} id="hab" className="kontena scroll-mt-20 pt-16">
        <TajukSeksyen ikon={Info} tajuk="Hab Informasi & Kebajikan Pelajar" sub="Panduan ringkas setiap perkhidmatan, borang berkaitan dan pegawai yang perlu dihubungi." />
        <HabInformasi key={kunciHab} awal={topikAwal} />
      </section>

      {/* KELAS & TARIKH */}
      <section className="kontena grid gap-6 pt-16 lg:grid-cols-[1.2fr_1fr]">
        <KelasHariIni />
        <div className="kad p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Takwim {SESI_TAKWIM}</p>
          <h3 className="text-lg font-extrabold text-ink-900">Tarikh Penting</h3>
          <ol className="relative mt-5 space-y-5 border-l-2 border-slate-100 pl-6">
            {TARIKH_PENTING.map((t) => (
              <li key={t.label} className="relative">
                <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-brand-600 ring-2 ring-brand-100" />
                <p className="text-xs font-bold text-brand-700">{t.tarikh}</p>
                <p className="text-sm font-semibold text-ink-900">{t.label}</p>
              </li>
            ))}
          </ol>
          <Link to="/jadual?tab=takwim" className="btn-garis mt-6 w-full">Lihat Takwim Penuh <ArrowRight size={15} /></Link>
        </div>
      </section>

      {/* TERAS */}
      <section className="kontena pt-16">
        <TajukSeksyen ikon={ShieldCheck} tajuk="Teras Pembangunan Pelajar" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { ikon: HeartHandshake, tajuk: 'Kebajikan & Kaunseling', sub: 'Kaunseling, bantuan zakat & sokongan pelajar OKU.', topik: 'kaunseling' },
            { ikon: Landmark, tajuk: 'Kediaman & Kemudahan', sub: 'Rumah sewa seliaan kolej & aduan fasiliti.', topik: 'rumah-sewa' },
            { ikon: Users, tajuk: 'Kepimpinan & Bakat', sub: 'JPP, sukan, bakat seni & BRiSK.', topik: 'jpp' },
            { ikon: ShieldCheck, tajuk: 'Disiplin & Sahsiah', sub: 'Tatatertib pelajar & saluran aduan disiplin.', topik: 'disiplin' },
          ].map((t) => (
            <button key={t.tajuk} onClick={() => pergiTopik(t.topik)} className="kad p-5 text-left transition hover:border-brand-200 hover:shadow-lg">
              <span className="text-brand-600"><t.ikon size={22} /></span>
              <h3 className="mt-3 font-extrabold text-ink-900">{t.tajuk}</h3>
              <p className="mt-1 text-sm text-slate-500">{t.sub}</p>
            </button>
          ))}
        </div>
      </section>

      {/* HUBUNGI */}
      <section className="kontena pt-16">
        <div className="hero-latar grid gap-6 overflow-hidden rounded-3xl p-8 text-white sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-300">Perlukan bantuan?</p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Hubungi Unit Pembangunan Pelajar</h2>
            <p className="mt-3 max-w-lg text-sm text-slate-300">Untuk urusan kebajikan, disiplin, surat rasmi dan sebarang pertanyaan pelajar. Pembantu AI tersedia 24/7 untuk soalan umum.</p>
          </div>
          <div className="grid gap-3">
            <a href={PAUTAN.telegramHep} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-[#229ED9] px-5 py-4 font-bold shadow-lg shadow-sky-900/30 transition hover:brightness-110">
              <Send size={20} /> Telegram HEP
            </a>
            <Link to="/direktori" className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 font-bold ring-1 ring-white/20 transition hover:bg-white/20">
              <Users size={20} /> Direktori Pegawai (Telegram)
            </Link>
            {telegram?.channel && (
              <a href={telegram.channel} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-[#229ED9] px-5 py-4 font-bold shadow-lg shadow-sky-900/30 transition hover:brightness-110">
                <Megaphone size={20} /> Sertai Channel Hebahan Telegram
              </a>
            )}
            <button onClick={bukaPembantu} className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 font-bold ring-1 ring-white/20 transition hover:bg-white/20">
              <Bot size={20} /> Tanya Pembantu ePelajar
            </button>
            {telegram?.bot && (
              <a href={telegram.bot} target="_blank" rel="noopener noreferrer" className="text-center text-xs font-semibold text-slate-300 underline-offset-2 hover:underline">
                atau chat dengan bot kami di Telegram →
              </a>
            )}
          </div>
        </div>
      </section>

      {dipilih && (
        <Modal
          tajuk={dipilih.tajuk}
          onTutup={() => setDipilih(null)}
          lencana={<span className={`lencana ${warnaKategori(dipilih.kategori)}`}>{dipilih.kategori}</span>}
        >
          <p className="mb-4 flex items-center gap-1.5 text-sm font-semibold text-slate-500"><CalendarDays size={15} className="text-brand-500" /> {dipilih.tarikh || '—'}</p>
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">{dipilih.kandungan || 'Tiada butiran tambahan.'}</p>
        </Modal>
      )}
    </>
  );
}
