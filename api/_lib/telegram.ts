import { createHash } from 'node:crypto';
import type { ItemHebahan } from '../../src/data/hebahan.js';

// Integrasi Telegram Bot API.
// TELEGRAM_BOT_TOKEN  — token daripada @BotFather (Secret)
// TELEGRAM_CHANNEL    — @username channel atau ID (-100...) untuk notifikasi hebahan

const TOKEN = () => process.env.TELEGRAM_BOT_TOKEN || '';
export const CHANNEL = () => (process.env.TELEGRAM_CHANNEL || '').trim();
export const telegramSedia = () => Boolean(TOKEN());

// Rahsia webhook diterbitkan daripada token supaya tiada pembolehubah tambahan
export const rahsiaWebhook = () => createHash('sha256').update(`webhook:${TOKEN()}`).digest('hex').slice(0, 48);

// Ujian tempatan: TELEGRAM_API_BASE boleh menunjuk ke pelayan tiruan
const asas = () => `${process.env.TELEGRAM_API_BASE || 'https://api.telegram.org'}/bot${TOKEN()}`;

export async function tg<T = unknown>(kaedah: string, badan: Record<string, unknown> = {}): Promise<T> {
  const r = await fetch(`${asas()}/${kaedah}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(badan),
  });
  const d = (await r.json().catch(() => ({}))) as { ok?: boolean; result?: T; description?: string };
  if (!d.ok) throw new Error(d.description || `Telegram ${kaedah} gagal (${r.status})`);
  return d.result as T;
}

export const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Tukar markdown ringkas (**tebal**, senarai "- ") daripada Gemini kepada HTML Telegram
export const mdKeHtml = (s: string) =>
  escHtml(s)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/^\s*[-*]\s+/gm, '• ');

export function teksHebahan(h: ItemHebahan, urlPortal: string, bot?: string) {
  const baris = [
    `📢 <b>${escHtml(h.tajuk)}</b>`,
    `<i>${escHtml(h.kategori)}</i>`,
    '',
    `🗓 ${escHtml(h.tarikh)}`,
    h.masa ? `🕘 ${escHtml(h.masa)}` : '',
    h.lokasi ? `📍 ${escHtml(h.lokasi)}` : '',
    h.kandungan ? `\n${escHtml(h.kandungan)}` : '',
    '',
    `🔗 <a href="${escHtml(urlPortal)}">Lihat di portal ePelajar</a>`,
    bot ? `💬 Ada soalan? Tanya bot 24/7 👉 @${escHtml(bot)}` : '',
  ];
  return baris.filter((b, i, a) => !(b === '' && a[i - 1] === '')).join('\n').trim().slice(0, 4000);
}

export async function hantarKeChannel(h: ItemHebahan, urlPortal: string): Promise<number> {
  const m = await tg<{ message_id: number }>('sendMessage', {
    chat_id: CHANNEL(),
    text: teksHebahan(h, urlPortal, await usernameBotIni()),
    parse_mode: 'HTML',
    link_preview_options: { is_disabled: true },
  });
  return m.message_id;
}

export async function kemaskiniDiChannel(h: ItemHebahan, urlPortal: string) {
  if (!h.telegram?.mesejId) return;
  try {
    await tg('editMessageText', {
      chat_id: CHANNEL(),
      message_id: h.telegram.mesejId,
      text: teksHebahan(h, urlPortal, await usernameBotIni()),
      parse_mode: 'HTML',
      link_preview_options: { is_disabled: true },
    });
  } catch (e) {
    if (!String((e as Error).message).includes('not modified')) throw e;
  }
}

export async function padamDiChannel(mesejId?: number) {
  if (!mesejId) return;
  await tg('deleteMessage', { chat_id: CHANNEL(), message_id: mesejId }).catch(() => {});
}

export const pautanChannel = () => {
  const c = CHANNEL();
  return c.startsWith('@') ? `https://t.me/${c.slice(1)}` : undefined;
};

// Pautan awam untuk portal (bot & channel). Username bot dicache dalam memori fungsi.
let usernameBot: string | null = null;
export async function usernameBotIni(): Promise<string> {
  if (!telegramSedia()) return '';
  if (usernameBot === null) {
    try {
      usernameBot = (await tg<{ username: string }>('getMe')).username;
    } catch {
      return '';
    }
  }
  return usernameBot;
}
export async function infoTelegram(): Promise<{ channel?: string; bot?: string }> {
  if (!telegramSedia()) return {};
  await usernameBotIni();
  return { channel: pautanChannel(), bot: usernameBot ? `https://t.me/${usernameBot}` : undefined };
}
