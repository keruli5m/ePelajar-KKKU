import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';
import { BORANG, DIREKTORI, KOLEJ, PAUTAN, TARIKH_PENTING, TOPIK } from '../src/data/portal.js';
import { SENARAI_KELAS, SESI_JADUAL, SESI_TAKWIM, TAKWIM } from '../src/data/akademik.js';

// Fungsi serverless Vercel: kunci API Gemini kekal di server (env GEMINI_API_KEY),
// tidak pernah dihantar ke pelayar.

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash';

const PENGETAHUAN = [
  `Institusi: ${KOLEJ.nama} (${KOLEJ.negeri}). Unit: ${KOLEJ.unit}. Emel HEP: ${KOLEJ.emel}.`,
  `WhatsApp HEP (En. Khairul): ${PAUTAN.whatsappHep.split('?')[0]}`,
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
  `KELAS: ${SENARAI_KELAS.map((k) => k.nama).join(', ')}. Jadual waktu kelas dalam portal masih untuk ${SESI_JADUAL}; jadual ${SESI_TAKWIM} belum dikemas kini — nasihatkan pelajar semak dengan pensyarah/ketua program.`,
  'HALAMAN PORTAL: Utama, Borang & Dokumen, Jadual & Takwim, Aktiviti, Direktori, Kalkulator HPNM, Bantuan & Aduan.',
].join('\n');

const ARAHAN = `Anda ialah "Pembantu ePelajar", pembantu maya rasmi portal ePelajar ${KOLEJ.nama}.
Tugas: bantu pelajar mencari borang, panduan, tarikh takwim dan pegawai yang betul untuk dihubungi.
Peraturan:
- Jawab dalam Bahasa Melayu yang mesra dan ringkas (gunakan Bahasa Inggeris jika pelajar bertanya dalam Bahasa Inggeris).
- Gunakan HANYA maklumat dalam PENGETAHUAN di bawah untuk fakta khusus kolej (nama, pautan, tarikh). Jangan reka yuran, polisi, nombor telefon atau pautan lain.
- Jika maklumat tiada, katakan dengan jujur dan cadangkan pelajar menghubungi HEP melalui WhatsApp atau pegawai berkaitan.
- Sertakan pautan penuh apabila relevan. Gunakan senarai bertitik untuk langkah.
- Untuk isu kesihatan mental atau kecemasan, galakkan pelajar mendapatkan sesi kaunseling melalui HEP dan, jika dalam bahaya segera, hubungi talian kecemasan 999.

PENGETAHUAN:
${PENGETAHUAN}`;

interface Mesej {
  role: 'user' | 'model';
  text: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Kaedah tidak dibenarkan' });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'Pembantu AI belum dikonfigurasi (GEMINI_API_KEY).' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const mesej: Mesej[] = Array.isArray(body.messages) ? body.messages : [];
  const bersih = mesej
    .filter((m) => (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
    .slice(-12)
    .map((m) => ({ role: m.role, parts: [{ text: m.text.slice(0, 1500) }] }));

  if (!bersih.length || bersih[bersih.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Tiada soalan.' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const r = await ai.models.generateContent({
      model: MODEL,
      contents: bersih,
      config: { systemInstruction: ARAHAN, temperature: 0.4, maxOutputTokens: 800 },
    });
    return res.status(200).json({ reply: r.text?.trim() || 'Maaf, saya tidak dapat menjawab sekarang.' });
  } catch (e) {
    console.error('Ralat Gemini:', e);
    return res.status(502).json({ error: 'Pembantu AI tidak dapat dihubungi.' });
  }
}
