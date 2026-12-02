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

// ---------------------------------------------------------------- Bar kemajuan semester (Minggu 1 → 14)
export interface SegmenSemester {
  label: string; // '1'..'14' atau 'C'
  nama: string; // 'Minggu Kuliah 1' / 'Cuti Pertengahan Semester'
  tarikh: string;
  aktiviti: string[];
  cuti: boolean;
  isi: number; // 0..1
  kini: boolean;
}

export interface KemajuanSemester {
  segmen: SegmenSemester[];
  peratus: number; // peratus tempoh kuliah (Minggu 1 hingga 14) yang telah berlalu
  mingguKini: number | null;
  tajuk: string; // 'Minggu 1 daripada 14' / 'Cuti Pertengahan Semester' / 'Minggu Ulang Kaji'
  perincian: string;
}

const tajukCuti = (s: string) => s.toLowerCase().replace(/(^|\s)(\w)/g, (_, a, c) => a + c.toUpperCase());

export function kemajuanSemester(hari = new Date()): KemajuanSemester {
  const kini = new Date(hari.getFullYear(), hari.getMonth(), hari.getDate());
  const iMula = TAKWIM.findIndex((r) => r.week === '1');
  const iAkhir = TAKWIM.findIndex((r) => r.week === '14');
  const baris = TAKWIM.slice(iMula, iAkhir + 1);
  const HARI = 86_400_000;
  let mingguKini: number | null = null;
  let semasa: SegmenSemester | null = null;

  const segmen = baris.map((r) => {
    const [mula, tamat] = r.date.split('–').map(keTarikh);
    const isi = kini > tamat ? 1 : kini < mula ? 0 : Math.min(1, (Math.round((kini.getTime() - mula.getTime()) / HARI) + 1) / 7);
    const dalam = kini >= mula && kini <= tamat;
    const cuti = !r.week;
    const s: SegmenSemester = {
      label: cuti ? 'C' : r.week,
      nama: cuti ? tajukCuti(r.activities[0]) : `Minggu Kuliah ${r.week}`,
      tarikh: r.date.replace(/\/20(\d\d)/g, '/$1'),
      aktiviti: r.activities.filter((a) => !/^Minggu Kuliah/.test(a) && !(cuti && a === r.activities[0])),
      cuti,
      isi,
      kini: dalam,
    };
    if (dalam) {
      semasa = s;
      if (!cuti) mingguKini = Number(r.week);
    }
    return s;
  });

  const jumlahHari = segmen.length * 7;
  const berlalu = segmen.reduce((a, s) => a + s.isi * 7, 0);
  const peratus = Math.round((berlalu / jumlahHari) * 100);
  const st = statusTakwim(hari);

  let tajuk: string;
  let perincian: string;
  const sm = semasa as SegmenSemester | null;
  if (sm && !sm.cuti) {
    tajuk = `Minggu ${mingguKini} daripada 14`;
    perincian = sm.tarikh;
  } else if (sm) {
    tajuk = sm.nama;
    perincian = sm.tarikh;
  } else {
    tajuk = st.label === st.label.toUpperCase() ? tajukCuti(st.label) : st.label;
    perincian = st.perincian;
  }
  return { segmen, peratus, mingguKini, tajuk, perincian };
}
