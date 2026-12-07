import type { VercelRequest, VercelResponse } from '@vercel/node';
import { adminDikonfigurasi, ipPeminta, janaToken, sahkanToken, semakKataLaluan } from './_lib/auth.js';
import { bolehHantar, dapatkan, nomborSeterusnya, padam, senarai, simpan, storanSedia } from './_lib/storan.js';
import { bacaBadan, urlSemak } from './_lib/umum.js';
import { janaPdfSurat } from './_lib/pdf-surat.js';
import { sahkanButiran } from '../src/data/surat.js';
import { sahkanHebahan, type ItemHebahan } from '../src/data/hebahan.js';
import { dapatkanHebahan, padamHebahan, senaraiHebahan, simpanHebahan } from './_lib/hebahan.js';
import { idRawak } from './_lib/auth.js';
import { urlAsas } from './_lib/umum.js';
import { dapatkanBorang, padamBorang, senaraiBorang, simpanBorang } from './_lib/borang.js';
import { ambilFailTelegram, buangStaf, janaKodDaftar, maklumkanStaf, senaraiStaf } from './_lib/staf.js';
import { BORANG_DALAMAN, type StatusBorang } from '../src/data/borangDalaman.js';
import { statistikPenuh } from './_lib/statistik.js';
import { alamatPengirim, emelSedia, emelSuratLulus, emelSuratTolak, hantarEmel } from './_lib/emel.js';
import { CHANNEL, hantarKeChannel, kemaskiniDiChannel, padamDiChannel, rahsiaWebhook, telegramSedia, tg } from './_lib/telegram.js';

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
      return res.status(200).json({ senarai: await senarai(), awalanRuj: AWALAN_RUJ, emel: { sedia: emelSedia(), dari: alamatPengirim() } });
    }

    if (aksi === 'emel-uji' && req.method === 'POST') {
      if (!emelSedia()) return res.status(400).json({ error: 'Emel belum dikonfigurasi di Vercel (EMEL_PENGIRIM / EMEL_APP_PASSWORD).' });
      try {
        await hantarEmel({
          kepada: alamatPengirim(),
          subjek: 'Ujian emel portal ePelajar KKKULIM',
          html: '<p>✅ Sambungan emel portal ePelajar KKKULIM berfungsi. Surat pengesahan pelajar akan dihantar dari alamat ini.</p>',
          teks: 'Sambungan emel portal ePelajar KKKULIM berfungsi.',
        });
        return res.status(200).json({ ok: true });
      } catch (e) {
        return res.status(400).json({ error: `Gagal: ${(e as Error).message}` });
      }
    }

    if (aksi === 'statistik' && req.method === 'GET') {
      const skop = req.query.skop === 'jumlah' ? 'jumlah' : 'bulan';
      const [pengunjung, surat, borang, hebahan, staf] = await Promise.all([
        statistikPenuh(Number(req.query.hari) || 30, skop),
        senarai(1000),
        senaraiBorang(1000),
        senaraiHebahan(200),
        senaraiStaf(),
      ]);
      const kiraStatus = <T extends { status: string }>(xs: T[]) =>
        xs.reduce<Record<string, number>>((a, x) => ((a[x.status] = (a[x.status] ?? 0) + 1), a), {});
      const ikutBorang = BORANG_DALAMAN.map((d) => {
        const xs = borang.filter((x) => x.borang === d.id);
        return { id: d.id, tajuk: d.tajuk, jumlah: xs.length, status: kiraStatus(xs) };
      });
      return res.status(200).json({
        pengunjung,
        permohonan: {
          surat: { jumlah: surat.length, status: kiraStatus(surat) },
          borang: { jumlah: borang.length, status: kiraStatus(borang), ikutBorang },
        },
        hebahan: hebahan.length,
        staf: staf.length,
      });
    }

    // ---------------- Hebahan & aktiviti
    if (aksi.startsWith('hebahan')) return await urusHebahan(aksi, req, res, staf.nama);
    if (aksi.startsWith('telegram')) return await urusTelegram(aksi, req, res);
    if (aksi.startsWith('borang') || aksi.startsWith('staf')) return await urusBorang(aksi, req, res, staf.nama);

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

    if (aksi === 'padam') {
      await padam(p.id);
      return res.status(200).json({ ok: true });
    }

    if (aksi === 'kemaskini') {
      if (p.status === 'LULUS') return res.status(409).json({ error: 'Surat yang telah diluluskan tidak boleh diubah.' });
      const semak = sahkanButiran({ ...p, ...(b.butiran as object) });
      if (!semak.ok) return res.status(400).json({ error: semak.ralat });
      Object.assign(p, semak.data);
      await simpan(p);
      return res.status(200).json(p);
    }

    // Hantar surat PDF (atau notis tolak) ke emel pelajar; rekod keputusan dalam permohonan
    const pautanStatus = `${urlAsas(req)}/#/surat/${p.id}`;
    const emelkan = async (): Promise<string> => {
      if (!p.emel) return 'Permohonan ini tiada alamat emel — sila isi emel pelajar dahulu.';
      if (!emelSedia()) return 'Emel belum dikonfigurasi di Vercel (EMEL_PENGIRIM / EMEL_APP_PASSWORD).';
      try {
        if (p.status === 'LULUS') await emelSuratLulus(p, await janaPdfSurat(p, urlSemak(req, p.id)), pautanStatus);
        else if (p.status === 'DITOLAK') await emelSuratTolak(p, pautanStatus);
        else return 'Permohonan belum diproses.';
        p.emelDihantar = new Date().toISOString();
        p.emelRalat = undefined;
        return '';
      } catch (e) {
        console.error('Emel gagal', e);
        p.emelRalat = (e as Error).message.slice(0, 200);
        return `Emel gagal dihantar: ${p.emelRalat}`;
      }
    };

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
      const amaranEmel = b.hantarEmel ? await emelkan() : '';
      if (b.hantarEmel) await simpan(p);
      return res.status(200).json({ ...p, amaranEmel });
    }

    if (aksi === 'tolak') {
      if (p.status === 'LULUS') return res.status(409).json({ error: 'Surat telah diluluskan.' });
      const sebab = String(b.sebab || '').trim().slice(0, 300);
      if (sebab.length < 3) return res.status(400).json({ error: 'Sila nyatakan sebab.' });
      Object.assign(p, { status: 'DITOLAK', sebabTolak: sebab, diproses: new Date().toISOString(), diprosesOleh: staf.nama });
      const amaranEmel = b.hantarEmel ? await emelkan() : '';
      await simpan(p);
      return res.status(200).json({ ...p, amaranEmel });
    }

    if (aksi === 'emel-semula') {
      const amaranEmel = await emelkan();
      await simpan(p);
      if (amaranEmel) return res.status(400).json({ error: amaranEmel });
      return res.status(200).json(p);
    }

    return res.status(400).json({ error: 'Aksi tidak sah.' });
  } catch (e) {
    console.error('Ralat /api/admin:', e);
    return res.status(500).json({ error: 'Ralat pelayan.' });
  }
}

