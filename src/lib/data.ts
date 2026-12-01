import { useEffect, useState } from 'react';
import {
  AKTIVITI_TETAP,
  HEBAHAN_TETAP,
  SHEET_BASE,
  SHEET_GID,
  type Aktiviti,
  type Hebahan,
} from '@/data/portal';
import { SESI_TAKWIM, TAKWIM } from '@/data/akademik';
import type { InfoTelegram, ItemHebahan } from '@/data/hebahan';

// ---------------------------------------------------------------- CSV
export const parseCSV = (csv: string): Record<string, string>[] => {
  const lines = csv.split(/\r?\n/).filter((l) => l.trim() !== '');
  if (!lines.length) return [];
  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase().replace(/^"|"$/g, ''));
  return lines.slice(1).map((line) => {
    const values = line
      .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
      .map((v) => v.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
    const row: Record<string, string> = {};
    headers.forEach((h, i) => (row[h] = values[i] || ''));
    return row;
  });
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

function gabung<T extends { tajuk: string; tarikh: string }>(tetap: T[], baru: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of [...tetap, ...baru]) {
    if (!item.tajuk || item.tajuk === 'Tiada Tajuk') continue;
    const k = `${norm(item.tajuk)}_${norm(item.tarikh)}`;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out;
}

// Ambil CSV: cuba fungsi serverless /api/sheet dahulu (Vercel), kemudian proksi CORS awam.
async function ambilCSV(tab: keyof typeof SHEET_GID): Promise<string | null> {
  try {
    const r = await fetch(`/api/sheet?tab=${tab}`, { cache: 'no-store' });
    const type = r.headers.get('content-type') || '';
    if (r.ok && type.includes('text/csv')) return await r.text();
  } catch {
    /* teruskan ke sandaran */
  }
  try {
    const target = `${SHEET_BASE}?gid=${SHEET_GID[tab]}&single=true&output=csv&t=${Date.now()}`;
    const r = await fetch(`https://corsproxy.io/?${encodeURIComponent(target)}`, { cache: 'no-store' });
    if (r.ok) return await r.text();
  } catch {
    /* guna data tetap */
  }
  return null;
}

const CACHE_KEY = 'epelajar_kandungan_v2';

interface Kandungan {
  hebahan: Hebahan[];
  aktiviti: Aktiviti[];
  telegram?: InfoTelegram;
}

// Sumber utama: hebahan yang diurus staf di halaman admin (/api/hebahan)
async function ambilDariPortal(): Promise<Kandungan | null> {
  try {
    const r = await fetch('/api/hebahan', { cache: 'no-store' });
    if (!r.ok) return null;
    const d = (await r.json()) as { senarai: ItemHebahan[]; telegram?: InfoTelegram };
    if (!d.senarai?.length) return { hebahan: [], aktiviti: [], telegram: d.telegram };
    return {
      telegram: d.telegram,
      hebahan: d.senarai.map((h) => ({
        id: h.id,
        tajuk: h.tajuk,
        tarikh: h.tarikh,
        kategori: h.kategori,
        kandungan: [h.masa ? `• Masa: ${h.masa}` : '', h.lokasi ? `• Lokasi: ${h.lokasi}` : '', h.kandungan].filter(Boolean).join('\n'),
      })),
      aktiviti: d.senarai
        .filter((h) => h.aktiviti)
        .map((h) => ({
          id: h.id,
          tajuk: h.tajuk,
          tarikh: h.tarikh,
          masa: h.masa || 'Akan dimaklumkan',
          lokasi: h.lokasi || 'Akan dimaklumkan',
          keterangan: h.kandungan,
        })),
    };
  } catch {
    return null;
  }
}

const bacaCache = (): Kandungan | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Kandungan) : null;
  } catch {
    return null;
  }
};

let janji: Promise<Kandungan> | null = null;

