// Borang permohonan dalam portal (menggantikan Google Form). Medan disalin daripada Google Form asal.

export type JenisMedan = 'teks' | 'teksPanjang' | 'telefon' | 'ic' | 'pilihan' | 'tarikh' | 'wang' | 'fail';

export interface Medan {
  id: string;
  label: string;
  jenis: JenisMedan;
  wajib: boolean;
  pilihan?: string[];
  placeholder?: string;
  bantuan?: string;
}

export interface DefinisiBorang {
  id: string;
  tajuk: string;
  keterangan: string;
  medan: Medan[];
  ringkasan: string[]; // medan untuk dipaparkan dalam senarai admin & notifikasi
  ditutup?: string; // jika diisi: permohonan ditutup & mesej ini dipaparkan kepada pelajar
}

const NAMA: Medan = { id: 'nama', label: 'Nama Penuh', jenis: 'teks', wajib: true, placeholder: 'NAMA SEPERTI DALAM MYKAD' };
const MATRIK: Medan = { id: 'matrik', label: 'No. Matrik', jenis: 'teks', wajib: true, placeholder: 'cth: 12SMP24F1001' };

export const BORANG_DALAMAN: DefinisiBorang[] = [
  {
    id: 'zakat',
    tajuk: 'Borang Bantuan Zakat Pelajar',
    keterangan: 'Untuk pelajar muslim sahaja.',
    // Padam baris di bawah untuk membuka semula permohonan
    ditutup: 'Permohonan masih ditutup kerana peruntukan zakat daripada Lembaga Zakat Negeri Kedah masih belum diterima. Jangkaan penerimaan pada awal Februari 2027.',
    medan: [
      NAMA,
      { id: 'telefon', label: 'No. Tel', jenis: 'telefon', wajib: true, placeholder: 'cth: 012-345 6789' },
      MATRIK,
      { id: 'program', label: 'Program', jenis: 'pilihan', wajib: true, pilihan: ['Sijil Multimedia Kreatif Pengiklanan', 'Sijil Pengoperasian Perniagaan'] },
      { id: 'semester', label: 'Semester Semasa', jenis: 'pilihan', wajib: true, pilihan: ['Semester 1', 'Semester 2', 'Semester 3', 'Latihan Industri'] },
      { id: 'tujuan', label: 'Tujuan Permohonan', jenis: 'teksPanjang', wajib: true },
      { id: 'amaun', label: 'Amaun Permohonan (RM)', jenis: 'wang', wajib: true, placeholder: 'cth: 300' },
    ],
    ringkasan: ['matrik', 'program', 'amaun'],
  },
  {
    id: 'kad-matrik',
    tajuk: 'Borang Permohonan Kad Matrik (Gantian)',
    keterangan: 'Proses cetakan semula kad — Bayaran RM35/kad.',
    medan: [
      NAMA,
      MATRIK,
      { id: 'ic', label: 'No. Kad Pengenalan', jenis: 'ic', wajib: true, placeholder: '000000-00-0000' },
      { id: 'program', label: 'Program', jenis: 'pilihan', wajib: true, pilihan: ['SMP', 'SPP'] },
      { id: 'semester', label: 'Semester', jenis: 'pilihan', wajib: true, pilihan: ['1', '2', '3', 'Latihan Industri'] },
      { id: 'sebab', label: 'Sebab Gantian', jenis: 'pilihan', wajib: true, pilihan: ['Hilang (Kecuaian sendiri)', 'Rosak', 'Kecurian'] },
    ],
    ringkasan: ['matrik', 'program', 'sebab'],
  },
  {
    id: 'pelepasan-kuliah',
    tajuk: 'Borang Pelepasan Kuliah',
    keterangan: 'Rekod ketidakhadiran rasmi supaya tidak dipotong merit/kehadiran.',
    medan: [
      NAMA,
      MATRIK,
      { id: 'aktiviti', label: 'Nama Program/Aktiviti', jenis: 'teks', wajib: true },
      { id: 'peringkat', label: 'Peringkat Aktiviti', jenis: 'pilihan', wajib: false, pilihan: ['Kolej', 'Negeri', 'Kebangsaan', 'Antarabangsa'] },
      { id: 'tarikhMula', label: 'Tarikh Mula', jenis: 'tarikh', wajib: true },
      { id: 'tarikhTamat', label: 'Tarikh Tamat', jenis: 'tarikh', wajib: true },
      { id: 'pengiring', label: 'Nama Pensyarah Pengiring/Penasihat', jenis: 'teks', wajib: false },
      { id: 'surat', label: 'Surat Pelepasan/Jemputan', jenis: 'fail', wajib: false, bantuan: 'PDF, JPG atau PNG. Maksimum 3 MB.' },
    ],
    ringkasan: ['matrik', 'aktiviti', 'tarikhMula'],
  },
];

