import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { BORANG, DIREKTORI, KOLEJ, PAUTAN, TARIKH_PENTING, TOPIK } from '../../src/data/portal.js';
import { JADUAL_KELAS, SENARAI_KELAS, SESI_JADUAL, SESI_TAKWIM, TAKWIM } from '../../src/data/akademik.js';
import { senaraiHebahan } from './hebahan.js';

// Otak "Pembantu ePelajar" — dikongsi oleh chatbot portal (/api/chat) dan bot Telegram (/api/telegram).

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
const THINKING = (String(process.env.GEMINI_THINKING || 'MINIMAL').toUpperCase() as ThinkingLevel) || ThinkingLevel.MINIMAL;

// Cache hebahan dalam memori fungsi (60 saat) — elak panggilan pangkalan data setiap soalan
let cacheHebahan: { t: number; teks: string } | null = null;

const PENGETAHUAN = [
  `Institusi: ${KOLEJ.nama} (${KOLEJ.negeri}). Unit: ${KOLEJ.unit}. Emel HEP: ${KOLEJ.emel}.`,
  `Hubungi HEP (En. Khairul) melalui Telegram sahaja: ${PAUTAN.telegramHep}`,
  `Sistem CCMS (keputusan peperiksaan): ${PAUTAN.ccms}`,
  `Borang Aduan Rasmi: ${PAUTAN.aduan}`,
  '',
  'BORANG:',
  ...BORANG.map((b) => `- ${b.tajuk} (${b.kategori}): ${b.keterangan} Pautan: ${b.jenis === 'dalaman' ? `halaman portal ${b.url} (menu Borang & Dokumen)` : b.url.split('?')[0]}`),
  '',
  'DIREKTORI (hubungi melalui Telegram https://t.me/<username>):',
  ...DIREKTORI.map((s) => `- ${s.nama} — ${s.jawatan} (${s.unit}) — https://t.me/${s.telegram}`),
  '',
  'PANDUAN TOPIK:',
  ...TOPIK.map((t) => `- ${t.tajuk}: ${t.pengenalan} Langkah: ${t.langkah.join(' ')}`),
  '',
  `TARIKH PENTING ${SESI_TAKWIM} (sesi semasa):`,
  ...TARIKH_PENTING.map((d) => `- ${d.label}: ${d.tarikh}`),
  '',
  `TAKWIM MINGGUAN ${SESI_TAKWIM}:`,
  ...TAKWIM.map((r) => `- ${r.week ? `Minggu ${r.week}` : '—'} ${r.date}: ${r.activities.join('; ')}${r.notes ? ` (${r.notes})` : ''}`),
  '',
  `KELAS ${SESI_JADUAL}: ${SENARAI_KELAS.map((k) => k.nama).join(', ')}.`,
  ...Object.entries(JADUAL_KELAS).map(([k, hari]) => `Jadual ${k}: ` + Object.entries(hari).map(([h, slot]) => `${h}: ` + slot.map((x) => `${x.time} ${x.subject}${x.location ? ` @${x.location}` : ''}${x.lecturer ? ` (${x.lecturer})` : ''}${x.nota ? ` [${x.nota}]` : ''}`).join('; ')).join(' | ')),
  'HALAMAN PORTAL: Utama, Borang & Dokumen, Jadual & Takwim, Aktiviti, Direktori, Kalkulator HPNM, Bantuan & Aduan.',
].join('\n');

const ARAHAN_ASAS = `Anda ialah "Pembantu ePelajar", pembantu maya rasmi portal ePelajar ${KOLEJ.nama}.
Tugas: bantu pelajar mencari borang, panduan, tarikh takwim dan pegawai yang betul untuk dihubungi.
Peraturan:
- Jawab dalam Bahasa Melayu yang mesra dan ringkas (gunakan Bahasa Inggeris jika pelajar bertanya dalam Bahasa Inggeris).
- Gunakan HANYA maklumat dalam PENGETAHUAN di bawah untuk fakta khusus kolej (nama, pautan, tarikh). Jangan reka yuran, polisi, nombor telefon atau pautan lain.
- Jika maklumat tiada, katakan dengan jujur dan cadangkan pelajar menghubungi HEP melalui Telegram atau pegawai berkaitan. JANGAN berikan sebarang nombor telefon atau pautan WhatsApp.
- Sertakan pautan penuh apabila relevan. Gunakan senarai bertitik untuk langkah.
- Untuk isu kesihatan mental atau kecemasan, galakkan pelajar mendapatkan sesi kaunseling melalui HEP dan, jika dalam bahaya segera, hubungi talian kecemasan 999.

PENGETAHUAN:
${PENGETAHUAN}`;

export interface Mesej {
  role: 'user' | 'model';
  text: string;
}

export const geminiSedia = () => Boolean(process.env.GEMINI_API_KEY);

async function konteksHebahan() {
  if (cacheHebahan && Date.now() - cacheHebahan.t < 60_000) return cacheHebahan.teks;
  const teks = await bacaHebahan();
  cacheHebahan = { t: Date.now(), teks };
  return teks;
}

async function bacaHebahan() {
  try {
    const xs = await senaraiHebahan(15);
    if (!xs.length) return '';
    return '\n\nHEBAHAN & AKTIVITI TERKINI (daripada HEP):\n' + xs.map((h) => `- [${h.kategori}] ${h.tajuk} — ${h.tarikh}${h.masa ? `, ${h.masa}` : ''}${h.lokasi ? `, ${h.lokasi}` : ''}. ${h.kandungan.replace(/\s+/g, ' ').slice(0, 300)}`).join('\n');
  } catch {
    return '';
  }
}

export async function jawab(mesej: Mesej[], tambahan = ''): Promise<string> {
  const bersih = mesej
    .filter((m) => (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
    .slice(-12)
    .map((m) => ({ role: m.role, parts: [{ text: m.text.slice(0, 1500) }] }));
  if (!bersih.length || bersih[bersih.length - 1].role !== 'user') throw new Error('Tiada soalan.');
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const r = await ai.models.generateContent({
    model: MODEL,
    contents: bersih,
    config: {
      systemInstruction: ARAHAN_ASAS + (await konteksHebahan()) + tambahan,
      temperature: 0.4,
      maxOutputTokens: 1024,
      // Soal jawab ringkas: "berfikir" minimum supaya jawapan laju (lalai Gemini 3.5 = MEDIUM, lambat)
      thinkingConfig: /^gemini-2/.test(MODEL) ? { thinkingBudget: /pro/.test(MODEL) ? 128 : 0 } : { thinkingLevel: THINKING },
    },
  });
  return r.text?.trim() || 'Maaf, saya tidak dapat menjawab sekarang.';
}
