import { useEffect, useState } from 'react';
import type { Aktiviti, Hebahan } from '@/data/portal';
import { SESI_TAKWIM, TAKWIM } from '@/data/akademik';
import type { InfoTelegram, ItemHebahan } from '@/data/hebahan';

const CACHE_KEY = 'epelajar_kandungan_v3';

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
  const portal = (await ambilDariPortal()) ?? { hebahan: [], aktiviti: [] };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(portal));
  } catch {
    /* abaikan */
  }
  return portal;
}

export function useKandungan() {
  const [data, setData] = useState<Kandungan>(
    () => bacaCache() ?? { hebahan: [], aktiviti: [] },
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
