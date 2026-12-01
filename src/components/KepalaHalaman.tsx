import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

// Banner tajuk untuk halaman dalaman
export default function KepalaHalaman({
  ikon: I, tajuk, sub, children,
}: { ikon: LucideIcon; tajuk: string; sub: string; children?: ReactNode }) {
  return (
    <section className="hero-latar tiada-cetak relative overflow-hidden text-white">
      <div className="kontena py-10 sm:py-14">
        <nav className="mb-4 flex items-center gap-1 text-xs text-slate-400">
          <Link to="/" className="hover:text-white">Utama</Link>
          <ChevronRight size={14} />
          <span className="text-slate-200">{tajuk}</span>
        </nav>
        <div className="flex items-start gap-4">
          <div className="hidden rounded-2xl bg-brand-600 p-3 shadow-lg shadow-brand-900/40 sm:block">
            <I size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">{tajuk}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">{sub}</p>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