// ============================================================ Hebahan
async function urusHebahan(aksi: string, req: VercelRequest, res: VercelResponse, staf: string) {
  if (aksi === 'hebahan-senarai') return res.status(200).json({ senarai: await senaraiHebahan(100) });
  if (req.method !== 'POST') return res.status(405).end();
  const b = bacaBadan(req);
  const urlPortal = `${urlAsas(req)}/#/aktiviti`;

  if (aksi === 'hebahan-simpan') {
    const semak = sahkanHebahan((b.data || {}) as object);
    if (!semak.ok) return res.status(400).json({ error: semak.ralat });
    const sekarang = new Date().toISOString();
    let h: ItemHebahan;
    const sedia = b.id ? await dapatkanHebahan(String(b.id)) : null;
    if (b.id && !sedia) return res.status(404).json({ error: 'Hebahan tidak dijumpai.' });
    if (sedia) {
      h = { ...sedia, ...semak.data, dikemaskini: sekarang, oleh: staf };
      await simpanHebahan(h);
    } else {
      h = { ...semak.data, id: idRawak(), dicipta: sekarang, oleh: staf };
      await simpanHebahan(h, true);
    }
    // Telegram: kemas kini mesej sedia ada, atau hantar baharu jika diminta
    let amaran = '';
    if (telegramSedia() && CHANNEL()) {
      try {
        if (h.telegram?.mesejId) await kemaskiniDiChannel(h, urlPortal);
        else if (b.telegram === true) {
          const mesejId = await hantarKeChannel(h, urlPortal);
          h.telegram = { mesejId, dihantar: new Date().toISOString() };
          await simpanHebahan(h);
        }
      } catch (e) {
        amaran = `Disimpan, tetapi notifikasi Telegram gagal: ${(e as Error).message}`;
        h.telegram = { ...(h.telegram || {}), ralat: (e as Error).message };
        await simpanHebahan(h);
      }
    } else if (b.telegram === true) amaran = 'Disimpan. Telegram belum disambung, jadi tiada notifikasi dihantar.';
    return res.status(200).json({ hebahan: h, amaran });
  }

  const h = await dapatkanHebahan(String(b.id || ''));
  if (!h) return res.status(404).json({ error: 'Hebahan tidak dijumpai.' });

  if (aksi === 'hebahan-padam') {
    if (telegramSedia() && CHANNEL() && b.padamTelegram !== false) await padamDiChannel(h.telegram?.mesejId);
    await padamHebahan(h.id);
    return res.status(200).json({ ok: true });
  }
  return res.status(400).json({ error: 'Aksi tidak sah.' });
}

