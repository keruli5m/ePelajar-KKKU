// Tanda logo Kolej Komuniti Kulim (dua sudut oren & biru), dilukis semula sebagai SVG
// supaya tajam di latar gelap. Logo penuh asal: public/logo-kkkulim.png
export function TandaLogo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 255 352 357" className={className} aria-hidden="true">
      <path d="M0 258H283V320H62V547H0Z" fill="#F89422" />
      <path d="M76 334H349V396H139V609H76Z" fill="#2E3192" />
    </svg>
  );
}

export default function Logo({ gelap = true, sub = 'ePelajar · Hal Ehwal Pelajar' }: { gelap?: boolean; sub?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${gelap ? 'bg-white' : 'bg-white ring-1 ring-slate-200'}`}>
        <TandaLogo className="h-7 w-7" />
      </span>
      <span className="leading-tight">
        <span className={`block text-[15px] font-extrabold uppercase tracking-tight ${gelap ? 'text-white' : 'text-ink-900'}`}>
          Kolej Komuniti <span className="text-oren-500">Kulim</span>
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${gelap ? 'text-slate-400' : 'text-slate-500'}`}>{sub}</span>
      </span>
    </span>
  );
}
