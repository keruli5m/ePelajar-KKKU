import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import QRCode from 'qrcode';
import { JATA, LOGO, PENSIJILAN, TANDATANGAN } from './imej-surat.js';
import { tarikhMelayu, type Permohonan } from '../../src/data/surat.js';

// Penjana PDF Surat Pengesahan Pelajar — susun atur mengikut templat Word rasmi
// (Akuan Pelajar KKKU). Koordinat dalam point, diukur dari bahagian ATAS halaman A4.

const A4 = { w: 595.28, h: 841.89 };
const KIRI = 52;
const KANAN = 545;
const HITAM = rgb(0, 0, 0);

export const PENANDATANGAN = {
  nama: process.env.SURAT_PENANDATANGAN_NAMA || 'KHAIRULANWAR BIN HARUN',
  jawatan: process.env.SURAT_PENANDATANGAN_JAWATAN || 'Pegawai Pembangunan Pelajar',
};

interface Fon {
  biasa: PDFFont;
  tebal: PDFFont;
  condong: PDFFont;
}

// y = jarak dari atas ke garis dasar teks
let fonBiasa: PDFFont;
const tulis = (p: PDFPage, teks: string, x: number, y: number, font?: PDFFont, size = 11) =>
  p.drawText(teks, { x, y: A4.h - y, size, font: font ?? fonBiasa, color: HITAM });

const garis = (p: PDFPage, x1: number, x2: number, y: number, tebal = 0.75) =>
  p.drawLine({ start: { x: x1, y: A4.h - y }, end: { x: x2, y: A4.h - y }, thickness: tebal, color: HITAM });

// Balut perenggan kepada lebar tertentu; pulangkan y selepas perenggan
function perenggan(p: PDFPage, teks: string, y: number, f: PDFFont, size = 11, jarak = 13.6) {
  const lebar = KANAN - KIRI;
  let baris = '';
  for (const kata of teks.split(' ')) {
    const cuba = baris ? `${baris} ${kata}` : kata;
    if (f.widthOfTextAtSize(cuba, size) > lebar && baris) {
      tulis(p, baris, KIRI, y, f, size);
      y += jarak;
      baris = kata;
    } else baris = cuba;
  }
  if (baris) tulis(p, baris, KIRI, y, f, size);
  return y + jarak;
}

