import { redis } from './storan.js';

// Statistik pengunjung tanpa nama.
// - Pelawat unik dikira dengan HyperLogLog (PFADD/PFCOUNT) menggunakan ID rawak
//   yang dijana dalam pelayar. Tiada IP, nama atau data peribadi disimpan.
// - Kunci harian tamat selepas ~13 bulan; kunci bulanan/keseluruhan kekal (saiz kecil).

const TTL_HARI = 400 * 24 * 3600;
const P = 'stat';

export const zonMY = (t = Date.now()) => new Date(t + 8 * 3600 * 1000).toISOString();
export const tarikhMY = (t = Date.now()) => zonMY(t).slice(0, 10); // YYYY-MM-DD
const bulanMY = (t = Date.now()) => zonMY(t).slice(0, 7); // YYYY-MM
const jamMY = (t = Date.now()) => Number(zonMY(t).slice(11, 13));

const K = {
  pv: (s: string) => `${P}:pv:${s}`, // s = jumlah | YYYY-MM | YYYY-MM-DD
  uv: (s: string) => `${P}:uv:${s}`,
  sesi: (s: string) => `${P}:sesi:${s}`,
  halaman: (s: string) => `${P}:halaman:${s}`, // s = jumlah | YYYY-MM
  peranti: (s: string) => `${P}:peranti:${s}`,
  rujukan: (s: string) => `${P}:rujukan:${s}`,
  jam: (s: string) => `${P}:jam:${s}`,
  mula: `${P}:mula`,
};

// ---------------- sandaran memori (pembangunan tempatan)
const m = {
  n: new Map<string, number>(),
  s: new Map<string, Set<string>>(),
  h: new Map<string, Map<string, number>>(),
};
const memIncr = (k: string, by = 1) => m.n.set(k, (m.n.get(k) ?? 0) + by);
const memPf = (k: string, v: string) => {
  if (!m.s.has(k)) m.s.set(k, new Set());
  m.s.get(k)!.add(v);
};
const memH = (k: string, f: string) => {
  if (!m.h.has(k)) m.h.set(k, new Map());
  const h = m.h.get(k)!;
  h.set(f, (h.get(f) ?? 0) + 1);
};

// ---------------- pengelasan
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|telegram|curl|wget|python|node-fetch|axios|vercel/i;
export const ialahBot = (ua: string) => !ua || BOT.test(ua);

export function jenisPeranti(ua: string): string {
  if (/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua)) return 'Tablet';
  if (/Mobi|iPhone|iPod|Android|Windows Phone/i.test(ua)) return 'Telefon';
  return 'Komputer';
}

// Laluan dinormalkan supaya ID permohonan tidak disimpan
export function normalLaluan(l: string): string | null {
  const x = String(l || '/').split('?')[0].toLowerCase();
  if (!/^\/[a-z0-9\-/]{0,80}$/.test(x)) return null;
  if (x.startsWith('/admin')) return null;
  const seg = x.split('/').filter(Boolean);
  if (['surat', 'sahkan', 'permohonan'].includes(seg[0])) return `/${seg[0]}`;
  return '/' + seg.slice(0, 2).join('/');
}

export function domainRujukan(ref: string, hosKita: string): string {
  if (!ref) return 'Terus / Penanda buku';
  try {
    const h = new URL(ref).hostname.replace(/^www\./, '').replace(/^m\./, '').replace(/^l\./, '').replace(/^lm\./, '');
    if (!h || h === hosKita || h.endsWith('.vercel.app')) return 'Terus / Penanda buku';
    if (/google\./.test(h)) return 'Google';
    if (/facebook\.com|fb\.com/.test(h)) return 'Facebook';
    if (/instagram\.com/.test(h)) return 'Instagram';
    if (/t\.me|telegram/.test(h)) return 'Telegram';
    if (/whatsapp/.test(h)) return 'WhatsApp';
    if (/tiktok/.test(h)) return 'TikTok';
    if (/bing\.com/.test(h)) return 'Bing';
    return h.slice(0, 60);
  } catch {
    return 'Terus / Penanda buku';
  }
}

