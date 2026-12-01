import { useState } from 'react';
import { Loader2, Trash2 } from 'lucide-react';

// Butang padam dengan pengesahan dua langkah (untuk panel staf)
export default function ButangPadam({ amaran, onPadam }: { amaran: string; onPadam: () => Promise<void> }) {
  const [sah, setSah] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const [ralat, setRalat] = useState('');

  if (!sah) {
    return (
      <button onClick={() => setSah(true)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold text-red-600 hover:bg-red-50">
        <Trash2 size={14} /> Padam
      </button>
    );
  }
  return (
    <div className="w-full rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
      <p>{amaran} <b>Tindakan ini kekal dan tidak boleh dibatalkan.</b></p>
      {ralat && <p className="mt-2 font-semibold">{ralat}</p>}
      <div className="mt-3 flex gap-2">
        <button
          onClick={async () => {
            setSibuk(true);
            setRalat('');
            try {
              await onPadam();
            } catch (e) {
              setRalat((e as Error).message);
              setSibuk(false);
            }
          }}
          disabled={sibuk}
          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {sibuk ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />} Ya, padam kekal
        </button>
        <button onClick={() => setSah(false)} className="rounded-full px-4 py-2 text-sm font-bold text-slate-600 hover:bg-white">Batal</button>
      </div>
    </div>
  );
}
