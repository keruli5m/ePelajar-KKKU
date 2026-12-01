import { randomBytes } from 'node:crypto';
import { mem, redis } from './storan.js';
import { telegramSedia, tg } from './telegram.js';

// Staf HEP yang menerima notifikasi Telegram (chat peribadi dengan bot).
const K = { staf: 'tg:staf', kod: (k: string) => `tg:kod:${k}` };

export interface StafTg {
  chatId: number;
  nama: string;
  sejak: string;
}

export async function senaraiStaf(): Promise<StafTg[]> {
  if (!redis) return [...((mem.get(K.staf) as Map<string, StafTg>) ?? new Map()).values()];
  const h = await redis.hgetall<Record<string, StafTg>>(K.staf);
  return h ? Object.values(h) : [];
}

export async function tambahStaf(s: StafTg) {
  if (!redis) {
    const m = (mem.get(K.staf) as Map<string, StafTg>) ?? new Map();
    m.set(String(s.chatId), s);
    mem.set(K.staf, m);
    return;
  }
  await redis.hset(K.staf, { [String(s.chatId)]: s });
}

export async function buangStaf(chatId: number) {
  if (!redis) {
    ((mem.get(K.staf) as Map<string, StafTg>) ?? new Map()).delete(String(chatId));
    return;
  }
  await redis.hdel(K.staf, String(chatId));
}

// Kod sekali guna (15 minit) untuk pautan t.me/<bot>?start=staf_<kod>
export async function janaKodDaftar(nama: string) {
  const kod = randomBytes(12).toString('hex');
  if (!redis) mem.set(K.kod(kod), nama);
  else await redis.set(K.kod(kod), nama, { ex: 15 * 60 });
  return kod;
}

export async function tebusKod(kod: string): Promise<string | null> {
  if (!/^[a-f0-9]{24}$/.test(kod)) return null;
  if (!redis) {
    const n = (mem.get(K.kod(kod)) as string) ?? null;
    mem.delete(K.kod(kod));
    return n;
  }
  const n = await redis.get<string>(K.kod(kod));
  if (n) await redis.del(K.kod(kod));
  return n;
}

type Butang = { text: string; url: string }[][];

// Hantar notifikasi kepada semua staf berdaftar (gagal senyap)
export async function maklumkanStaf(teksHtml: string, butang?: Butang) {
  if (!telegramSedia()) return;
  const staf = await senaraiStaf().catch(() => []);
  await Promise.all(
    staf.map((s) =>
      tg('sendMessage', {
        chat_id: s.chatId,
        text: teksHtml,
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
        ...(butang ? { reply_markup: { inline_keyboard: butang } } : {}),
      }).catch((e) => console.error('Notifikasi staf gagal', s.chatId, (e as Error).message)),
    ),
  );
}

const asasApi = () => `${process.env.TELEGRAM_API_BASE || 'https://api.telegram.org'}`;

// Simpan lampiran pelajar sebagai dokumen Telegram dalam chat staf; pulangkan file_id.
export async function hantarFailKeStaf(fail: Buffer, nama: string, jenis: string, kapsyenHtml: string, butang?: Butang): Promise<string | null> {
  if (!telegramSedia()) return null;
  const staf = await senaraiStaf();
  if (!staf.length) return null;
  const [pertama, ...lain] = staf;
  const fd = new FormData();
  fd.set('chat_id', String(pertama.chatId));
  fd.set('caption', kapsyenHtml.slice(0, 1000));
  fd.set('parse_mode', 'HTML');
  if (butang) fd.set('reply_markup', JSON.stringify({ inline_keyboard: butang }));
  fd.set('document', new Blob([new Uint8Array(fail)], { type: jenis }), nama);
  const r = await fetch(`${asasApi()}/bot${process.env.TELEGRAM_BOT_TOKEN}/sendDocument`, { method: 'POST', body: fd });
  const d = (await r.json().catch(() => ({}))) as { ok?: boolean; result?: { document?: { file_id: string } }; description?: string };
  if (!d.ok || !d.result?.document) throw new Error(d.description || 'Muat naik fail ke Telegram gagal');
  const fileId = d.result.document.file_id;
  await Promise.all(
    lain.map((s) =>
      tg('sendDocument', { chat_id: s.chatId, document: fileId, caption: kapsyenHtml.slice(0, 1000), parse_mode: 'HTML', ...(butang ? { reply_markup: { inline_keyboard: butang } } : {}) }).catch(() => {}),
    ),
  );
  return fileId;
}

// Muat turun fail daripada Telegram (untuk paparan admin)
export async function ambilFailTelegram(fileId: string): Promise<Response> {
  const f = await tg<{ file_path: string }>('getFile', { file_id: fileId });
  return fetch(`${asasApi()}/file/bot${process.env.TELEGRAM_BOT_TOKEN}/${f.file_path}`);
}