// ============================================================ Telegram
async function urusTelegram(aksi: string, req: VercelRequest, res: VercelResponse) {
  if (!telegramSedia()) return res.status(200).json({ sedia: false, mesej: 'TELEGRAM_BOT_TOKEN belum ditetapkan di Vercel.' });
  const webhookUrl = `${urlAsas(req)}/api/telegram`;

  if (aksi === 'telegram-status') {
    const status: Record<string, unknown> = { sedia: true, channel: CHANNEL() || null, webhookDijangka: webhookUrl };
    try {
      status.bot = await tg<{ id: number; username: string; first_name: string }>('getMe');
    } catch (e) {
      return res.status(200).json({ ...status, ralat: `Token tidak sah: ${(e as Error).message}` });
    }
    try {
      const w = await tg<{ url: string; last_error_message?: string; pending_update_count?: number }>('getWebhookInfo');
      status.webhook = w;
    } catch {
      /* abaikan */
    }
    if (CHANNEL()) {
      try {
        const c = await tg<{ title: string }>('getChat', { chat_id: CHANNEL() });
        const ahli = await tg<number>('getChatMemberCount', { chat_id: CHANNEL() }).catch(() => null);
        const botId = (status.bot as { id: number }).id;
        const saya = await tg<{ status: string; can_post_messages?: boolean }>('getChatMember', { chat_id: CHANNEL(), user_id: botId });
        status.channelInfo = { tajuk: c.title, ahli, statusBot: saya.status, bolehPost: saya.status === 'creator' || saya.can_post_messages === true };
      } catch (e) {
        status.channelRalat = (e as Error).message;
      }
    }
    return res.status(200).json(status);
  }

  if (aksi === 'telegram-sambung' && req.method === 'POST') {
    await tg('setWebhook', {
      url: webhookUrl,
      secret_token: rahsiaWebhook(),
      allowed_updates: ['message'],
      drop_pending_updates: true,
    });
    await tg('setMyCommands', {
      commands: [
        { command: 'hebahan', description: 'Hebahan terkini HEP' },
        { command: 'bantuan', description: 'Cara menggunakan bot' },
      ],
    });
    await tg('setMyDescription', {
      description: 'Pembantu maya rasmi portal ePelajar Kolej Komuniti Kulim. Tanya tentang borang, surat pengesahan, takwim, jadual kelas & hebahan HEP.',
    }).catch(() => {});
    return res.status(200).json({ ok: true, webhook: webhookUrl });
  }

  // Kemas kini semua post hebahan sedia ada di channel (format terkini) — tiada notifikasi baharu
  if (aksi === 'telegram-segerak' && req.method === 'POST') {
    const urlPortal = `${urlAsas(req)}/#/aktiviti`;
    const xs = (await senaraiHebahan(200)).filter((h) => h.telegram?.mesejId);
    let berjaya = 0;
    const gagal: string[] = [];
    for (const h of xs) {
      try {
        await kemaskiniDiChannel(h, urlPortal);
        berjaya++;
      } catch (e) {
        gagal.push(`${h.tajuk}: ${(e as Error).message}`);
      }
    }
    return res.status(200).json({ ok: true, berjaya, jumlah: xs.length, gagal });
  }

  if (aksi === 'telegram-uji' && req.method === 'POST') {
    if (!CHANNEL()) return res.status(400).json({ error: 'TELEGRAM_CHANNEL belum ditetapkan.' });
    const m = await tg<{ message_id: number }>('sendMessage', { chat_id: CHANNEL(), text: '✅ Ujian sambungan daripada portal ePelajar KKKULIM. Mesej ini akan dipadam.' });
    await new Promise((r) => setTimeout(r, 1500));
    await padamDiChannel(m.message_id);
    return res.status(200).json({ ok: true });
  }
  return res.status(400).json({ error: 'Aksi tidak sah.' });
}

