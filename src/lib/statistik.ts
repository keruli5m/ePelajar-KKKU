import { useEffect, useState } from 'react';

// ID pelawat rawak tanpa nama — hanya untuk mengira pelawat unik.
function idPelawat(): string {
  try {
    let id = localStorage.getItem('epelajar_pelawat');
    if (!id || !/^[a-z0-9]{8,32}$/.test(id)) {
      id = (crypto.randomUUID?.() ?? `${Math.random()}${Date.now()}`).replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 24);
      localStorage.setItem('epelajar_pelawat', id);
    }
    return id;
  } catch {
    return Math.random().toString(36).slice(2, 14).padEnd(10, '0');
  }
}

function sesiBaharu(): boolean {
  try {
    if (sessionStorage.getItem('epelajar_sesi')) return false;
    sessionStorage.setItem('epelajar_sesi', '1');
    return true;
  } catch {
    return false;
  }
}

let akhir = '';
export function rekodPaparan(laluan: string) {
  if (laluan.startsWith('/admin') || laluan === akhir) return;
  if ((import.meta as ImportMeta & { env?: { DEV?: boolean } }).env?.DEV) return;
  akhir = laluan;
  const baharu = sesiBaharu();
  try {
    fetch('/api/statistik', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ laluan, pelawat: idPelawat(), sesiBaharu: baharu, rujukan: baharu ? document.referrer : '' }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* abaikan */
  }
}

export interface RingkasanPelawat {
  hariIni: number;
  bulanIni: number;
  jumlah: number;
  paparanJumlah: number;
}

let cache: Promise<RingkasanPelawat | null> | null = null;
export function useRingkasanPelawat() {
  const [d, setD] = useState<RingkasanPelawat | null>(null);
  useEffect(() => {
    cache ??= fetch('/api/statistik')
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    let hidup = true;
    cache.then((x) => hidup && setD(x));
    return () => {
      hidup = false;
    };
  }, []);
  return d;
}

export const fmt = (n: number) => n.toLocaleString('ms-MY');
