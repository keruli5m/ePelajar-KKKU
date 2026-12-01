import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ExternalLink, GraduationCap, Menu, X } from 'lucide-react';
import { PAUTAN } from '@/data/portal';

const MENU = [
  { label: 'Utama', to: '/' },
  { label: 'Borang & Dokumen', to: '/borang' },
  { label: 'Jadual & Takwim', to: '/jadual' },
  { label: 'Aktiviti', to: '/aktiviti' },
  { label: 'Direktori', to: '/direktori' },
  { label: 'Kalkulator HPNM', to: '/kalkulator' },
];

const PERKHIDMATAN = [
  { label: 'Bantuan & Aduan', to: '/bantuan', luar: false },
  { label: 'Hab Informasi', to: '/?ke=hab', luar: false },
  { label: 'Semak Keputusan (CCMS)', to: PAUTAN.ccms, luar: true },
  { label: 'Borang Aduan Rasmi', to: PAUTAN.aduan, luar: true },
];

export default function Header() {
  const [buka, setBuka] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [skrol, setSkrol] = useState(false);
  const lokasi = useLocation();
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setBuka(false);
    setDropdown(false);
  }, [lokasi.pathname, lokasi.search]);

  useEffect(() => {
    const f = () => setSkrol(window.scrollY > 8);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    const f = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener('mousedown', f);
    return () => document.removeEventListener('mousedown', f);
  }, []);

  const kelasNav = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-semibold transition ${
      isActive ? 'bg-brand-600 text-white shadow-md shadow-brand-900/40' : 'text-slate-300 hover:bg-white/5 hover:text-white'
    }`;

  return (
    <header
      className={`tiada-cetak sticky top-0 z-50 border-b border-white/5 bg-ink-900/95 backdrop-blur transition-shadow ${
        skrol ? 'shadow-xl shadow-black/20' : ''
      }`}
    >
      <div className="kontena flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-900/50">
            <GraduationCap size={22} />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-white">
              <span className="text-brand-400">e</span>Pelajar <span className="text-sun-400">KK Kulim</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Hal Ehwal Pelajar</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Menu utama">
          {MENU.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.to === '/'} className={kelasNav}>
              {m.label}
            </NavLink>
          ))}
          <div className="relative" ref={ddRef}>
            <button
              onClick={() => setDropdown((v) => !v)}
              aria-expanded={dropdown}
              className={`flex items-center gap-1 rounded-md px-3 py-2 text-[13px] font-semibold transition ${
                lokasi.pathname === '/bantuan' ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              Perkhidmatan <ChevronDown size={14} className={`transition ${dropdown ? 'rotate-180' : ''}`} />
            </button>
            {dropdown && (
              <div className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-xl border border-white/10 bg-ink-800 py-1.5 shadow-2xl">
                {PERKHIDMATAN.map((p) =>
                  p.luar ? (
                    <a key={p.label} href={p.to} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">
                      {p.label} <ExternalLink size={13} />
                    </a>
                  ) : (
                    <Link key={p.label} to={p.to} className="block px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">
                      {p.label}
                    </Link>
                  ),
                )}
              </div>
            )}
          </div>
        </nav>

        <a href={PAUTAN.ccms} target="_blank" rel="noopener noreferrer" className="hidden rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white transition hover:border-brand-500 hover:bg-brand-600 xl:inline-flex">
          Log Masuk CCMS
        </a>

        <button onClick={() => setBuka(true)} className="rounded-lg p-2 text-slate-200 hover:bg-white/10 xl:hidden" aria-label="Buka menu">
          <Menu size={24} />
        </button>
      </div>

      {/* Menu mudah alih */}
      {buka && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setBuka(false)} />
          <div className="absolute right-0 top-0 flex h-full w-80 max-w-[85vw] flex-col bg-ink-900 shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
              <span className="font-extrabold text-white">Menu</span>
              <button onClick={() => setBuka(false)} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" aria-label="Tutup menu">
                <X size={22} />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-4">
              {[...MENU, { label: 'Bantuan & Aduan', to: '/bantuan' }].map((m) => (
                <NavLink key={m.to} to={m.to} end={m.to === '/'} className={({ isActive }) => `block rounded-lg px-4 py-3 text-sm font-semibold ${isActive ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-white/5'}`}>
                  {m.label}
                </NavLink>
              ))}
              <a href={PAUTAN.ccms} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-between rounded-lg border border-white/15 px-4 py-3 text-sm font-bold text-white">
                Log Masuk CCMS <ExternalLink size={14} />
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
