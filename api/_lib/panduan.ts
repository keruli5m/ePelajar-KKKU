import { PANDUAN, type HalamanPanduan } from './panduanData.js';

// Carian ringkas (BM25 + padanan awalan) ke atas Buku Panduan & Peraturan Am Pelajar.
// Hanya halaman paling berkaitan dihantar kepada Gemini — prompt kekal kecil & laju.

const HENTI = new Set(
  'apa apakah ada adakah boleh bolehkah saya aku kami kita awak anda dia ini itu yang dan atau di ke dari dengan untuk pada dalam tak tidak ke nak mahu hendak macam mana bagaimana bila bilakah kenapa mengapa siapa berapa ke ka lah kah pun je jer sahaja juga lagi kalau jika sekiranya oleh akan sudah dah telah sebab kerana the is a an of to in for on can i my what how when why who'.split(' '),
);

// Sinonim / bahasa basahan pelajar → istilah dalam buku
const SINONIM: Record<string, string[]> = {
  selipar: ['selipar', 'kasut', 'capal', 'sandal'],
  baju: ['pakaian', 'baju', 'kemeja'],
  pakai: ['pakaian', 'pemakaian'],
  seluar: ['seluar', 'pakaian'],
  tudung: ['aurat', 'tudung', 'pakaian'],
  rambut: ['rambut'],
  warna: ['diwarnakan', 'warna'],
  tindik: ['tindik', 'perhiasan', 'subang'],
  tatu: ['tatu'],
  yuran: ['yuran', 'bayaran'],
  bayar: ['bayaran', 'yuran'],
  ptptn: ['pembiayaan', 'ptptn', 'biasiswa'],
  biasiswa: ['pembiayaan', 'biasiswa'],
  ponteng: ['kehadiran', 'hadir'],
  absent: ['kehadiran', 'hadir'],
  mc: ['sakit', 'perubatan', 'kehadiran'],
  sakit: ['sakit', 'perubatan'],
  hostel: ['kamsis', 'asrama', 'kediaman'],
  asrama: ['kamsis', 'asrama', 'kediaman'],
  motor: ['kenderaan', 'motosikal'],
  motosikal: ['kenderaan', 'motosikal'],
  kereta: ['kenderaan', 'kereta'],
  parking: ['kenderaan', 'letak'],
  helmet: ['topi', 'keledar', 'kenderaan'],
  rokok: ['merokok', 'rokok', 'vape', 'elektronik'],
  merokok: ['merokok', 'rokok', 'vape'],
  vape: ['vape', 'merokok', 'rokok', 'elektronik'],
  dadah: ['dadah', 'larangan'],
  arak: ['minuman', 'keras', 'mabuk'],
  judi: ['judi'],
  gaduh: ['bergaduh', 'pergaduhan', 'kekerasan'],
  buli: ['buli', 'membuli'],
  couple: ['berdua', 'khalwat', 'pergaulan'],
  dating: ['berdua', 'khalwat', 'pergaulan'],
  denda: ['denda', 'hukuman', 'kompaun'],
  saman: ['denda', 'hukuman'],
  gantung: ['penggantungan', 'digantung'],
  buang: ['pembuangan', 'dibuang'],
  disiplin: ['tatatertib', 'disiplin', 'hukuman'],
  tangguh: ['penangguhan', 'menangguh', 'tangguh'],
  berhenti: ['berhenti'],
  tukar: ['pertukaran'],
  exam: ['peperiksaan'],
  periksa: ['peperiksaan'],
  peperiksaan: ['peperiksaan'],
  meniru: ['meniru', 'peperiksaan'],
  matrik: ['kad', 'pelajar'],
  kad: ['kad'],
  library: ['perpustakaan'],
  perpustakaan: ['perpustakaan'],
  buku: ['perpustakaan', 'buku'],
  daftar: ['pendaftaran', 'mendaftar'],
  register: ['pendaftaran'],
  persatuan: ['persatuan', 'pertubuhan', 'kelab'],
  kelab: ['persatuan', 'kelab'],
  demo: ['perhimpunan', 'demonstrasi'],
  himpun: ['perhimpunan'],
  media: ['sosial', 'kenyataan', 'media'],
  tiktok: ['sosial', 'media'],
  telefon: ['telefon', 'elektronik'],
  internet: ['internet', 'elektrik'],
  status: ['status', 'gugur'],
  gugur: ['gugur', 'taraf'],
  solat: ['solat', 'keagamaan'],
};