async function muatKandungan(): Promise<Kandungan> {
  const portal = await ambilDariPortal();
  if (portal && portal.hebahan.length) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(portal));
    } catch {
      /* abaikan */
    }
    return portal;
  }
  // Sandaran: Google Sheets lama + hebahan tetap
  const [annCsv, actCsv] = await Promise.all([ambilCSV('hebahan'), ambilCSV('aktiviti')]);
  const hebahanBaru: Hebahan[] = annCsv
    ? parseCSV(annCsv).map((row, i) => ({
        id: `ann-${i}`,
        tajuk: row.tajuk || row['tajuk hebahan'] || 'Tiada Tajuk',
        tarikh: row.tarikh || row['tarikh hebahan'] || '',
        kategori: (row.kategori || 'UMUM').toUpperCase(),
        kandungan: row.deskripsi || row['deskripsi hebahan'] || '',
      }))
    : [];
  const aktivitiBaru: Aktiviti[] = actCsv
    ? parseCSV(actCsv).map((row, i) => ({
        id: `act-${i}`,
        tajuk: row.program || row.tajuk || 'Tiada Tajuk',
        tarikh: row.tarikh || '',
        masa: row.waktu || 'Akan dimaklumkan',
        lokasi: row.lokasi || 'Akan dimaklumkan',
        keterangan: row.deskripsi || '',
      }))
    : [];
  const hasil: Kandungan = {
    hebahan: gabung(HEBAHAN_TETAP, hebahanBaru),
    aktiviti: gabung(AKTIVITI_TETAP, aktivitiBaru),
    telegram: portal?.telegram,
  };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(hasil));
  } catch {
    /* abaikan */
  }
  return hasil;
}

export function useKandungan() {
  const [data, setData] = useState<Kandungan>(
    () => bacaCache() ?? { hebahan: HEBAHAN_TETAP, aktiviti: AKTIVITI_TETAP },
  );
  const [memuat, setMemuat] = useState(false);

  const muatSemula = (paksa = false) => {
    if (paksa || !janji) janji = muatKandungan();
    setMemuat(true);
    janji
      .then(setData)
      .catch(() => {})
      .finally(() => setMemuat(false));
  };

  useEffect(() => {
    muatSemula();
  }, []);

  return { ...data, memuat, muatSemula: () => muatSemula(true) };
}

// ---------------------------------------------------------------- Takwim
const keTarikh = (dmy: string) => {
  const [d, m, y] = dmy.trim().split('/').map(Number);
  return new Date(y, m - 1, d);
};

export interface StatusTakwim {
  label: string;
  perincian: string;
  minggu?: string;
  indeks: number; // -1 sebelum sesi, TAKWIM.length selepas sesi
}

export function statusTakwim(hari = new Date()): StatusTakwim {
  const kini = new Date(hari.getFullYear(), hari.getMonth(), hari.getDate());
  for (let i = 0; i < TAKWIM.length; i++) {
    const [mula, tamat] = TAKWIM[i].date.split('–').map(keTarikh);
    if (kini >= mula && kini <= tamat) {
      const r = TAKWIM[i];
      return {
        label: r.week ? `Minggu Kuliah ${r.week}` : r.activities[0],
        perincian: r.date,
        minggu: r.week || undefined,
        indeks: i,
      };
    }
  }
  const mulaSesi = keTarikh(TAKWIM[0].date.split('–')[0]);
  if (kini < mulaSesi) return { label: 'Sesi belum bermula', perincian: `Bermula ${TAKWIM[0].date.split('–')[0].trim()}`, indeks: -1 };
  return { label: `${SESI_TAKWIM} tamat`, perincian: 'Rujuk hebahan untuk sesi seterusnya', indeks: TAKWIM.length };
}

// Hari ini dalam format jadual (AHAD..KHAMIS) — null jika Jumaat/Sabtu (cuti hujung minggu Kedah)
export function hariJadual(hari = new Date()): string | null {
  const nama = ['AHAD', 'ISNIN', 'SELASA', 'RABU', 'KHAMIS', null, null][hari.getDay()];
  return nama;
}
