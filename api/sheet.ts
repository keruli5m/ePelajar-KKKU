import type { VercelRequest, VercelResponse } from '@vercel/node';
import { SHEET_BASE, SHEET_GID } from '../src/data/portal.js';

// Proksi Google Sheets terbitan (CSV) — mengelak kebergantungan pada proksi CORS awam.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const tab = String(req.query.tab || '') as keyof typeof SHEET_GID;
  if (!(tab in SHEET_GID)) return res.status(400).json({ error: 'Tab tidak sah' });

  try {
    const r = await fetch(`${SHEET_BASE}?gid=${SHEET_GID[tab]}&single=true&output=csv`, { redirect: 'follow' });
    if (!r.ok) return res.status(502).json({ error: 'Gagal mengambil data' });
    const csv = await r.text();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=600');
    return res.status(200).send(csv);
  } catch {
    return res.status(502).json({ error: 'Gagal mengambil data' });
  }
}
