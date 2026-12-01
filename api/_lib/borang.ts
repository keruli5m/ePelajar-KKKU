import { mem, redis } from './storan.js';
import { borangDalaman, type PermohonanBorang, type PermohonanBorangAwam } from '../../src/data/borangDalaman.js';

// Storan permohonan borang dalaman (Redis). Disimpan 1 tahun.
const TTL_SAAT = 365 * 24 * 3600;
const K = {
  item: (id: string) => `borang:item:${id}`,
  senarai: 'borang:senarai',
};
const memZ: { id: string; skor: number }[] = [];

export async function simpanBorang(p: PermohonanBorang, baharu = false) {
  if (!redis) {
    mem.set(K.item(p.id), p);
    if (baharu) memZ.push({ id: p.id, skor: Date.parse(p.dihantar) });
    return;
  }
  await redis.set(K.item(p.id), p, { ex: TTL_SAAT });
  if (baharu) await redis.zadd(K.senarai, { score: Date.parse(p.dihantar), member: p.id });
}

export async function dapatkanBorang(id: string): Promise<PermohonanBorang | null> {
  if (!/^[A-Za-z0-9]{8,32}$/.test(id)) return null;
  if (!redis) return (mem.get(K.item(id)) as PermohonanBorang) ?? null;
  return (await redis.get<PermohonanBorang>(K.item(id))) ?? null;
}

export async function senaraiBorang(had = 300): Promise<PermohonanBorang[]> {
  const ids = !redis
    ? [...memZ].sort((a, b) => b.skor - a.skor).slice(0, had).map((x) => x.id)
    : await redis.zrange<string[]>(K.senarai, 0, had - 1, { rev: true });
  if (!ids.length) return [];
  const item = !redis
    ? ids.map((id) => (mem.get(K.item(id)) as PermohonanBorang) ?? null)
    : await redis.mget<(PermohonanBorang | null)[]>(...ids.map(K.item));
  const hilang = ids.filter((_, i) => !item[i]);
  if (hilang.length && redis) await redis.zrem(K.senarai, ...hilang);
  return item.filter((x): x is PermohonanBorang => Boolean(x));
}

export function borangKeAwam(p: PermohonanBorang): PermohonanBorangAwam {
  const def = borangDalaman(p.borang);
  return {
    id: p.id,
    borang: p.borang,
    status: p.status,
    dihantar: p.dihantar,
    dikemaskini: p.dikemaskini,
    catatan: p.catatan,
    nama: p.jawapan.nama || '',
    adaFail: Boolean(p.fail),
    // Paparan awam: tiada no. KP / telefon
    ringkasan: (def?.medan || [])
      .filter((m) => m.id !== 'nama' && m.jenis !== 'ic' && m.jenis !== 'telefon' && m.jenis !== 'fail' && p.jawapan[m.id])
      .map((m) => ({ label: m.label, nilai: p.jawapan[m.id] })),
  };
}

export async function padamBorang(id: string) {
  if (!redis) {
    mem.delete(K.item(id));
    const i = memZ.findIndex((x) => x.id === id);
    if (i >= 0) memZ.splice(i, 1);
    return;
  }
  await redis.del(K.item(id));
  await redis.zrem(K.senarai, id);
}