export async function janaPdfSurat(s: Permohonan, urlSemak: string): Promise<Uint8Array> {
  if (s.status !== 'LULUS' || !s.ruj || !s.tarikhSurat) throw new Error('Surat belum diluluskan');

  const doc = await PDFDocument.create();
  doc.setTitle(`Surat Pengesahan Pelajar - ${s.nama}`);
  doc.setAuthor('Kolej Komuniti Kulim');
  doc.setSubject(`Ruj. ${s.ruj}`);
  doc.setCreator('ePelajar KKKULIM');

  const p = doc.addPage([A4.w, A4.h]);
  const f: Fon = {
    biasa: await doc.embedFont(StandardFonts.Helvetica),
    tebal: await doc.embedFont(StandardFonts.HelveticaBold),
    condong: await doc.embedFont(StandardFonts.HelveticaOblique),
  };
  fonBiasa = f.biasa;

  const [jata, logo, ttd, sijil] = await Promise.all(
    [JATA, LOGO, TANDATANGAN, PENSIJILAN].map((b64) => doc.embedPng(Buffer.from(b64, 'base64'))),
  );

  // ---------------- Kepala surat
  p.drawImage(jata, { x: 53, y: A4.h - 41 - 54, width: 69.4, height: 54 });
  tulis(p, 'KOLEJ KOMUNITI KULIM', 144, 53, f.tebal);
  tulis(p, 'Jabatan Pendidikan Politeknik dan Kolej Komuniti', 144, 65, f.tebal);
  tulis(p, 'Kementerian Pendidikan Tinggi', 144, 77, f.tebal);
  tulis(p, 'Jalan Kota Kenari 2', 144, 89, f.biasa);
  tulis(p, 'Taman Kota Kenari', 144, 101.5, f.biasa);
  tulis(p, '09000 Kulim', 144, 113.5, f.biasa);
  tulis(p, 'KEDAH', 144, 125.5, f.biasa);
  for (const [l, v, y] of [['Tel', ': 04-4900412', 100.5], ['Faks', ': 04-4900385', 112.3], ['FB', ': Kolej Komuniti Kulim (Official)', 124]] as const) {
    tulis(p, l, 353.4, y, f.biasa, 9);
    tulis(p, v, 381.7, y, f.biasa, 9);
  }
  p.drawImage(logo, { x: 449, y: A4.h - 49 - 51, width: 101, height: 51 });
  garis(p, KIRI, KANAN, 140);

  // ---------------- Rujukan & tarikh
  tulis(p, `Ruj. Kami : ${s.ruj}`, 268.6, 173);
  tulis(p, 'Tarikh', 268, 193);
  tulis(p, `: ${tarikhMelayu(s.tarikhSurat)}`, 319.3, 193);

  // ---------------- Isi surat
  tulis(p, 'Kepada yang berkenaan,', KIRI, 218.5);
  tulis(p, 'Tuan,', KIRI, 245.8);
  const tajuk = 'PENGESAHAN PELAJAR SEBAGAI PELAJAR KOLEJ KOMUNITI KULIM';
  tulis(p, tajuk, KIRI, 267.5, f.tebal);
  garis(p, KIRI, KIRI + f.tebal.widthOfTextAtSize(tajuk, 11), 269.5, 0.8);
  tulis(p, 'Saya dengan segala hormatnya merujuk kepada perkara di atas.', KIRI, 289);
  tulis(p, '2. Sukacita dimaklumkan, bahawa pelajar berikut adalah pelajar Kolej Komuniti Kulim.', KIRI, 310.6);

  const butiran: [string, string][] = [
    ['Nama', s.nama],
    ['Kad Pengenalan', s.ic],
    ['Program', s.program],
  ];
  butiran.forEach(([l, v], i) => {
    const y = 332.6 + i * 19;
    tulis(p, l, 88, y, f.tebal);
    tulis(p, `: ${v}`, 196, y, f.tebal);
  });

  let y = 403;
  y = perenggan(
    p,
    `3. Untuk makluman pihak tuan, beliau merupakan pelajar semester ${s.semester} dan akan tamat pengajian pada ${s.tamat}.`,
    y,
    f.biasa,
  );
  y += 8;
  y = perenggan(p, '4. Di harap pengesahan ini akan melancarkan urusan pelajar dengan pihak tuan.', y, f.biasa);
  y += 8;
  tulis(p, 'Sekian,', KIRI, y);
  y += 21.5;
  tulis(p, '“MALAYSIA MADANI”', 55.2, y, f.tebal);
  y += 27;
  tulis(p, '‘’BERKHIDMAT UNTUK NEGARA’’', 55.2, y, f.tebal);
  y += 41.5;
  tulis(p, 'Saya yang menjalankan amanah,', KIRI, y);

  // ---------------- Tandatangan & penandatangan
  const yNama = y + 56.5;
  p.drawImage(ttd, { x: 72, y: A4.h - (yNama + 12), width: 96, height: 65 });
  tulis(p, `(${PENANDATANGAN.nama})`, KIRI, yNama, f.tebal, 10.4);
  tulis(p, PENANDATANGAN.jawatan, KIRI, yNama + 14);
  tulis(p, 'Kolej Komuniti Kulim', KIRI, yNama + 28.5);
  tulis(p, 'Kementerian Pendidikan Tinggi', KIRI, yNama + 43);

  // ---------------- Kod QR semakan kesahihan
  const qr = await QRCode.toBuffer(urlSemak, { type: 'png', margin: 1, width: 240, errorCorrectionLevel: 'M' });
  const qrImg = await doc.embedPng(qr);
  const qrSaiz = 62;
  const qrX = KANAN - qrSaiz;
  const qrAtas = 596;
  p.drawImage(qrImg, { x: qrX, y: A4.h - qrAtas - qrSaiz, width: qrSaiz, height: qrSaiz });
  const nota = ['Imbas untuk semak', 'kesahihan surat'];
  nota.forEach((t, i) => {
    const w = f.biasa.widthOfTextAtSize(t, 7);
    tulis(p, t, qrX + qrSaiz / 2 - w / 2, qrAtas + qrSaiz + 9 + i * 8.5, f.biasa, 7);
  });

  // ---------------- Kaki surat
  garis(p, KIRI, KANAN, 732);
  const slogan = 'PENERAJU KOMUNITI BERILMU DAN BERKEMAHIRAN';
  tulis(p, slogan, A4.w / 2 - f.condong.widthOfTextAtSize(slogan, 9) / 2, 751.5, f.condong, 9);
  p.drawImage(sijil, { x: A4.w / 2 - 114, y: A4.h - 763 - 49, width: 228, height: 49 });

  return doc.save();
}
