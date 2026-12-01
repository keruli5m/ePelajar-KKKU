import { mem, redis } from './storan.js';
import type { ItemHebahan } from '../../src/data/hebahan.js';

// Storan hebahan/aktiviti (Redis). Disimpan 2 tahun.
const TTL_SAAT = 2 * 365 * 24 * 3600;
const K = {
  item: (id: string) => `hebahan:item:${id}`,
  senarai: 'hebahan:senarai',
};
const memZ: { id: string; skor: number }[] = [];

export async function simpanHebahan(h: ItemHebahan, baharu = false) {
  if (!redis) {
    mem.set(K.item(h.id), h);
    if (baharu) memZ.push({ id: h.id, skor: Date.parse(h.dicipta) });
    return;
  }
  await redis.set(K.item(h.id), h, { ex: TTL_SAAT });
  if (baharu) await redis.zadd(K.senarai, { score: Date.parse(h.dicipta), member: h.id });
}

export async function dapatkanHebahan(id: string): Promise<ItemHebahan | null> {
  if (!/^[A-Za-z0-9]{8,32}$/.test(id)) return null;
  if (!redis) return (mem.get(K.item(id)) as ItemHebahan) ?? null;
  return (await redis.get<ItemHebahan>(K.item(id))) ?? null;
}

export async function padamHebahan(id: string) {
  if (!redis) {
    mem.delete(K.item(id));
    const i = memZ.findIndex((x) => x.id === id);
    if (i >= 0) memZ.splice(i, 1);
    return;
  }
  await redis.del(K.item(id));
  await redis.zrem(K.senarai, id);
}

export async function senaraiHebahan(had = 50): Promise<ItemHebahan[]> {
  const ids = !redis
    ? [...memZ].sort((a, b) => b.skor - a.skor).slice(0, had).map((x) => x.id)
    : await redis.zrange<string[]>(K.senarai, 0, had - 1, { rev: true });
  if (!ids.length) return [];
  const item = !redis
    ? ids.map((id) => (mem.get(K.item(id)) as ItemHebahan) ?? null)
    : await redis.mget<(ItemHebahan | null)[]>(...ids.map(K.item));
  return item.filter((x): x is ItemHebahan => Boolean(x));
}
