import type { VercelRequest, VercelResponse } from '@vercel/node';
import { escHtml, mdKeHtml, pautanChannel, rahsiaWebhook, telegramSedia, tg } from './_lib/telegram.js';
import { geminiSedia, jawab } from './_lib/pembantu.js';
import { senaraiHebahan } from './_lib/hebahan.js';
import { bolehHantar } from './_lib/storan.js';
import { urlAsas } from './_lib/umum.js';

// Webhook bot Telegram: soal jawab pelajar menggunakan Pembantu ePelajar (Gemini).
interface Kemaskini {
  message?: { chat: { id: number; type: string }; text?: string; from?: { first_name?: string } };
}

const balas = (chat: number, text: string, butang?: { text: string; url: string }[][]) =>
  tg('sendMessage', {
    chat_id: chat,
    text,
    parse_mode: 'HTML',
    link_preview_options: { is_disabled: true },
    ...(butang ? { reply_markup: { inline_keyboard: butang } } : {}),
  });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST' || !telegramSedia()) return res.status(404).end();
  if (req.headers['x-telegram-bot-api-secret-token'] !== rahsiaWebhook()) return res.status(401).end();

  const u = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body) as Kemaskini;
  const m = u.message;
  // Hanya sembang peribadi; abaikan kumpulan/channel
  if (!m?.text || m.chat.type !== 'private') return res.status(200).json({ ok: true });

  const chat = m.chat.id;
  const teks = m.text.trim();
  const portal = urlAsas(req);
  const channel = pautanChannel();
  const butangAsas = [
    [{ text: '🌐 Buka Portal ePelajar', url: portal }],
    ...(channel ? [[{ text: '📢 Sertai Channel Hebahan', url: channel }]] : []),
  ];

  try {
    if (teks.startsWith('/start') || teks.startsWith('/bantuan') || teks.startsWith('/help')) {
      await balas(
        chat,
        `Assalamualaikum ${escHtml(m.from?.first_name || '')}! 👋\n\nSaya <b>Pembantu ePelajar KKKULIM</b>. Tanya saya tentang borang, surat pengesahan, takwim, jadual kelas atau pegawai yang perlu dihubungi.\n\n<b>Arahan:</b>\n/hebahan — 5 hebahan terkini\n/bantuan — paparan ini${channel ? '\n\nSertai channel untuk notifikasi setiap kali ada hebahan baharu.' : ''}`,
        butangAsas,
      );
    } else if (teks.startsWith('/hebahan')) {
      const xs = (await senaraiHebahan(5)).slice(0, 5);
      const isi = xs.length
        ? xs.map((h) => `• <b>${escHtml(h.tajuk)}</b>\n   🗓 ${escHtml(h.tarikh)}${h.lokasi ? ` · 📍 ${escHtml(h.lokasi)}` : ''}`).join('\n\n')
        : 'Tiada hebahan buat masa ini.';
      await balas(chat, `📢 <b>Hebahan terkini</b>\n\n${isi}`, [[{ text: 'Lihat semua di portal', url: `${portal}/#/aktiviti` }]]);
    } else if (!geminiSedia()) {
      await balas(chat, 'Maaf, pembantu AI belum diaktifkan. Sila hubungi HEP melalui portal.', butangAsas);
    } else if (!(await bolehHantar(`tg:${chat}`, 30))) {
      await balas(chat, 'Anda telah bertanya terlalu banyak soalan dalam sejam. Cuba lagi sebentar lagi 🙏');
    } else {
      await tg('sendChatAction', { chat_id: chat, action: 'typing' }).catch(() => {});
      const jawapan = await jawab(
        [{ role: 'user', text: teks.slice(0, 1000) }],
        `\n\nANDA SEDANG MENJAWAB DI TELEGRAM. Jawab ringkas (maksimum ~150 patah perkataan). Portal: ${portal}.${channel ? ` Channel hebahan: ${channel}.` : ''}`,
      );
      await balas(chat, mdKeHtml(jawapan).slice(0, 4000));
    }
  } catch (e) {
    console.error('Ralat bot Telegram:', e);
    await balas(chat, 'Maaf, berlaku ralat. Cuba lagi sebentar lagi.').catch(() => {});
  }
  // Sentiasa 200 supaya Telegram tidak mengulang kemaskini
  return res.status(200).json({ ok: true });
}
