// Logo rasmi Kolej Komuniti Kulim versi putih (public/logo-kkkulim-putih.png),
// dipaparkan terus atas latar gelap header tanpa kotak.
export default function Logo({ gelap = true }: { gelap?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img src="./logo-kkkulim-putih.png" alt="Kolej Komuniti Kulim" className="h-11 w-auto shrink-0" width={127} height={44} />
      <span className={`hidden border-l pl-3 leading-tight sm:block ${gelap ? 'border-white/15' : 'border-slate-200'}`}>
        <span className={`block text-base font-extrabold ${gelap ? 'text-white' : 'text-ink-900'}`}>
          <span className="text-oren-500">e</span>Pelajar <span className="text-oren-500">KKKULIM</span>
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${gelap ? 'text-slate-400' : 'text-slate-500'}`}>Hal Ehwal Pelajar</span>
      </span>
    </span>
  );
}
