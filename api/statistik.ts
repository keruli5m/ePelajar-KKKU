import type { VercelRequest, VercelResponse } from '@vercel/node';
import { bacaBadan } from './_lib/umum.js';
import { domainRujukan, ialahBot, jenisPeranti, normalLaluan, rekod, ringkasanAwam } from './_lib/statistik.js';

// GET  /api/statistik → kiraan pelawat awam (hari ini, bulan ini, keseluruhan)
// POST /api/statistik → rekod satu paparan halaman (tanpa nama)
export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
      return res.status(200).json(await ringkasanAwam());
    }
    if (req.method !== 'POST') return res.status(405).end();
    res.setHeader('Cache-Control', 'no-store');

    const ua = String(req.headers['user-agent'] || '');
    if (ialahBot(ua)) return res.status(204).end();

    const b = bacaBadan(req);
    const laluan = normalLaluan(String(b.laluan || '/'));
    const pelawat = String(b.pelawat || '');
    if (!laluan || !/^[a-z0-9]{8,32}$/.test(pelawat)) return res.status(204).end();

    const hos = String(req.headers['x-forwarded-host'] || req.headers.host || '').replace(/^www\./, '');
    await rekod({
      laluan,
      pelawat,
      sesiBaharu: Boolean(b.sesiBaharu),
      peranti: jenisPeranti(ua),
      rujukan: domainRujukan(String(b.rujukan || ''), hos),
    });
    return res.status(204).end();
  } catch (e) {
    console.error('statistik', e);
    if (req.method === 'GET') return res.status(200).json({ hariIni: 0, bulanIni: 0, jumlah: 0, paparanJumlah: 0 });
    return res.status(204).end();
  }
}
