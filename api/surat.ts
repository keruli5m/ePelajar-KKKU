import type { VercelRequest, VercelResponse } from '@vercel/node';
import { bolehHantar, dapatkan, simpan, storanSedia } from './_lib/storan.js';
import { idRawak, ipPeminta } from './_lib/auth.js';
import { bacaBadan, urlAsas, urlSemak } from './_lib/umum.js';
import { maklumkanStaf } from './_lib/staf.js';
import { escHtml } from './_lib/telegram.js';
import { janaPdfSurat } from './_lib/pdf-surat.js';
import { keAwam, sahkanButiran, type Permohonan } from '../src/data/surat.js';

// Pelajar: hantar permohonan (POST), semak status (GET ?id=), muat turun PDF (GET ?id=&pdf=1)
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (!storanSedia) return res.status(503).json({ error: 'Sistem surat belum dikonfigurasi (pangkalan data).' });

  try {
    if (req.method === 'POST') {
      const b = bacaBadan(req);
      if (b.setuju !== true) return res.status(400).json({ error: 'Sila tandakan persetujuan penggunaan data peribadi.' });
      const semak = sahkanButiran(b);
      if (!semak.ok) return res.status(400).json({ error: semak.ralat });
      if (!(await bolehHantar(ipPeminta(req)))) {
        return res.status(429).json({ error: 'Terlalu banyak permohonan. Cuba lagi dalam sejam.' });
      }
      const p: Permohonan = { ...semak.data, id: idRawak(), status: 'MENUNGGU', dihantar: new Date().toISOString() };
      await simpan(p, true);
      await maklumkanStaf(
        `🆕 <b>Permohonan baharu</b>\n<b>Surat Pengesahan Pelajar</b>\n\n👤 ${escHtml(p.nama)}\n• No. Matrik: ${escHtml(p.matrik)}\n• Program: ${escHtml(p.program)}\n• Tujuan: ${escHtml(p.tujuan)}`,
        [[{ text: '🔐 Buka Panel Staf', url: `${urlAsas(req)}/#/admin` }]],
      ).catch(() => {});
      return res.status(201).json({ id: p.id });
    }

    if (req.method === 'GET') {
      const id = String(req.query.id || '');
      const p = await dapatkan(id);
      if (!p) return res.status(404).json({ error: 'Permohonan tidak dijumpai atau telah tamat tempoh.' });

      if (req.query.pdf) {
        if (p.status !== 'LULUS') return res.status(409).json({ error: 'Surat belum diluluskan.' });
        const pdf = await janaPdfSurat(p, urlSemak(req, p.id));
        const fail = `Surat_Pengesahan_${p.nama.replace(/[^A-Z0-9]+/g, '_').slice(0, 40)}.pdf`;
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `${req.query.papar ? 'inline' : 'attachment'}; filename="${fail}"`);
        return res.status(200).send(Buffer.from(pdf));
      }
      return res.status(200).json(keAwam(p));
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Kaedah tidak dibenarkan' });
  } catch (e) {
    console.error('Ralat /api/surat:', e);
    return res.status(500).json({ error: 'Ralat pelayan. Cuba lagi.' });
  }
}
