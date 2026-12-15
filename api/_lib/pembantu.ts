import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { BORANG_DALAMAN } from '../../src/data/borangDalaman.js';
import { LABEL_JENIS_HEP, SESI_TAKWIM_HEP, TAKWIM_HEP } from '../../src/data/takwimHep.js';
import { BORANG, DIREKTORI, KOLEJ, PAUTAN, TARIKH_PENTING, TOPIK } from '../../src/data/portal.js';
import { JADUAL_KELAS, SENARAI_KELAS, SESI_JADUAL, SESI_TAKWIM, TAKWIM } from '../../src/data/akademik.js';
import { senaraiHebahan } from './hebahan.js';
import { konteksPanduan } from './panduan.js';

// Otak "Pembantu ePelajar" — dikongsi oleh chatbot portal (/api/chat) dan bot Telegram (/api/telegram).

// Rantaian model: jika satu sibuk (503/429) atau lambat, cuba model seterusnya.
// GEMINI_MODEL (jika ditetapkan) dicuba dahulu. gemini-3.5-flash lama telah ditamatkan & kerap "high demand".
const MODEL_LALAI = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash']; // flash-lite ~1.5s; 3.8-flash kerap 503
const MODEL_ENV = (process.env.GEMINI_MODEL || '').trim();
const RANTAI = [...new Set([...(MODEL_ENV && MODEL_ENV !== 'gemini-3.5-flash' ? [MODEL_ENV] : []), ...MODEL_LALAI])];
const HAD_MASA_MS = 9_000;
const THINKING = (String(process.env.GEMINI_THINKING || 'MINIMAL').toUpperCase() as ThinkingLevel) || ThinkingLevel.MINIMAL;
const thinkingUntuk = (m: string) =>
  /^gemini-2/.test(m) ? { thinkingBudget: /pro/.test(m) ? 128 : 0 } : { thinkingLevel: THINKING };

// Cache hebahan dalam memori fungsi (60 saat) — elak panggilan pangkalan data setiap soalan
let cacheHebahan: { t: number; teks: string } | null = null;

const PENGETAHUAN = [
  `Institusi: ${KOLEJ.nama} (${KOLEJ.negeri}). Unit: ${KOLEJ.unit}. Emel HEP: ${KOLEJ.emel}.`,
  `Hubungi HEP (En. Khairul) melalui Telegram sahaja: ${PAUTAN.telegramHep}`,
  `Sistem CCMS (keputusan peperiksaan): ${PAUTAN.ccms}`,
  `Borang Aduan Rasmi: ${PAUTAN.aduan}`,
  '',
  `TAKWIM UNIT PEMBANGUNAN PELAJAR (HEP) ${SESI_TAKWIM_HEP} — aktiviti pelajar, cuti umum Kedah & kalendar akademik (tertakluk perubahan):`,
  ...TAKWIM_HEP.map((i) => `- ${i.tarikh} ${i.mula.slice(0, 4)}: ${i.aktiviti} [${LABEL_JENIS_HEP[i.jenis]}]`),
  '',
  'BORANG:',
  ...BORANG_DALAMAN.filter((d) => d.ditutup).map((d) => `- PENTING: ${d.tajuk} DITUTUP buat masa ini. ${d.ditutup}`),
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
- Untuk soalan peraturan, pakaian, disiplin, kehadiran, kenderaan atau hukuman, jawab berdasarkan PETIKAN BUKU PANDUAN dan sebut bab rujukan. Jika petikan tidak menjawab soalan, jangan teka — cadangkan rujuk buku penuh atau HEP.
- Untuk perkara khusus kolej ini (tarikh, jadual, borang, pegawai), utamakan PENGETAHUAN portal.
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
  // Cari petikan Buku Panduan berdasarkan 2 soalan terakhir pelajar (untuk soalan susulan)
  const soalanTerkini = mesej.filter((m) => m.role === 'user').slice(-2).map((m) => m.text).join(' ');
  const systemInstruction = ARAHAN_ASAS + konteksPanduan(soalanTerkini) + (await konteksHebahan()) + tambahan;
  let ralatAkhir: unknown;
  for (const model of RANTAI) {
    for (const denganThinking of [true, false]) {
      const t0 = Date.now();
      try {
        const r = await ai.models.generateContent({
          model,
          contents: bersih,
          config: {
            systemInstruction,
            temperature: 0.4,
            maxOutputTokens: 1024,
            // Soal jawab ringkas: "berfikir" minimum supaya jawapan laju
            ...(denganThinking ? { thinkingConfig: thinkingUntuk(model) } : {}),
            abortSignal: AbortSignal.timeout(HAD_MASA_MS),
          },
        });
        console.log(`Gemini ${model} ${Date.now() - t0}ms`);
        const teks = r.text?.trim();
        if (teks) return teks;
        break; // jawapan kosong → cuba model lain
      } catch (e) {
        ralatAkhir = e;
        const status = (e as { status?: number }).status;
        console.warn(`Gemini ${model} gagal (${status ?? (e as Error).name}) selepas ${Date.now() - t0}ms`);
        // 400 mungkin kerana tetapan thinking tidak disokong → cuba sekali lagi tanpanya
        if (status === 400 && denganThinking) continue;
        break;
      }
    }
  }
  console.error('Semua model Gemini gagal:', ralatAkhir);
  return 'Maaf, Pembantu AI sedang sibuk sekarang. Cuba lagi sebentar, atau hubungi HEP melalui Telegram.';
}