export const borangDalaman = (id: string) => BORANG_DALAMAN.find((b) => b.id === id);

export type StatusBorang = 'MENUNGGU' | 'DILULUSKAN' | 'DITOLAK' | 'SELESAI';

export const LABEL_STATUS: Record<StatusBorang, string> = {
  MENUNGGU: 'Sedang disemak',
  DILULUSKAN: 'Diluluskan',
  DITOLAK: 'Tidak diluluskan',
  SELESAI: 'Selesai',
};

export interface FailLampiran {
  nama: string;
  jenis: string;
  saiz: number;
  telegramFileId: string;
}

export interface PermohonanBorang {
  id: string;
  borang: string;
  status: StatusBorang;
  jawapan: Record<string, string>;
  fail?: FailLampiran;
  dihantar: string;
  dikemaskini?: string;
  oleh?: string;
  catatan?: string; // nota staf, dilihat pelajar
}

export type PermohonanBorangAwam = Omit<PermohonanBorang, 'fail' | 'oleh' | 'jawapan'> & {
  nama: string;
  ringkasan: { label: string; nilai: string }[];
  adaFail: boolean;
};

export const MAKS_FAIL = 3 * 1024 * 1024;
export const JENIS_FAIL = ['application/pdf', 'image/jpeg', 'image/png'];

const formatIC = (raw: string) => {
  const d = raw.replace(/\D/g, '').slice(0, 12);
  return d.length === 12 ? `${d.slice(0, 6)}-${d.slice(6, 8)}-${d.slice(8)}` : d;
};

// Pengesahan jawapan (pelayar & server)
export function sahkanJawapan(def: DefinisiBorang, input: Record<string, unknown>): { ok: boolean; data: Record<string, string>; ralat: string } {
  const data: Record<string, string> = {};
  for (const m of def.medan) {
    if (m.jenis === 'fail') continue;
    let v = String(input[m.id] ?? '').trim();
    if (!v) {
      if (m.wajib) return { ok: false, data, ralat: `Sila isi "${m.label}".` };
      continue;
    }
    switch (m.jenis) {
      case 'teks':
        v = v.replace(/\s+/g, ' ').slice(0, 150);
        if (m.id === 'nama' || m.id === 'matrik') v = v.toUpperCase();
        if (m.id === 'nama' && !/^[A-Z@'.\-/ ]{5,}$/.test(v)) return { ok: false, data, ralat: 'Nama penuh tidak sah (huruf sahaja).' };
        break;
      case 'teksPanjang':
        v = v.slice(0, 1500);
        break;
      case 'telefon':
        v = v.replace(/[^\d+]/g, '');
        if (!/^\+?\d{9,13}$/.test(v)) return { ok: false, data, ralat: 'No. telefon tidak sah.' };
        break;
      case 'ic':
        v = formatIC(v);
        if (!/^\d{6}-\d{2}-\d{4}$/.test(v)) return { ok: false, data, ralat: 'No. kad pengenalan mesti 12 digit.' };
        break;
      case 'pilihan':
        if (!m.pilihan?.includes(v)) return { ok: false, data, ralat: `Pilihan "${m.label}" tidak sah.` };
        break;
      case 'tarikh':
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return { ok: false, data, ralat: `Tarikh "${m.label}" tidak sah.` };
        break;
      case 'wang': {
        const n = Number(v.replace(/[^\d.]/g, ''));
        if (!isFinite(n) || n <= 0 || n > 100000) return { ok: false, data, ralat: 'Amaun tidak sah.' };
        v = n.toFixed(2);
        break;
      }
    }
    data[m.id] = v;
  }
  if (data.tarikhMula && data.tarikhTamat && data.tarikhTamat < data.tarikhMula) {
    return { ok: false, data, ralat: 'Tarikh tamat mesti selepas tarikh mula.' };
  }
  return { ok: true, data, ralat: '' };
}

export const paparNilai = (m: Medan | undefined, v: string) => {
  if (!v) return '—';
  if (m?.jenis === 'wang') return `RM ${Number(v).toLocaleString('ms-MY', { minimumFractionDigits: 2 })}`;
  if (m?.jenis === 'tarikh') {
    const [y, mo, d] = v.split('-').map(Number);
    return new Date(y, mo - 1, d).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  return v;
};
