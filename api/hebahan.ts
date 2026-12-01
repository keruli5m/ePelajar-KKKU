import type { VercelRequest, VercelResponse } from '@vercel/node';
import { senaraiHebahan } from './_lib/hebahan.js';
import { storanSedia } from './_lib/storan.js';
import { infoTelegram } from './_lib/telegram.js';

// Awam: senarai hebahan & aktiviti terkini + pautan Telegram
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return res.status(405).end();
  if (!storanSedia) return res.status(503).json({ error: 'Pangkalan data belum dikonfigurasi.' });
  try {
    const [senarai, telegram] = await Promise.all([senaraiHebahan(50), infoTelegram()]);
    res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=120');
    // Buang medan dalaman
    return res.status(200).json({
      senarai: senarai.map(({ oleh: _o, telegram: _t, ...h }) => h),
      telegram,
    });
  } catch (e) {
    console.error('Ralat /api/hebahan:', e);
    return res.status(500).json({ error: 'Ralat pelayan.' });
  }
}
