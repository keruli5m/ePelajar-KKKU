import type { VercelRequest } from '@vercel/node';

export const bacaBadan = (req: VercelRequest): Record<string, unknown> => {
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body || '{}');
    } catch {
      return {};
    }
  }
  return (req.body as Record<string, unknown>) || {};
};

// URL asas portal untuk kod QR (tetapkan SITE_URL di Vercel untuk domain tetap)
export const urlAsas = (req: VercelRequest) =>
  (process.env.SITE_URL || `https://${req.headers['x-forwarded-host'] || req.headers.host}`).replace(/\/$/, '');

export const urlSemak = (req: VercelRequest, id: string) => `${urlAsas(req)}/#/sahkan/${id}`;
