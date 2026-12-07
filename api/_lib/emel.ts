import nodemailer, { type Transporter } from 'nodemailer';
import type { Permohonan } from '../../src/data/surat.js';
import { tarikhMelayu } from '../../src/data/surat.js';

// Penghantaran emel melalui SMTP Gmail (App Password).
// Env: EMEL_PENGIRIM (alamat Gmail), EMEL_APP_PASSWORD (16 aksara dari myaccount.google.com/apppasswords),
//      EMEL_NAMA (pilihan, nama paparan pengirim).

const PENGIRIM = () => (process.env.EMEL_PENGIRIM || '').trim();
const KATA = () => (process.env.EMEL_APP_PASSWORD || '').replace(/\s+/g, '');
const NAMA = () => process.env.EMEL_NAMA || 'Unit Pembangunan Pelajar KK Kulim';

export const emelSedia = () => Boolean(PENGIRIM() && KATA());
export const alamatPengirim = () => PENGIRIM();

let pengangkut: Transporter | null = null;
function smtp() {
  pengangkut ??= nodemailer.createTransport({
    host: process.env.EMEL_SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.EMEL_SMTP_PORT || 465),
    secure: Number(process.env.EMEL_SMTP_PORT || 465) === 465,
    auth: { user: PENGIRIM(), pass: KATA() },
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return pengangkut;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function bungkus(tajuk: string, isi: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f5fb;font-family:Arial,Helvetica,sans-serif;color:#1e2140">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e3e5f0">
<tr><td style="background:#2e3192;color:#fff;padding:18px 24px;font-weight:bold;font-size:16px">ePelajar KKKULIM · Unit Pembangunan Pelajar</td></tr>
<tr><td style="padding:24px;font-size:14px;line-height:1.6">
<h2 style="margin:0 0 12px;font-size:18px;color:#0c0e2f">${tajuk}</h2>
${isi}
<p style="margin-top:24px;color:#6b7090;font-size:12px">Emel ini dihantar secara automatik oleh portal ePelajar Kolej Komuniti Kulim. Sila jangan balas emel ini — untuk pertanyaan, hubungi HEP melalui Telegram.</p>
</td></tr></table></td></tr></table></body></html>`;
}

export async function hantarEmel(o: { kepada: string; subjek: string; html: string; teks: string; lampiran?: { nama: string; data: Uint8Array }[] }) {
  if (!emelSedia()) throw new Error('Emel belum dikonfigurasi (EMEL_PENGIRIM / EMEL_APP_PASSWORD).');
  await smtp().sendMail({
    from: { name: NAMA(), address: PENGIRIM() },
    to: o.kepada,
    subject: o.subjek,
    html: o.html,
    text: o.teks,
    attachments: o.lampiran?.map((l) => ({ filename: l.nama, content: Buffer.from(l.data), contentType: 'application/pdf' })),
  });
}

export function namaFailSurat(p: Permohonan) {
  return `Surat_Pengesahan_Pelajar_${p.nama.split(' ').slice(0, 2).join('_')}.pdf`.replace(/[^A-Za-z0-9_.-]/g, '');
}

export async function emelSuratLulus(p: Permohonan, pdf: Uint8Array, pautanStatus: string) {
  const isi = `<p>Salam sejahtera <b>${esc(p.nama)}</b>,</p>
<p>Permohonan <b>Surat Pengesahan Pelajar</b> anda telah <b style="color:#047857">DILULUSKAN</b>. Surat rasmi dilampirkan bersama emel ini dalam format PDF.</p>
<table style="font-size:13px;border-collapse:collapse;margin:12px 0">
<tr><td style="padding:3px 12px 3px 0;color:#6b7090">No. rujukan</td><td><b>${esc(p.ruj || '')}</b></td></tr>
<tr><td style="padding:3px 12px 3px 0;color:#6b7090">Tarikh surat</td><td>${p.tarikhSurat ? tarikhMelayu(p.tarikhSurat) : ''}</td></tr>
<tr><td style="padding:3px 12px 3px 0;color:#6b7090">Tujuan</td><td>${esc(p.tujuan)}</td></tr>
</table>
<p>Surat ini mengandungi kod QR yang boleh diimbas oleh pihak penerima untuk mengesahkan ketulenannya. Anda juga boleh memuat turun semula surat ini pada bila-bila masa di:<br><a href="${esc(pautanStatus)}" style="color:#3f42b4">${esc(pautanStatus)}</a></p>`;
  await hantarEmel({
    kepada: p.emel!,
    subjek: `Surat Pengesahan Pelajar Diluluskan — ${p.ruj}`,
    html: bungkus('Surat Pengesahan Pelajar Diluluskan', isi),
    teks: `Salam ${p.nama},\n\nPermohonan Surat Pengesahan Pelajar anda telah DILULUSKAN (No. rujukan: ${p.ruj}). Surat dilampirkan dalam emel ini.\n\nMuat turun semula: ${pautanStatus}\n\nUnit Pembangunan Pelajar, Kolej Komuniti Kulim`,
    lampiran: [{ nama: namaFailSurat(p), data: pdf }],
  });
}

export async function emelSuratTolak(p: Permohonan, pautanStatus: string) {
  const isi = `<p>Salam sejahtera <b>${esc(p.nama)}</b>,</p>
<p>Harap maaf, permohonan <b>Surat Pengesahan Pelajar</b> anda <b style="color:#b91c1c">tidak diluluskan</b>.</p>
<p style="background:#fef2f2;border-radius:8px;padding:10px 12px"><b>Sebab:</b> ${esc(p.sebabTolak || '')}</p>
<p>Sila betulkan perkara di atas dan hantar permohonan baharu di portal ePelajar. Semakan status: <a href="${esc(pautanStatus)}" style="color:#3f42b4">${esc(pautanStatus)}</a></p>`;
  await hantarEmel({
    kepada: p.emel!,
    subjek: 'Permohonan Surat Pengesahan Pelajar Tidak Diluluskan',
    html: bungkus('Permohonan Tidak Diluluskan', isi),
    teks: `Salam ${p.nama},\n\nPermohonan Surat Pengesahan Pelajar anda tidak diluluskan.\nSebab: ${p.sebabTolak}\n\nSemak: ${pautanStatus}\n\nUnit Pembangunan Pelajar, Kolej Komuniti Kulim`,
  });
}
