// Logo rasmi Kolej Komuniti Kulim (public/logo-kkkulim*.png) — dipaparkan atas latar putih
// kerana tulisan logo berwarna hitam.
export default function Logo({ gelap = true }: { gelap?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-12 items-center rounded-lg bg-white px-2 py-1.5 shadow-sm">
        <img src="./logo-kkkulim-header.png" alt="Kolej Komuniti Kulim" className="h-full w-auto" />
      </span>
      <span className={`hidden border-l pl-3 leading-tight sm:block ${gelap ? 'border-white/15' : 'border-slate-200'}`}>
        <span className={`block text-base font-extrabold ${gelap ? 'text-white' : 'text-ink-900'}`}>
          <span className="text-oren-500">e</span>Pelajar <span className="text-oren-500">KKKULIM</span>
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${gelap ? 'text-slate-400' : 'text-slate-500'}`}>Hal Ehwal Pelajar</span>
      </span>
    </span>
  );
}