const pecah = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);

// Indeks dibina sekali bagi setiap instans fungsi
interface Dok {
  h: HalamanPanduan;
  tf: Map<string, number>;
  pjg: number;
}
const DOKS: Dok[] = PANDUAN.map((h) => {
  const w = pecah(`${h.bab} ${h.bab} ${h.teks}`);
  const tf = new Map<string, number>();
  for (const x of w) tf.set(x, (tf.get(x) ?? 0) + 1);
  return { h, tf, pjg: w.length };
});
const PURATA = DOKS.reduce((a, d) => a + d.pjg, 0) / DOKS.length;
const VOKAB = [...new Set(DOKS.flatMap((d) => [...d.tf.keys()]))];
const DF = new Map<string, number>();
for (const d of DOKS) for (const k of d.tf.keys()) DF.set(k, (DF.get(k) ?? 0) + 1);

// Padanan awalan kasar untuk imbuhan Melayu (cth. "pakai" ↔ "pakaian", "pemakaian")
const cacheVariasi = new Map<string, string[]>();
function variasi(t: string): string[] {
  if (cacheVariasi.has(t)) return cacheVariasi.get(t)!;
  const akar = t.length >= 5 ? t.slice(0, Math.max(4, t.length - 2)) : t;
  const v = VOKAB.filter((w) => w === t || (t.length >= 4 && (w.startsWith(akar) || (w.length > t.length && w.includes(t)))));
  cacheVariasi.set(t, v);
  return v;
}

function istilah(soalan: string): Map<string, number> {
  const m = new Map<string, number>();
  for (const w of pecah(soalan)) {
    if (HENTI.has(w)) continue;
    m.set(w, Math.max(m.get(w) ?? 0, 1));
    for (const s of SINONIM[w] ?? []) if (s !== w) m.set(s, Math.max(m.get(s) ?? 0, 0.7));
  }
  return m;
}

export function cariPanduan(soalan: string, maksHalaman = 4, maksAksara = 7000) {
  const q = istilah(soalan);
  if (!q.size) return [];
  const N = DOKS.length;
  const k1 = 1.4;
  const b = 0.6;
  const skor = DOKS.map((d) => {
    let s = 0;
    for (const [t, berat] of q) {
      for (const v of variasi(t)) {
        const f = d.tf.get(v);
        if (!f) continue;
        const df = DF.get(v) ?? 1;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        s += berat * idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.pjg) / PURATA)));
      }
    }
    return { d, s };
  });
  skor.sort((a, b) => b.s - a.s);
  const terbaik = skor[0]?.s ?? 0;
  if (terbaik < 2.5) return []; // tiada padanan bermakna → jangan bazir token

  const pilih: HalamanPanduan[] = [];
  let aksara = 0;
  for (const { d, s } of skor) {
    if (pilih.length >= maksHalaman || s < terbaik * 0.45) break;
    if (aksara + d.h.teks.length > maksAksara && pilih.length) break;
    pilih.push(d.h);
    aksara += d.h.teks.length;
  }
  return pilih.sort((a, b) => a.hal - b.hal);
}

const SENARAI_BAB = [...new Set(PANDUAN.map((h) => h.bab))];

export function konteksPanduan(soalan: string): string {
  const hal = cariPanduan(soalan);
  const kepala =
    '\n\nBUKU PANDUAN DAN PERATURAN AM PELAJAR POLITEKNIK & KOLEJ KOMUNITI (Edisi Kedua 2026, JPPKK) — terpakai kepada pelajar kolej ini.' +
    `\nKandungan buku: ${SENARAI_BAB.join('; ')}.` +
    '\nPelajar boleh muat turun buku penuh di halaman Borang & Dokumen dalam portal.';
  if (!hal.length) return kepala;
  return (
    kepala +
    '\n\nPETIKAN BERKAITAN SOALAN (gunakan untuk menjawab soalan peraturan/disiplin; nyatakan bab rujukan di hujung jawapan, cth. "(Rujukan: Buku Panduan & Peraturan Am Pelajar, Bab 5: Rupa Diri)"):\n' +
    hal.map((h) => `[${h.bab} — muka surat ${h.hal - 3}]\n${h.teks}`).join('\n\n')
  );
}
