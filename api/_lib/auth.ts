import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { VercelRequest } from '@vercel/node';

// Log masuk staf HEP: satu kata laluan (ADMIN_PASSWORD) → token bertandatangan HMAC, sah 12 jam.

const RAHSIA = () => process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || '';
const TEMPOH_MS = 12 * 3600 * 1000;

const tandatangan = (data: string) => createHmac('sha256', RAHSIA()).update(data).digest('base64url');

const sama = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export const adminDikonfigurasi = () => Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8);

export function semakKataLaluan(kata: string) {
  const sebenar = process.env.ADMIN_PASSWORD || '';
  if (!adminDikonfigurasi()) return false;
  // bandingkan hash supaya panjang tidak bocor
  return sama(tandatangan(`pw:${kata}`), tandatangan(`pw:${sebenar}`));
}

export function janaToken(nama: string) {
  const muatan = Buffer.from(JSON.stringify({ n: nama.slice(0, 60), e: Date.now() + TEMPOH_MS, r: randomBytes(6).toString('hex') })).toString('base64url');
  return `${muatan}.${tandatangan(muatan)}`;
}

export function sahkanToken(req: VercelRequest): { nama: string } | null {
  if (!adminDikonfigurasi()) return null;
  const h = String(req.headers.authorization || '');
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  const [muatan, sig] = token.split('.');
  if (!muatan || !sig || !sama(sig, tandatangan(muatan))) return null;
  try {
    const d = JSON.parse(Buffer.from(muatan, 'base64url').toString());
    if (typeof d.e !== 'number' || d.e < Date.now()) return null;
    return { nama: String(d.n || 'Staf HEP') };
  } catch {
    return null;
  }
}

export const idRawak = () => randomBytes(9).toString('base64url').replace(/[^A-Za-z0-9]/g, '').padEnd(12, 'x').slice(0, 12);

export function ipPeminta(req: VercelRequest) {
  const f = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return f || req.socket?.remoteAddress || 'tiada';
}