export interface Rekod {
  laluan: string;
  pelawat: string;
  sesiBaharu: boolean;
  peranti: string;
  rujukan: string;
}

export async function rekod(r: Rekod) {
  const now = Date.now();
  const d = tarikhMY(now);
  const b = bulanMY(now);
  const j = String(jamMY(now));

  if (!redis) {
    for (const s of ['jumlah', b, d]) {
      memIncr(K.pv(s));
      memPf(K.uv(s), r.pelawat);
      if (r.sesiBaharu) memIncr(K.sesi(s));
    }
    for (const s of ['jumlah', b]) {
      memH(K.halaman(s), r.laluan);
      memH(K.jam(s), j);
      if (r.sesiBaharu) {
        memH(K.peranti(s), r.peranti);
        memH(K.rujukan(s), r.rujukan);
      }
    }
    if (!m.n.has(K.mula)) m.n.set(K.mula, now);
    return;
  }

  const p = redis.pipeline();
  for (const s of ['jumlah', b, d]) {
    p.incr(K.pv(s));
    p.pfadd(K.uv(s), r.pelawat);
    if (r.sesiBaharu) p.incr(K.sesi(s));
  }
  p.expire(K.pv(d), TTL_HARI);
  p.expire(K.uv(d), TTL_HARI);
  if (r.sesiBaharu) p.expire(K.sesi(d), TTL_HARI);
  for (const s of ['jumlah', b]) {
    p.hincrby(K.halaman(s), r.laluan, 1);
    p.hincrby(K.jam(s), j, 1);
    if (r.sesiBaharu) {
      p.hincrby(K.peranti(s), r.peranti, 1);
      p.hincrby(K.rujukan(s), r.rujukan, 1);
    }
  }
  p.setnx(K.mula, now);
  await p.exec();
}

// ---------------- bacaan
const nombor = (x: unknown) => Number(x ?? 0) || 0;

export interface Ringkasan {
  hariIni: number;
  bulanIni: number;
  jumlah: number;
  paparanJumlah: number;
}

export async function ringkasanAwam(): Promise<Ringkasan> {
  const d = tarikhMY();
  const b = bulanMY();
  if (!redis) {
    return {
      hariIni: m.s.get(K.uv(d))?.size ?? 0,
      bulanIni: m.s.get(K.uv(b))?.size ?? 0,
      jumlah: m.s.get(K.uv('jumlah'))?.size ?? 0,
      paparanJumlah: m.n.get(K.pv('jumlah')) ?? 0,
    };
  }
  const p = redis.pipeline();
  p.pfcount(K.uv(d));
  p.pfcount(K.uv(b));
  p.pfcount(K.uv('jumlah'));
  p.get(K.pv('jumlah'));
  const [a, c, e, f] = (await p.exec()) as unknown[];
  return { hariIni: nombor(a), bulanIni: nombor(c), jumlah: nombor(e), paparanJumlah: nombor(f) };
}

type Pecahan = { label: string; nilai: number }[];
const keSenarai = (h: Record<string, unknown> | null | undefined, had = 15): Pecahan =>
  Object.entries(h ?? {})
    .map(([label, v]) => ({ label, nilai: nombor(v) }))
    .sort((a, b) => b.nilai - a.nilai)
    .slice(0, had);

