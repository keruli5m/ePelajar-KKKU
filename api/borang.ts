import type { VercelRequest, VercelResponse } from '@vercel/node';
import { bolehHantar, storanSedia } from './_lib/storan.js';
import { idRawak, ipPeminta } from './_lib/auth.js';
import { bacaBadan, urlAsas } from './_lib/umum.js';
import { borangKeAwam, dapatkanBorang, simpanBorang } from './_lib/borang.js';
import { hantarFailKeStaf, maklumkanStaf, senaraiStaf } from './_lib/staf.js';
import { escHtml, telegramSedia } from './_lib/telegram.js';
import { borangDalaman, JENIS_FAIL, MAKS_FAIL, paparNilai, sahkanJawapan, type PermohonanBorang } from '../src/data/borangDalaman.js';

// Pelajar: hantar borang (POST), semak status (GET ?id=), konfigurasi (GET ?config=1)
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (!storanSedia) return res.status(503).json({ error: 'Sistem borang belum dikonfigurasi (pangkalan data).' });

  try {
    if (req.method === 'GET' && req.query.config) {
      const failAktif = telegramSedia() && (await senaraiStaf()).length > 0;
      return res.status(200).json({ failAktif });
    }

    if (req.method === 'GET') {
      const p = await dapatkanBorang(String(req.query.id || ''));
      if (!p) return res.status(404).json({ error: 'Permohonan tidak dijumpai atau telah tamat tempoh.' });
      return res.status(200).json(borangKeAwam(p));
    }

    if (req.method !== 'POST') return res.status(405).end();
    const b = bacaBadan(req);
    const def = borangDalaman(String(b.borang || ''));
    if (!def) return res.status(400).json({ error: 'Borang tidak sah.' });
    if (def.ditutup) return res.status(403).json({ error: def.ditutup });
    if (b.setuju !== true) return res.status(400).json({ error: 'Sila tandakan pengesahan & persetujuan.' });
    const semak = sahkanJawapan(def, (b.jawapan || {}) as Record<string, unknown>);
    if (!semak.ok) return res.status(400).json({ error: semak.ralat });

    // Lampiran (base64)
    const medanFail = def.medan.find((m) => m.jenis === 'fail');
    const f = b.fail as { nama?: string; jenis?: string; data?: string } | undefined;
    let failBuf: Buffer | null = null;
    if (f?.data) {
      if (!medanFail) return res.status(400).json({ error: 'Borang ini tidak menerima lampiran.' });
      if (!JENIS_FAIL.includes(String(f.jenis))) return res.status(400).json({ error: 'Jenis fail mesti PDF, JPG atau PNG.' });
      failBuf = Buffer.from(String(f.data), 'base64');
      if (failBuf.length > MAKS_FAIL) return res.status(400).json({ error: 'Saiz fail melebihi 3 MB.' });
    } else if (medanFail?.wajib) return res.status(400).json({ error: `Sila lampirkan "${medanFail.label}".` });

    if (!(await bolehHantar(`borang:${ipPeminta(req)}`, 8))) {
      return res.status(429).json({ error: 'Terlalu banyak permohonan. Cuba lagi dalam sejam.' });
    }

    const p: PermohonanBorang = { id: idRawak(), borang: def.id, status: 'MENUNGGU', jawapan: semak.data, dihantar: new Date().toISOString() };

    // Notifikasi staf (tanpa no. KP / telefon)
    const ringkas = def.ringkasan
      .map((id) => {
        const m = def.medan.find((x) => x.id === id);
        return p.jawapan[id] ? `• ${escHtml(m?.label || id)}: ${escHtml(paparNilai(m, p.jawapan[id]))}` : '';
      })
      .filter(Boolean)
      .join('\n');
    const teks = `🆕 <b>Permohonan baharu</b>\n<b>${escHtml(def.tajuk)}</b>\n\n👤 ${escHtml(p.jawapan.nama || '')}\n${ringkas}`;
    const butang = [[{ text: '🔐 Buka Panel Staf', url: `${urlAsas(req)}/#/admin` }]];

    if (failBuf && f) {
      const nama = String(f.nama || 'lampiran').replace(/[^\w.\- ]+/g, '_').slice(0, 80);
      const fileId = await hantarFailKeStaf(failBuf, nama, String(f.jenis), `${teks}\n📎 Lampiran: ${escHtml(nama)}`, butang).catch((e) => {
        console.error('Lampiran gagal', e);
        return null;
      });
      if (!fileId) return res.status(503).json({ error: 'Muat naik lampiran tidak tersedia sekarang. Hantar tanpa lampiran atau cuba lagi.' });
      p.fail = { nama, jenis: String(f.jenis), saiz: failBuf.length, telegramFileId: fileId };
      await simpanBorang(p, true);
    } else {
      await simpanBorang(p, true);
      await maklumkanStaf(teks, butang);
    }
    return res.status(201).json({ id: p.id });
  } catch (e) {
    console.error('Ralat /api/borang:', e);
    return res.status(500).json({ error: 'Ralat pelayan. Cuba lagi.' });
  }
}