// ============================================================ Borang dalaman & staf Telegram
async function urusBorang(aksi: string, req: VercelRequest, res: VercelResponse, staf: string) {
  if (aksi === 'borang-senarai') return res.status(200).json({ senarai: await senaraiBorang() });

  if (aksi === 'borang-fail') {
    const p = await dapatkanBorang(String(req.query.id || ''));
    if (!p?.fail) return res.status(404).json({ error: 'Tiada lampiran.' });
    const r = await ambilFailTelegram(p.fail.telegramFileId);
    if (!r.ok) return res.status(502).json({ error: 'Gagal memuat turun lampiran.' });
    res.setHeader('Content-Type', p.fail.jenis);
    res.setHeader('Content-Disposition', `inline; filename="${p.fail.nama.replace(/"/g, '')}"`);
    return res.status(200).send(Buffer.from(await r.arrayBuffer()));
  }

  if (aksi === 'staf-senarai') {
    const senarai = await senaraiStaf();
    let bot = '';
    try {
      bot = telegramSedia() ? (await tg<{ username: string }>('getMe')).username : '';
    } catch {
      /* abaikan */
    }
    return res.status(200).json({ senarai, bot });
  }

  if (req.method !== 'POST') return res.status(405).end();
  const b = bacaBadan(req);

  if (aksi === 'borang-kemaskini') {
    const p = await dapatkanBorang(String(b.id || ''));
    if (!p) return res.status(404).json({ error: 'Permohonan tidak dijumpai.' });
    const status = String(b.status || p.status) as StatusBorang;
    if (!['MENUNGGU', 'DILULUSKAN', 'DITOLAK', 'SELESAI'].includes(status)) return res.status(400).json({ error: 'Status tidak sah.' });
    const catatan = String(b.catatan ?? p.catatan ?? '').trim().slice(0, 500);
    if (status === 'DITOLAK' && catatan.length < 3) return res.status(400).json({ error: 'Sila nyatakan sebab dalam catatan.' });
    Object.assign(p, { status, catatan: catatan || undefined, dikemaskini: new Date().toISOString(), oleh: staf });
    await simpanBorang(p);
    return res.status(200).json(p);
  }

  if (aksi === 'borang-padam') {
    const p = await dapatkanBorang(String(b.id || ''));
    if (!p) return res.status(404).json({ error: 'Permohonan tidak dijumpai.' });
    await padamBorang(p.id);
    return res.status(200).json({ ok: true });
  }

  if (aksi === 'staf-kod') {
    if (!telegramSedia()) return res.status(400).json({ error: 'Telegram belum disambung.' });
    const nama = String(b.nama || staf).trim().slice(0, 60) || staf;
    const kod = await janaKodDaftar(nama);
    const bot = (await tg<{ username: string }>('getMe')).username;
    return res.status(200).json({ pautan: `https://t.me/${bot}?start=staf_${kod}`, tamat: 15 });
  }

  if (aksi === 'staf-uji') {
    const n = (await senaraiStaf()).length;
    if (!n) return res.status(400).json({ error: 'Belum ada staf berdaftar.' });
    await maklumkanStaf(`🔔 <b>Ujian notifikasi</b>\nJika anda menerima mesej ini dengan bunyi, notifikasi permohonan berfungsi dengan baik.\n\n<i>Dihantar oleh ${staf.replace(/[<>&]/g, '')}</i>`);
    return res.status(200).json({ ok: true, dihantar: n });
  }

  if (aksi === 'staf-buang') {
    await buangStaf(Number(b.chatId));
    return res.status(200).json({ ok: true });
  }
  return res.status(400).json({ error: 'Aksi tidak sah.' });
}
