// Jenis bersama (frontend + API) untuk hebahan & aktiviti yang diurus dari halaman admin.

export const KATEGORI_HEBAHAN = ['UMUM', 'PENTING', 'PROGRAM', 'AKADEMIK', 'KEROHANIAN', 'SUKAN', 'KEBAJIKAN', 'KEM SISWA'] as const;

export interface ItemHebahan {
  id: string;
  tajuk: string;
  kategori: string;
  kandungan: string;
  tarikh: string; // teks bebas, cth. "20 Disember 2026 (Ahad)"
  aktiviti: boolean; // papar juga dalam senarai Aktiviti & Program
  masa?: string;
  lokasi?: string;
  dicipta: string; // ISO
  dikemaskini?: string;
  oleh?: string;
  telegram?: { mesejId?: number; dihantar?: string; ralat?: string };
}

export interface InputHebahan {
  tajuk: string;
  kategori: string;
  kandungan: string;
  tarikh: string;
  aktiviti: boolean;
  masa?: string;
  lokasi?: string;
}

export function sahkanHebahan(b: Partial<InputHebahan>): { ok: boolean; data: InputHebahan; ralat: string } {
  const t = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);
  const data: InputHebahan = {
    tajuk: t(b.tajuk, 150),
    kategori: t(b.kategori, 30).toUpperCase() || 'UMUM',
    kandungan: t(b.kandungan, 3000),
    tarikh: t(b.tarikh, 80),
    aktiviti: Boolean(b.aktiviti),
    masa: t(b.masa, 80) || undefined,
    lokasi: t(b.lokasi, 120) || undefined,
  };
  if (data.tajuk.length < 3) return { ok: false, data, ralat: 'Tajuk terlalu pendek.' };
  if (!data.tarikh) return { ok: false, data, ralat: 'Sila isi tarikh.' };
  return { ok: true, data, ralat: '' };
}

export interface InfoTelegram {
  channel?: string; // cth. "https://t.me/hepkkkulim"
  bot?: string; // cth. "https://t.me/ePelajarKKKULIM_bot"
}
