import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export default function TajukSeksyen({
  ikon: I, tajuk, sub, kanan,
}: { ikon: LucideIcon; tajuk: string; sub?: string; kanan?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-brand-600/80 bg-white px-5 py-2 shadow-sm">
          <I size={18} className="text-brand-600" />
          <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-ink-900 sm:text-base">{tajuk}</h2>
        </div>
        {sub && <p className="mt-3 max-w-2xl text-sm text-slate-500">{sub}</p>}
      </div>
      {kanan}
    </div>
  );
}
