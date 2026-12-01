import type { VercelRequest, VercelResponse } from '@vercel/node';
import { adminDikonfigurasi, ipPeminta, janaToken, sahkanToken, semakKataLaluan } from './_lib/auth.js';
import { bolehHantar, dapatkan, nomborSeterusnya, senarai, simpan, storanSedia } from './_lib/storan.js';
import { bacaBadan, urlSemak } from './_lib/umum.js';
import { janaPdfSurat } from './_lib/pdf-surat.js';
import { sahkanButiran } from '../src/data/surat.js';

// Format rujukan: "<awalan> (<nombor>)" — contoh: KKKU/PELJ/600-1/17 JLD 5 (29)
const AWALAN_RUJ = process.env.SURAT_RUJ_AWALAN || 'KKKU/PELJ/600-1/17 JLD 5';
const RUJ_MULA = Number(process.env.SURAT_RUJ_MULA || 29);

// Staf HEP: ?aksi=login | senarai | kemaskini | lulus | tolak | pdf
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (!adminDikonfigurasi()) return res.status(503).json({ error: 'ADMIN_PASSWORD belum ditetapkan di Vercel (minimum 8 aksara).' });
  if (!storanSedia) return res.status(503).json({ error: 'Pangkalan data belum dikonfigurasi.' });

  const aksi = String(req.query.aksi || '');
  try {
    if (aksi === 'login') {
      if (req.method !== 'POST') return res.status(405).end();
      if (!(await bolehHantar(`login:${ipPeminta(req)}`, 10))) return res.status(429).json({ error: 'Terlalu banyak cubaan. Cuba lagi dalam sejam.' });
      const b = bacaBadan(req);
      const nama = String(b.nama || '').trim().slice(0, 60);
      if (nama.length < 2) return res.status(400).json({ error: 'Sila masukkan nama anda.' });
      if (!semakKataLaluan(String(b.kataLaluan || ''))) return res.status(401).json({ error: 'Kata laluan salah.' });
      return res.status(200).json({ token: janaToken(nama), nama });
    }

    const staf = sahkanToken(req);
    if (!staf) return res.status(401).json({ error: 'Sesi tamat. Sila log masuk semula.' });

    if (aksi === 'senarai' && req.method === 'GET') {
      return res.status(200).json({ senarai: await senarai(), awalanRuj: AWALAN_RUJ });
    }

    const id = String(req.query.id || bacaBadan(req).id || '');
    const p = await dapatkan(id);
    if (!p) return res.status(404).json({ error: 'Permohonan tidak dijumpai.' });

    if (aksi === 'pdf' && req.method === 'GET') {
      if (p.status !== 'LULUS') return res.status(409).json({ error: 'Belum diluluskan.' });
      const pdf = await janaPdfSurat(p, urlSemak(req, p.id));
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="Surat_${p.id}.pdf"`);
      return res.status(200).send(Buffer.from(pdf));
    }

    if (req.method !== 'POST') return res.status(405).end();
    const b = bacaBadan(req);

    if (aksi === 'kemaskini') {
      if (p.status === 'LULUS') return res.status(409).json({ error: 'Surat yang telah diluluskan tidak boleh diubah.' });
      const semak = sahkanButiran({ ...p, ...(b.butiran as object) });
      if (!semak.ok) return res.status(400).json({ error: semak.ralat });
      Object.assign(p, semak.data);
      await simpan(p);
      return res.status(200).json(p);
    }

    if (aksi === 'lulus') {
      if (p.status === 'LULUS') return res.status(200).json(p);
      const n = await nomborSeterusnya(RUJ_MULA);
      const sekarang = new Date().toISOString();
      Object.assign(p, {
        status: 'LULUS',
        ruj: `${AWALAN_RUJ} (${n})`,
        tarikhSurat: sekarang,
        diproses: sekarang,
        diprosesOleh: staf.nama,
        sebabTolak: undefined,
      });
      await simpan(p);
      return res.status(200).json(p);
    }

    if (aksi === 'tolak') {
      if (p.status === 'LULUS') return res.status(409).json({ error: 'Surat telah diluluskan.' });
      const sebab = String(b.sebab || '').trim().slice(0, 300);
      if (sebab.length < 3) return res.status(400).json({ error: 'Sila nyatakan sebab.' });
      Object.assign(p, { status: 'DITOLAK', sebabTolak: sebab, diproses: new Date().toISOString(), diprosesOleh: staf.nama });
      await simpan(p);
      return res.status(200).json(p);
    }

    return res.status(400).json({ error: 'Aksi tidak sah.' });
  } catch (e) {
    console.error('Ralat /api/admin:', e);
    return res.status(500).json({ error: 'Ralat pelayan.' });
  }
}
