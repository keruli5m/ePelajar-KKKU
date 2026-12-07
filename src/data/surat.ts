// Jenis & tetapan bersama (frontend + API) untuk Surat Pengesahan Pelajar.

export type StatusSurat = 'MENUNGGU' | 'LULUS' | 'DITOLAK';

export interface ButiranPelajar {
  nama: string;
  ic: string; // format 000000-00-0000
  matrik: string;
  program: string;
  semester: number;
  tamat: string; // contoh: "Oktober 2027"
  telefon: string;
  emel: string; // surat PDF dihantar ke emel ini selepas diluluskan
  tujuan: string;
}

export interface Permohonan extends ButiranPelajar {
  id: string;
  status: StatusSurat;
  dihantar: string; // ISO
  diproses?: string; // ISO
  diprosesOleh?: string;
  ruj?: string;
  tarikhSurat?: string; // ISO (tarikh pada surat)
  sebabTolak?: string;
  emelDihantar?: string; // ISO — kali terakhir surat/notis berjaya diemel
  emelRalat?: string;
}

// Paparan awam (semakan status / pengesahan QR) — tiada no. KP penuh / telefon
export interface PermohonanAwam {
  id: string;
  status: StatusSurat;
  nama: string;
  icBertopeng: string;
  program: string;
  semester: number;
  tamat: string;
  dihantar: string;
  ruj?: string;
  tarikhSurat?: string;
  sebabTolak?: string;
  emelBertopeng?: string;
  emelDihantar?: string;
}

export const PROGRAM = ['SIJIL MULTIMEDIA KREATIF PENGIKLANAN', 'SIJIL PENGOPERASIAN PERNIAGAAN'];

export const BULAN = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
];

export const formatIC = (raw: string) => {
  const d = raw.replace(/\D/g, '').slice(0, 12);
  if (d.length <= 6) return d;
  if (d.length <= 8) return `${d.slice(0, 6)}-${d.slice(6)}`;
  return `${d.slice(0, 6)}-${d.slice(6, 8)}-${d.slice(8)}`;
};

export const topengIC = (ic: string) => {
  const d = ic.replace(/\D/g, '');
  return d.length === 12 ? `${d.slice(0, 4)}**-**-**${d.slice(10)}` : '****';
};

export const topengEmel = (e?: string) => {
  if (!e || !e.includes('@')) return undefined;
  const [u, d] = e.split('@');
  return `${u.slice(0, 2)}${'*'.repeat(Math.max(2, Math.min(6, u.length - 2)))}@${d}`;
};

export const RE_EMEL = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

export const tarikhMelayu = (iso: string) => {
  const d = new Date(iso);
  // Zon waktu Malaysia (UTC+8)
  const my = new Date(d.getTime() + 8 * 3600 * 1000);
  return `${my.getUTCDate()} ${BULAN[my.getUTCMonth()]} ${my.getUTCFullYear()}`;
};

// Pengesahan input — dipakai di pelayar dan di server
export function sahkanButiran(b: Partial<ButiranPelajar>): { ok: boolean; data: ButiranPelajar; ralat: string } {
  const gagal = (ralat: string) => ({ ok: false, data: null as unknown as ButiranPelajar, ralat });
  const nama = String(b.nama ?? '').trim().replace(/\s+/g, ' ').toUpperCase();
  const ic = formatIC(String(b.ic ?? ''));
  const matrik = String(b.matrik ?? '').trim().toUpperCase();
  const program = String(b.program ?? '').trim().replace(/\s+/g, ' ').toUpperCase();
  const semester = Number(b.semester);
  const tamat = String(b.tamat ?? '').trim();
  const telefon = String(b.telefon ?? '').replace(/[^\d+]/g, '');
  const emel = String(b.emel ?? '').trim().toLowerCase();
  const tujuan = String(b.tujuan ?? '').trim();

  if (nama.length < 5 || nama.length > 100 || !/^[A-Z@'.\-/ ]+$/.test(nama)) return gagal('Nama penuh tidak sah (huruf sahaja, seperti dalam kad pengenalan).');
  if (!/^\d{6}-\d{2}-\d{4}$/.test(ic)) return gagal('No. kad pengenalan mesti 12 digit.');
  if (matrik.length < 4 || matrik.length > 20 || !/^[A-Z0-9/\-]+$/.test(matrik)) return gagal('No. matrik tidak sah.');
  if (program.length < 5 || program.length > 80) return gagal('Sila pilih program.');
  if (!Number.isInteger(semester) || semester < 1 || semester > 6) return gagal('Semester mesti antara 1 hingga 6.');
  if (!new RegExp(`^(${BULAN.join('|')}) 20\\d{2}$`).test(tamat)) return gagal('Sila pilih bulan & tahun tamat pengajian.');
  if (!/^\+?\d{9,13}$/.test(telefon)) return gagal('No. telefon tidak sah.');
  if (emel.length > 100 || !RE_EMEL.test(emel)) return gagal('Alamat emel tidak sah. Surat akan dihantar ke emel ini.');
  if (tujuan.length < 3 || tujuan.length > 200) return gagal('Sila nyatakan tujuan surat (maksimum 200 aksara).');

  return { ok: true, data: { nama, ic, matrik, program, semester, tamat, telefon, emel, tujuan }, ralat: '' };
}

export const keAwam = (p: Permohonan): PermohonanAwam => ({
  id: p.id,
  status: p.status,
  nama: p.nama,
  icBertopeng: topengIC(p.ic),
  program: p.program,
  semester: p.semester,
  tamat: p.tamat,
  dihantar: p.dihantar,
  ruj: p.ruj,
  tarikhSurat: p.tarikhSurat,
  sebabTolak: p.sebabTolak,
  emelBertopeng: topengEmel(p.emel),
  emelDihantar: p.emelDihantar,
});