export async function statistikPenuh(bilHari: number, skop: 'bulan' | 'jumlah') {
  const hari = Math.min(Math.max(bilHari, 7), 365);
  const now = Date.now();
  const tarikh = Array.from({ length: hari }, (_, i) => tarikhMY(now - (hari - 1 - i) * 86400000));
  const b = bulanMY(now);
  const bLepas = bulanMY(Date.parse(`${b}-01T12:00:00+08:00`) - 5 * 86400000);
  const s = skop === 'jumlah' ? 'jumlah' : b;

  let pv: number[], uv: number[], sesi: number[];
  let halaman: Pecahan, peranti: Pecahan, rujukan: Pecahan, jamH: Record<string, unknown>;
  let kad: Record<string, number>;
  let mula: number | null;

  if (!redis) {
    pv = tarikh.map((t) => m.n.get(K.pv(t)) ?? 0);
    uv = tarikh.map((t) => m.s.get(K.uv(t))?.size ?? 0);
    sesi = tarikh.map((t) => m.n.get(K.sesi(t)) ?? 0);
    const hm = (k: string) => Object.fromEntries(m.h.get(k) ?? []);
    halaman = keSenarai(hm(K.halaman(s)));
    peranti = keSenarai(hm(K.peranti(s)));
    rujukan = keSenarai(hm(K.rujukan(s)));
    jamH = hm(K.jam(s));
    const u = (k: string) => m.s.get(k)?.size ?? 0;
    kad = {
      uvHariIni: u(K.uv(tarikh[hari - 1])),
      uvSemalam: u(K.uv(tarikh[hari - 2])),
      uvBulanIni: u(K.uv(b)),
      uvBulanLepas: u(K.uv(bLepas)),
      uvJumlah: u(K.uv('jumlah')),
      pvJumlah: m.n.get(K.pv('jumlah')) ?? 0,
      pvBulanIni: m.n.get(K.pv(b)) ?? 0,
      sesiBulanIni: m.n.get(K.sesi(b)) ?? 0,
      sesiJumlah: m.n.get(K.sesi('jumlah')) ?? 0,
    };
    mula = m.n.get(K.mula) ?? null;
  } else {
    const p = redis.pipeline();
    for (const t of tarikh) {
      p.get(K.pv(t));
      p.pfcount(K.uv(t));
      p.get(K.sesi(t));
    }
    p.hgetall(K.halaman(s));
    p.hgetall(K.peranti(s));
    p.hgetall(K.rujukan(s));
    p.hgetall(K.jam(s));
    p.pfcount(K.uv(b));
    p.pfcount(K.uv(bLepas));
    p.pfcount(K.uv('jumlah'));
    p.get(K.pv('jumlah'));
    p.get(K.pv(b));
    p.get(K.sesi(b));
    p.get(K.sesi('jumlah'));
    p.get(K.mula);
    const r = (await p.exec()) as unknown[];
    pv = [];
    uv = [];
    sesi = [];
    for (let i = 0; i < hari; i++) {
      pv.push(nombor(r[i * 3]));
      uv.push(nombor(r[i * 3 + 1]));
      sesi.push(nombor(r[i * 3 + 2]));
    }
    let o = hari * 3;
    halaman = keSenarai(r[o++] as Record<string, unknown>);
    peranti = keSenarai(r[o++] as Record<string, unknown>);
    rujukan = keSenarai(r[o++] as Record<string, unknown>);
    jamH = (r[o++] as Record<string, unknown>) ?? {};
    kad = {
      uvHariIni: uv[hari - 1],
      uvSemalam: uv[hari - 2],
      uvBulanIni: nombor(r[o++]),
      uvBulanLepas: nombor(r[o++]),
      uvJumlah: nombor(r[o++]),
      pvJumlah: nombor(r[o++]),
      pvBulanIni: nombor(r[o++]),
      sesiBulanIni: nombor(r[o++]),
      sesiJumlah: nombor(r[o++]),
    };
    mula = r[o] ? nombor(r[o]) : null;
  }

  return {
    kad,
    harian: tarikh.map((t, i) => ({ tarikh: t, pelawat: uv[i], paparan: pv[i], sesi: sesi[i] })),
    halaman,
    peranti,
    rujukan,
    jam: Array.from({ length: 24 }, (_, h) => nombor(jamH[String(h)])),
    skop,
    bulan: b,
    mula: mula ? new Date(mula).toISOString() : null,
  };
}
