import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

export default function Modal({
  tajuk, lencana, onTutup, children, lebar = 'max-w-xl', tanpaKaki = false,
}: { tajuk: string; lencana?: ReactNode; onTutup: () => void; children: ReactNode; lebar?: string; tanpaKaki?: boolean }) {
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === 'Escape' && onTutup();
    document.addEventListener('keydown', f);
    const asal = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', f);
      document.body.style.overflow = asal;
    };
  }, [onTutup]);

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-ink-900/60 p-4 backdrop-blur-sm" onClick={onTutup}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={tajuk}
        className={`kad flex max-h-[88vh] w-full ${lebar} flex-col overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-6">
          <div>
            {lencana}
            <h3 className="mt-1 text-lg font-extrabold leading-snug text-ink-900">{tajuk}</h3>
          </div>
          <button onClick={onTutup} className="rounded-full p-2 text-slate-400 hover:bg-slate-100" aria-label="Tutup">
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto p-6">{children}</div>
        {!tanpaKaki && (
          <div className="border-t border-slate-100 p-4 text-right">
            <button onClick={onTutup} className="btn-garis">Tutup</button>
          </div>
        )}
      </div>
    </div>
  );
}
