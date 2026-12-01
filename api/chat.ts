import type { VercelRequest, VercelResponse } from '@vercel/node';
import { geminiSedia, jawab, type Mesej } from './_lib/pembantu.js';
import { bacaBadan } from './_lib/umum.js';

// Chatbot portal. Kunci API Gemini kekal di server (env GEMINI_API_KEY).
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Kaedah tidak dibenarkan' });
  }
  if (!geminiSedia()) return res.status(503).json({ error: 'Pembantu AI belum dikonfigurasi (GEMINI_API_KEY).' });
  const b = bacaBadan(req);
  const mesej: Mesej[] = Array.isArray(b.messages) ? (b.messages as Mesej[]) : [];
  try {
    return res.status(200).json({ reply: await jawab(mesej) });
  } catch (e) {
    if ((e as Error).message === 'Tiada soalan.') return res.status(400).json({ error: 'Tiada soalan.' });
    console.error('Ralat Gemini:', e);
    return res.status(502).json({ error: 'Pembantu AI tidak dapat dihubungi.' });
  }
}
