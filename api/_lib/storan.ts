import { Redis } from '@upstash/redis';
import type { Permohonan } from '../../src/data/surat.js';

// Storan permohonan surat. Menggunakan Upstash Redis (Vercel Marketplace).
// Pembolehubah: KV_REST_API_URL/KV_REST_API_TOKEN (Vercel) atau UPSTASH_REDIS_REST_URL/TOKEN.
// Tanpa konfigurasi (pembangunan tempatan), storan dalam memori digunakan.

const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const storanSedia = Boolean(URL && TOKEN) || process.env.NODE_ENV !== 'production';

export const redis = URL && TOKEN ? new Redis({ url: URL, token: TOKEN }) : null;

// Simpan 1 tahun, kemudian dipadam automatik (data peribadi)
const TTL_SAAT = 365 * 24 * 3600;

const K = {
  item: (id: string) => `surat:item:${id}`,
  senarai: 'surat:senarai',
  kaunter: 'surat:kaunter',
  had: (ip: string) => `surat:had:${ip}`,
};

// ---- sandaran memori (dev sahaja)
export const mem = new Map<string, unknown>();
const memZ: { id: string; skor: number }[] = [];

export async function simpan(p: Permohonan, baharu = false) {
  if (!redis) {
    mem.set(K.item(p.id), p);
    if (baharu) memZ.push({ id: p.id, skor: Date.parse(p.dihantar) });
    return;
  }
  await redis.set(K.item(p.id), p, { ex: TTL_SAAT });
  if (baharu) await redis.zadd(K.senarai, { score: Date.parse(p.dihantar), member: p.id });
}

export async function dapatkan(id: string): Promise<Permohonan | null> {
  if (!/^[A-Za-z0-9]{8,32}$/.test(id)) return null;
  if (!redis) return (mem.get(K.item(id)) as Permohonan) ?? null;
  return (await redis.get<Permohonan>(K.item(id))) ?? null;
}

export async function senarai(had = 300): Promise<Permohonan[]> {
  let ids: string[];
  if (!redis) {
    ids = [...memZ].sort((a, b) => b.skor - a.skor).slice(0, had).map((x) => x.id);
  } else {
    ids = await redis.zrange<string[]>(K.senarai, 0, had - 1, { rev: true });
  }
  if (!ids.length) return [];
  let item: (Permohonan | null)[];
  if (!redis) item = ids.map((id) => (mem.get(K.item(id)) as Permohonan) ?? null);
  else item = await redis.mget<(Permohonan | null)[]>(...ids.map(K.item));
  // Buang rujukan kepada item yang telah tamat tempoh
  const hilang = ids.filter((_, i) => !item[i]);
  if (hilang.length && redis) await redis.zrem(K.senarai, ...hilang);
  return item.filter((x): x is Permohonan => Boolean(x));
}

// Nombor rujukan berjujukan: (mula), (mula+1), ...
export async function nomborSeterusnya(mula: number): Promise<number> {
  if (!redis) {
    const n = ((mem.get(K.kaunter) as number) ?? mula - 1) + 1;
    mem.set(K.kaunter, n);
    return n;
  }
  await redis.set(K.kaunter, mula - 1, { nx: true });
  return redis.incr(K.kaunter);
}

// Had kadar ringkas: maksimum `maks` permohonan sejam bagi setiap IP
export async function bolehHantar(ip: string, maks = 5): Promise<boolean> {
  if (!redis) return true;
  const n = await redis.incr(K.had(ip));
  if (n === 1) await redis.expire(K.had(ip), 3600);
  return n <= maks;
}

export async function padam(id: string) {
  if (!redis) {
    mem.delete(K.item(id));
    const i = memZ.findIndex((x) => x.id === id);
    if (i >= 0) memZ.splice(i, 1);
    return;
  }
  await redis.del(K.item(id));
  await redis.zrem(K.senarai, id);
}
